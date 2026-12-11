    /* =========================================================================
       3. NAVIGATION STRUCTURE (10 MENUS + ACCORDION SUB-MENUS)
    ========================================================================= */
    const NAV_CONFIG = [
      { id: 'dashboard', label: 'Dashboard', icon: 'home' },
      {
        id: 'time-tracking', label: 'Time Tracking', icon: 'clock',
        children: [
          { id: 'time-logs', label: 'Time Logs' },
          { id: 'live-timer', label: 'Live Timer' },
          { id: 'timesheets', label: 'Timesheets' },
        ],
      },
      {
        id: 'attendance', label: 'Attendance', icon: 'calendar-check',
        children: [
          { id: 'daily-attendance', label: 'Daily Attendance' },
          { id: 'weekly-overview', label: 'Weekly Overview' },
          { id: 'shift-schedules', label: 'Shift Schedules' },
        ],
      },
      {
        id: 'employees', label: 'Employees', icon: 'users',
        children: [
          { id: 'all-employees', label: 'All Employees' },
          { id: 'departments', label: 'Departments' },
          { id: 'team-directory', label: 'Team Directory' },
        ],
      },
      {
        id: 'projects', label: 'Projects', icon: 'folder-kanban',
        children: [
          { id: 'all-projects', label: 'All Projects' },
          { id: 'project-distribution', label: 'Project Distribution' },
          { id: 'milestones', label: 'Milestones' },
        ],
      },
      {
        id: 'tasks', label: 'Tasks', icon: 'check-square',
        children: [
          { id: 'task-list', label: 'Task List' },
          { id: 'upcoming-deadlines', label: 'Upcoming Deadlines' },
          { id: 'completed-tasks', label: 'Completed Tasks' },
        ],
      },
      {
        id: 'office-management', label: 'Office Management', icon: 'building-2',
        children: [
          { id: 'workspaces-rooms', label: 'Workspaces & Rooms' },
          { id: 'equipment-assets', label: 'Equipment Assets' },
        ],
      },
      {
        id: 'leave-holidays', label: 'Leave & Holidays', icon: 'calendar-days',
        children: [
          { id: 'leave-requests', label: 'Leave Requests' },
          { id: 'company-holidays', label: 'Company Holidays' },
        ],
      },
      {
        id: 'reports', label: 'Reports', icon: 'file-bar-chart',
        children: [
          { id: 'productivity-analytics', label: 'Productivity Analytics' },
          { id: 'attendance-reports', label: 'Attendance Reports' },
        ],
      },
      { id: 'settings', label: 'Settings', icon: 'settings' },
    ];

    function renderSidebar() {
      const nav = document.getElementById('sidebar-nav');
      if (!nav) return;
      nav.innerHTML = NAV_CONFIG.map((item) => {
        const hasChildren = Array.isArray(item.children);
        const isChildActive = hasChildren && item.children.some((c) => c.id === uiState.route);
        const isActive = uiState.route === item.id || (!hasChildren && isChildActive);
        const isExpanded = !!uiState.expandedMenus[item.id] || isChildActive;

        const btnClass = isActive
          ? 'bg-[#4F46E5] text-white shadow-sm shadow-indigo-500/25'
          : isChildActive
            ? 'bg-[#EEF2FF] text-[#4F46E5] font-semibold'
            : 'text-[#475569] hover:bg-slate-100/80 hover:text-[#0F172A]';

        return `
          <div>
            <button
              onclick="${hasChildren ? `toggleMenuGroup('${item.id}')` : `navigateTo('${item.id}')`}"
              title="${escapeHtml(item.label)}"
              class="nav-item-btn w-full flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-xl text-[13px] font-medium transition-all ${btnClass}"
            >
              <span class="flex items-center gap-3 min-w-0">
                <i data-lucide="${item.icon}" class="w-[18px] h-[18px] shrink-0"></i>
                <span class="nav-label truncate">${escapeHtml(item.label)}</span>
              </span>
              ${hasChildren ? `<i data-lucide="chevron-down" class="nav-chevron w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}"></i>` : ''}
            </button>
            ${hasChildren && isExpanded ? `
              <div class="sub-menu-list mt-1 ml-4 pl-3 border-l border-[#E8EBF2] space-y-0.5">
                ${item.children.map((sub) => {
                  const subActive = uiState.route === sub.id;
                  return `
                    <button
                      onclick="navigateTo('${sub.id}')"
                      class="w-full text-left px-3 py-2 rounded-lg text-[12.5px] transition-colors ${subActive ? 'bg-[#EEF2FF] text-[#4F46E5] font-semibold' : 'text-[#64748B] hover:text-[#0F172A] hover:bg-slate-50'}"
                    >
                      ${escapeHtml(sub.label)}
                    </button>
                  `;
                }).join('')}
              </div>
            ` : ''}
          </div>
        `;
      }).join('');
      if (window.lucide) lucide.createIcons();
    }

    function toggleMenuGroup(groupId) {
      const sidebar = document.getElementById('sidebar');
      if (sidebar && sidebar.classList.contains('collapsed')) {
        sidebar.classList.remove('collapsed');
      }
      uiState.expandedMenus[groupId] = !uiState.expandedMenus[groupId];
      // If expanding and not already in one of its children, navigate to first child
      const group = NAV_CONFIG.find((g) => g.id === groupId);
      if (uiState.expandedMenus[groupId] && group?.children?.length) {
        if (!group.children.some((c) => c.id === uiState.route)) {
          navigateTo(group.children[0].id);
          return;
        }
      }
      renderSidebar();
    }

    function navigateTo(routeId) {
      uiState.route = routeId;
      closeMobileSidebar();
      renderSidebar();
      renderCurrentView();
      const main = document.getElementById('main-content');
      if (main) main.scrollTop = 0;
    }

    function toggleSidebarCollapse() {
      const sb = document.getElementById('sidebar');
      if (sb) sb.classList.toggle('collapsed');
    }

    function openMobileSidebar() {
      const sb = document.getElementById('sidebar');
      const bd = document.getElementById('mobile-sidebar-backdrop');
      if (sb) sb.classList.remove('-translate-x-full');
      if (bd) bd.classList.remove('hidden');
    }

    function closeMobileSidebar() {
      const sb = document.getElementById('sidebar');
      const bd = document.getElementById('mobile-sidebar-backdrop');
      if (sb) sb.classList.add('-translate-x-full');
      if (bd) bd.classList.add('hidden');
    }

