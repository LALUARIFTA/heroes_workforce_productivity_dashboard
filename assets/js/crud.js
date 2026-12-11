    /* =========================================================================
       9. FULL CRUD MODALS, DETAIL DRAWER, QUICK ACTIONS & CSV EXPORT
    ========================================================================= */
    const ENTITY_SCHEMAS = {
      timeEntries: {
        label: 'Time Entry',
        fields: [
          { name: 'employee', label: 'Employee Name', type: 'text', required: true },
          { name: 'project', label: 'Project', type: 'text', required: true },
          { name: 'date', label: 'Date', type: 'text', required: true, default: 'Jul 31, 2026' },
          { name: 'duration', label: 'Duration (e.g. 4h 30m)', type: 'text', required: true, default: '4h 00m' },
          { name: 'hoursNum', label: 'Hours (Numeric)', type: 'number', required: true, default: 4 },
          { name: 'status', label: 'Status', type: 'select', options: ['Approved', 'Pending', 'Rejected'], default: 'Pending' },
          { name: 'notes', label: 'Notes', type: 'text', required: false },
        ],
      },
      tasks: {
        label: 'Task',
        fields: [
          { name: 'title', label: 'Task Title', type: 'text', required: true },
          { name: 'project', label: 'Project', type: 'text', required: true },
          { name: 'assignee', label: 'Assignee', type: 'text', required: true },
          { name: 'dueDate', label: 'Due Date', type: 'text', required: true, default: 'Aug 05, 2026' },
          { name: 'priority', label: 'Priority', type: 'select', options: ['High', 'Medium', 'Low'], default: 'Medium' },
          { name: 'status', label: 'Status', type: 'select', options: ['To Do', 'In Progress', 'In Review', 'Completed'], default: 'In Progress' },
        ],
      },
      employees: {
        label: 'Employee',
        fields: [
          { name: 'name', label: 'Full Name', type: 'text', required: true },
          { name: 'role', label: 'Role / Title', type: 'text', required: true },
          { name: 'department', label: 'Department', type: 'select', options: ['Engineering', 'Design', 'Product', 'Marketing', 'HR'], default: 'Engineering' },
          { name: 'email', label: 'Email', type: 'email', required: true },
          { name: 'trackedToday', label: 'Tracked Today', type: 'text', required: true, default: '4h 00m' },
          { name: 'status', label: 'Status', type: 'select', options: ['Working', 'In Meeting', 'Offline'], default: 'Working' },
          { name: 'avatar', label: 'Avatar Image URL', type: 'url', required: false, default: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&h=120&q=80' },
        ],
      },
      projects: {
        label: 'Project',
        fields: [
          { name: 'name', label: 'Project Name', type: 'text', required: true },
          { name: 'client', label: 'Client / Team', type: 'text', required: true },
          { name: 'lead', label: 'Project Lead', type: 'text', required: true },
          { name: 'hours', label: 'Tracked Hours', type: 'number', required: true, default: 120 },
          { name: 'budgetHours', label: 'Budget Hours', type: 'number', required: true, default: 200 },
          { name: 'deadline', label: 'Deadline', type: 'text', required: true, default: 'Sep 15, 2026' },
          { name: 'status', label: 'Status', type: 'select', options: ['Active', 'In Review', 'Completed'], default: 'Active' },
        ],
      },
      leaveRequests: {
        label: 'Leave Request',
        fields: [
          { name: 'employee', label: 'Employee Name', type: 'text', required: true },
          { name: 'role', label: 'Role', type: 'text', required: true, default: 'Designer' },
          { name: 'type', label: 'Leave Type', type: 'select', options: ['Annual Leave', 'Sick Leave', 'Personal Leave'], default: 'Annual Leave' },
          { name: 'dates', label: 'Date Range', type: 'text', required: true, default: 'Aug 10 – Aug 12' },
          { name: 'days', label: 'Total Days', type: 'number', required: true, default: 3 },
          { name: 'status', label: 'Status', type: 'select', options: ['Pending', 'Approved', 'Rejected'], default: 'Pending' },
        ],
      },
      holidays: {
        label: 'Company Holiday',
        fields: [
          { name: 'name', label: 'Holiday Name', type: 'text', required: true },
          { name: 'date', label: 'Date', type: 'text', required: true, default: 'Dec 25, 2026' },
          { name: 'type', label: 'Category', type: 'select', options: ['National Holiday', 'Company Event', 'Optional Holiday'], default: 'National Holiday' },
          { name: 'status', label: 'Status', type: 'select', options: ['Upcoming', 'Completed'], default: 'Upcoming' },
        ],
      },
      attendanceLogs: {
        label: 'Attendance Record',
        fields: [
          { name: 'employee', label: 'Employee', type: 'text', required: true },
          { name: 'date', label: 'Date', type: 'text', required: true, default: 'Jul 31, 2026' },
          { name: 'checkIn', label: 'Check In', type: 'text', required: true, default: '08:55 AM' },
          { name: 'checkOut', label: 'Check Out', type: 'text', required: true, default: '05:15 PM' },
          { name: 'shift', label: 'Shift', type: 'text', required: true, default: 'Morning (09:00–17:00)' },
          { name: 'status', label: 'Status', type: 'select', options: ['On Time', 'Late', 'Absent'], default: 'On Time' },
        ],
      },
      officeResources: {
        label: 'Office Resource',
        fields: [
          { name: 'name', label: 'Resource Name', type: 'text', required: true },
          { name: 'category', label: 'Category', type: 'select', options: ['Workspace', 'Equipment'], default: 'Workspace' },
          { name: 'capacity', label: 'Capacity / Qty', type: 'text', required: true, default: '6 Seats' },
          { name: 'assignedTo', label: 'Assigned / Booked By', type: 'text', required: true, default: 'Available' },
          { name: 'status', label: 'Status', type: 'select', options: ['Available', 'Booked', 'In Use'], default: 'Available' },
        ],
      },
    };

    let activeCrudContext = { entity: null, id: null };

    function openCrudModal(entity, id = null) {
      const schema = ENTITY_SCHEMAS[entity];
      if (!schema) return;
      activeCrudContext = { entity, id };
      const existing = id ? (appData[entity] || []).find((r) => r.id === id) : null;

      document.getElementById('crud-modal-title').textContent = existing ? `Edit ${schema.label}` : `Add ${schema.label}`;
      const form = document.getElementById('crud-modal-form');
      form.innerHTML = schema.fields.map((f) => {
        const val = existing ? (existing[f.name] ?? '') : (f.default ?? '');
        if (f.type === 'select') {
          return `
            <div>
              <label class="block text-[12px] font-semibold text-[#334155] mb-1">${escapeHtml(f.label)}</label>
              <select name="${f.name}" class="w-full rounded-xl border border-[#E8EBF2] px-3 py-2 text-[13px] focus:outline-none focus:border-[#4F46E5]">
                ${f.options.map((opt) => `<option value="${escapeHtml(opt)}" ${String(val) === opt ? 'selected' : ''}>${escapeHtml(opt)}</option>`).join('')}
              </select>
            </div>
          `;
        }
        return `
          <div>
            <label class="block text-[12px] font-semibold text-[#334155] mb-1">${escapeHtml(f.label)} ${f.required ? '<span class="text-rose-500">*</span>' : ''}</label>
            <input name="${f.name}" type="${f.type}" step="any" value="${escapeHtml(val)}" ${f.required ? 'required' : ''} class="w-full rounded-xl border border-[#E8EBF2] px-3 py-2 text-[13px] focus:outline-none focus:border-[#4F46E5]" />
          </div>
        `;
      }).join('');

      const bd = document.getElementById('crud-modal-backdrop');
      bd.classList.remove('hidden');
      bd.classList.add('flex');
      if (window.lucide) lucide.createIcons();
    }

    function closeCrudModal() {
      const bd = document.getElementById('crud-modal-backdrop');
      if (bd) { bd.classList.add('hidden'); bd.classList.remove('flex'); }
    }

    function handleCrudFormSubmit(e) {
      e.preventDefault();
      const { entity, id } = activeCrudContext;
      const schema = ENTITY_SCHEMAS[entity];
      if (!schema) return;

      const formData = new FormData(e.target);
      const record = {};
      schema.fields.forEach((f) => {
        const raw = formData.get(f.name);
        record[f.name] = f.type === 'number' ? Number(raw || 0) : String(raw || '').trim();
      });
      if (entity === 'tasks') record.completed = record.status === 'Completed';

      if (id) {
        const idx = appData[entity].findIndex((r) => r.id === id);
        if (idx !== -1) appData[entity][idx] = { ...appData[entity][idx], ...record };
        showToast(`${schema.label} updated successfully`);
      } else {
        if (!record.avatar && (entity === 'employees' || entity === 'timeEntries' || entity === 'leaveRequests')) {
          record.avatar = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&h=120&q=80';
        }
        appData[entity].unshift({ id: generateId(entity.slice(0, 3)), ...record });
        showToast(`${schema.label} added successfully`);
      }

      saveAppData();
      closeCrudModal();
      renderCurrentView();
    }

    function openDetailDrawer(entity, id) {
      const item = (appData[entity] || []).find((r) => r.id === id);
      if (!item) return;
      const schema = ENTITY_SCHEMAS[entity];
      document.getElementById('detail-drawer-title').textContent = `${schema?.label || 'Record'} Details`;

      const body = document.getElementById('detail-drawer-body');
      body.innerHTML = `
        ${item.avatar ? `
          <div class="flex items-center gap-3.5 pb-4 border-b border-[#E8EBF2]">
            <img src="${escapeHtml(item.avatar)}" onerror="avatarFallback(this,'${escapeHtml(item.name || item.employee || 'HR')}')" class="w-14 h-14 rounded-full object-cover border border-[#E8EBF2]" />
            <div>
              <h4 class="text-[16px] font-bold text-[#0F172A]">${escapeHtml(item.name || item.employee)}</h4>
              <p class="text-[12.5px] text-[#64748B]">${escapeHtml(item.role || item.project || '')}</p>
            </div>
          </div>
        ` : ''}
        <div class="space-y-3">
          ${Object.entries(item).filter(([k]) => !['id', 'avatar', 'completed'].includes(k)).map(([k, v]) => `
            <div class="flex items-center justify-between gap-4 py-2 border-b border-[#E8EBF2]/60 text-[13px]">
              <span class="text-[#64748B] capitalize">${escapeHtml(k.replace(/([A-Z])/g, ' $1'))}</span>
              <span class="font-semibold text-[#0F172A] text-right">${escapeHtml(v)}</span>
            </div>
          `).join('')}
        </div>
      `;

      const footer = document.getElementById('detail-drawer-footer');
      footer.innerHTML = `
        <button onclick="closeDetailDrawer(); openCrudModal('${entity}','${id}')" class="px-4 py-2 rounded-xl bg-[#EEF2FF] text-[#4F46E5] hover:bg-[#4F46E5] hover:text-white text-[13px] font-semibold transition-colors">Edit</button>
        <button onclick="closeDetailDrawer(); confirmDeleteRecord('${entity}','${id}')" class="px-4 py-2 rounded-xl bg-rose-50 text-rose-600 hover:bg-rose-600 hover:text-white text-[13px] font-semibold transition-colors">Delete</button>
      `;

      const bd = document.getElementById('detail-drawer-backdrop');
      const panel = document.getElementById('detail-drawer-panel');
      bd.classList.remove('hidden');
      bd.classList.add('flex');
      requestAnimationFrame(() => panel.classList.remove('translate-x-full'));
      if (window.lucide) lucide.createIcons();
    }

    function closeDetailDrawer() {
      const bd = document.getElementById('detail-drawer-backdrop');
      const panel = document.getElementById('detail-drawer-panel');
      if (!bd || !panel) return;
      panel.classList.add('translate-x-full');
      setTimeout(() => { bd.classList.add('hidden'); bd.classList.remove('flex'); }, 220);
    }

    let pendingConfirmAction = null;
    function openConfirmModal(title, message, onConfirm) {
      document.getElementById('confirm-modal-title').textContent = title;
      document.getElementById('confirm-modal-message').textContent = message;
      pendingConfirmAction = onConfirm;
      const bd = document.getElementById('confirm-modal-backdrop');
      bd.classList.remove('hidden');
      bd.classList.add('flex');
      const btn = document.getElementById('confirm-modal-btn');
      btn.onclick = () => {
        if (pendingConfirmAction) pendingConfirmAction();
        closeConfirmModal();
      };
    }
    function closeConfirmModal() {
      const bd = document.getElementById('confirm-modal-backdrop');
      if (bd) { bd.classList.add('hidden'); bd.classList.remove('flex'); }
    }

    function confirmDeleteRecord(entity, id) {
      openConfirmModal('Delete Record', 'This action cannot be undone. Are you sure you want to delete this item?', () => {
        appData[entity] = (appData[entity] || []).filter((r) => r.id !== id);
        saveAppData();
        renderCurrentView();
        showToast('Record deleted', 'info');
      });
    }

    function confirmBulkDelete(entity, tableKey) {
      const st = getTableState(tableKey);
      const count = st.selectedIds.length;
      openConfirmModal(`Delete ${count} Selected`, `Are you sure you want to delete ${count} selected items?`, () => {
        appData[entity] = (appData[entity] || []).filter((r) => !st.selectedIds.includes(r.id));
        st.selectedIds = [];
        saveAppData();
        renderCurrentView();
        showToast(`Deleted ${count} items`, 'info');
      });
    }

    function bulkApprove(entity, tableKey) {
      const st = getTableState(tableKey);
      (appData[entity] || []).forEach((r) => {
        if (st.selectedIds.includes(r.id)) {
          if (entity === 'tasks') { r.status = 'Completed'; r.completed = true; }
          else if (entity === 'employees') r.status = 'Working';
          else r.status = 'Approved';
        }
      });
      st.selectedIds = [];
      saveAppData();
      renderCurrentView();
      showToast('Selected records updated');
    }

    function confirmResetDefaultData() {
      openConfirmModal('Reset Data Default', 'All custom changes will be replaced with the original Heroes seed data.', () => {
        appData = getDefaultData();
        saveAppData();
        renderNotifications();
        renderCurrentView();
        showToast('Workspace data reset to defaults', 'info');
      });
    }

    function cycleEmployeeStatus(id) {
      const emp = appData.employees.find((e) => e.id === id);
      if (!emp) return;
      const order = ['Working', 'In Meeting', 'Offline'];
      emp.status = order[(order.indexOf(emp.status) + 1) % order.length];
      saveAppData();
      renderCurrentView();
      showToast(`${emp.name} is now ${emp.status}`, 'info');
    }

    function cycleRecordStatus(entity, id) {
      const rec = (appData[entity] || []).find((r) => r.id === id);
      if (!rec) return;
      const order = ['Pending', 'Approved', 'Rejected'];
      rec.status = order[(order.indexOf(rec.status) + 1) % order.length];
      saveAppData();
      renderCurrentView();
      showToast(`Status updated to ${rec.status}`);
    }

    function cycleTaskPriority(id) {
      const t = appData.tasks.find((x) => x.id === id);
      if (!t) return;
      const order = ['High', 'Medium', 'Low'];
      t.priority = order[(order.indexOf(t.priority) + 1) % order.length];
      saveAppData();
      renderCurrentView();
      showToast(`Priority set to ${t.priority}`, 'info');
    }

    function exportCSV(entity) {
      const rows = appData[entity] || [];
      if (!rows.length) return showToast('No data to export', 'error');
      const headers = Object.keys(rows[0]).filter((k) => k !== 'avatar');
      const csv = [
        headers.join(','),
        ...rows.map((r) => headers.map((h) => `"${String(r[h] ?? '').replace(/"/g, '""')}"`).join(',')),
      ].join('\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `heroes-${entity}.csv`;
      a.click();
      URL.revokeObjectURL(url);
      showToast(`Exported heroes-${entity}.csv`);
    }

