    /* =========================================================================
       4. TOPBAR CONTROLS: DROPDOWNS, SEARCH, DATE RANGE, FILTERS, NOTIFICATIONS
    ========================================================================= */
    function closeAllDropdowns() {
      document.querySelectorAll('.dropdown-panel').forEach((el) => el.classList.add('hidden'));
    }

    function toggleDropdown(id, event) {
      if (event) event.stopPropagation();
      const target = document.getElementById(id);
      if (!target) return;
      const wasHidden = target.classList.contains('hidden');
      closeAllDropdowns();
      if (wasHidden) target.classList.remove('hidden');
    }

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.dropdown-panel')) {
        closeAllDropdowns();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeAllDropdowns();
        closeCrudModal();
        closeDetailDrawer();
        closeConfirmModal();
        closeMobileSidebar();
      }
    });

    function selectDateRange(label, multiplier) {
      uiState.dateRangeLabel = label;
      uiState.dateRangeMultiplier = multiplier;
      const lbl = document.getElementById('active-date-range-label');
      if (lbl) lbl.textContent = label;
      document.querySelectorAll('.date-check').forEach((el) => {
        el.classList.toggle('hidden', el.getAttribute('data-range') !== label);
      });
      closeAllDropdowns();
      renderCurrentView();
      showToast(`Date range updated to ${label}`, 'info');
    }

    function applyGlobalFilters() {
      const dept = document.getElementById('global-filter-dept')?.value || 'All';
      const status = document.getElementById('global-filter-status')?.value || 'All';
      uiState.globalDept = dept;
      uiState.globalStatus = status;
      const dot = document.getElementById('global-filter-dot');
      if (dot) dot.classList.toggle('hidden', dept === 'All' && status === 'All');
      renderCurrentView();
    }

    function resetGlobalFilters() {
      uiState.globalDept = 'All';
      uiState.globalStatus = 'All';
      const d = document.getElementById('global-filter-dept');
      const s = document.getElementById('global-filter-status');
      if (d) d.value = 'All';
      if (s) s.value = 'All';
      const dot = document.getElementById('global-filter-dot');
      if (dot) dot.classList.add('hidden');
      closeAllDropdowns();
      renderCurrentView();
      showToast('Dashboard filters reset', 'info');
    }

    function handleGlobalSearch(query) {
      const box = document.getElementById('global-search-results');
      const clearBtn = document.getElementById('global-search-clear');
      if (!box) return;
      const q = (query || '').trim().toLowerCase();
      if (clearBtn) clearBtn.classList.toggle('hidden', !q);
      if (!q) {
        box.classList.add('hidden');
        return;
      }

      const empMatches = appData.employees.filter((e) => e.name.toLowerCase().includes(q) || e.role.toLowerCase().includes(q)).slice(0, 3);
      const prjMatches = appData.projects.filter((p) => p.name.toLowerCase().includes(q)).slice(0, 3);
      const tskMatches = appData.tasks.filter((t) => t.title.toLowerCase().includes(q) || t.project.toLowerCase().includes(q)).slice(0, 3);

      let html = '';
      if (empMatches.length) {
        html += `<div class="px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8]">Employees</div>`;
        html += empMatches.map((e) => `
          <button onclick="openDetailDrawer('employees','${e.id}'); clearGlobalSearch();" class="w-full px-2.5 py-2 rounded-xl hover:bg-[#EEF2FF] flex items-center gap-2.5 text-left">
            <img src="${escapeHtml(e.avatar)}" onerror="avatarFallback(this,'${escapeHtml(e.name)}')" class="w-7 h-7 rounded-full object-cover" />
            <div class="min-w-0">
              <div class="text-[13px] font-medium text-[#0F172A] truncate">${escapeHtml(e.name)}</div>
              <div class="text-[11px] text-[#64748B] truncate">${escapeHtml(e.role)}</div>
            </div>
          </button>
        `).join('');
      }
      if (prjMatches.length) {
        html += `<div class="px-2.5 py-1 mt-1 text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8]">Projects</div>`;
        html += prjMatches.map((p) => `
          <button onclick="openDetailDrawer('projects','${p.id}'); clearGlobalSearch();" class="w-full px-2.5 py-2 rounded-xl hover:bg-[#EEF2FF] flex items-center justify-between text-left">
            <span class="text-[13px] font-medium text-[#0F172A] truncate">${escapeHtml(p.name)}</span>
            <span class="text-[11px] font-semibold text-[#4F46E5]">${p.hours}h</span>
          </button>
        `).join('');
      }
      if (tskMatches.length) {
        html += `<div class="px-2.5 py-1 mt-1 text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8]">Tasks</div>`;
        html += tskMatches.map((t) => `
          <button onclick="openDetailDrawer('tasks','${t.id}'); clearGlobalSearch();" class="w-full px-2.5 py-2 rounded-xl hover:bg-[#EEF2FF] flex items-center justify-between text-left">
            <span class="text-[13px] font-medium text-[#0F172A] truncate">${escapeHtml(t.title)}</span>
            <span class="text-[11px] text-[#64748B]">${escapeHtml(t.dueDate)}</span>
          </button>
        `).join('');
      }
      if (!html) {
        html = `<div class="p-4 text-center text-[13px] text-[#64748B]">No matches found for "${escapeHtml(query)}"</div>`;
      }
      box.innerHTML = html;
      box.classList.remove('hidden');
    }

    function clearGlobalSearch() {
      const inp = document.getElementById('global-search-input');
      const box = document.getElementById('global-search-results');
      const clr = document.getElementById('global-search-clear');
      if (inp) inp.value = '';
      if (box) box.classList.add('hidden');
      if (clr) clr.classList.add('hidden');
    }

    function renderNotifications() {
      const list = document.getElementById('notifications-list');
      const badge = document.getElementById('notif-badge');
      const unreadCount = appData.notifications.filter((n) => !n.read).length;
      if (badge) {
        badge.textContent = unreadCount;
        badge.classList.toggle('hidden', unreadCount === 0);
      }
      if (!list) return;
      list.innerHTML = appData.notifications.map((n) => `
        <div onclick="markNotificationRead('${n.id}')" class="px-4 py-3 hover:bg-slate-50 cursor-pointer flex items-start gap-3 transition-colors ${n.read ? 'opacity-65' : 'bg-[#EEF2FF]/35'}">
          <span class="mt-1.5 w-2 h-2 rounded-full shrink-0 ${n.read ? 'bg-slate-300' : 'bg-[#4F46E5]'}"></span>
          <div class="min-w-0 flex-1">
            <div class="flex items-center justify-between gap-2">
              <p class="text-[13px] font-semibold text-[#0F172A] truncate">${escapeHtml(n.title)}</p>
              <span class="text-[11px] text-[#94A3B8] shrink-0">${escapeHtml(n.time)}</span>
            </div>
            <p class="text-[12px] text-[#64748B] mt-0.5">${escapeHtml(n.desc)}</p>
          </div>
        </div>
      `).join('');
    }

    function markNotificationRead(id) {
      const n = appData.notifications.find((x) => x.id === id);
      if (n && !n.read) {
        n.read = true;
        saveAppData();
        renderNotifications();
      }
    }

    function markAllNotificationsRead() {
      appData.notifications.forEach((n) => { n.read = true; });
      saveAppData();
      renderNotifications();
      showToast('All notifications marked as read', 'info');
    }

