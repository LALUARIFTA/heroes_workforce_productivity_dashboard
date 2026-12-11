    /* =========================================================================
       8. ALL SUB-MENU VIEWS (100% FUNCTIONAL, NO EMPTY PAGES)
    ========================================================================= */
    function renderCurrentView() {
      destroyAllCharts();
      const main = document.getElementById('main-content');
      if (!main) return;

      const r = uiState.route;
      if (r === 'dashboard') {
        main.innerHTML = renderDashboardView();
        initDashboardCharts();
      } else if (r === 'live-timer') {
        main.innerHTML = renderLiveTimerView();
      } else if (r === 'team-directory') {
        main.innerHTML = renderTeamDirectoryView();
      } else if (r === 'productivity-analytics' || r === 'attendance-reports') {
        main.innerHTML = renderReportsView(r);
        initReportsChart(r);
      } else if (r === 'settings') {
        main.innerHTML = renderSettingsView();
      } else {
        main.innerHTML = renderModulePage(r);
      }

      if (window.lucide) lucide.createIcons();
    }

    function renderModulePage(route) {
      const map = {
        'time-logs': { title: 'Time Logs', subtitle: 'Track and approve employee work sessions.', entity: 'timeEntries', rows: appData.timeEntries, filterField: 'status', filterOptions: ['Approved', 'Pending', 'Rejected'], columns: [
          { key: 'employee', label: 'Employee', render: (r) => `<div class="flex items-center gap-2.5"><img src="${escapeHtml(r.avatar)}" onerror="avatarFallback(this,'${escapeHtml(r.employee)}')" class="w-7 h-7 rounded-full object-cover" /><span class="font-medium text-[#0F172A]">${escapeHtml(r.employee)}</span></div>` },
          { key: 'project', label: 'Project', render: (r) => escapeHtml(r.project) },
          { key: 'date', label: 'Date', render: (r) => escapeHtml(r.date) },
          { key: 'duration', label: 'Duration', render: (r) => `<strong>${escapeHtml(r.duration)}</strong>` },
          { key: 'status', label: 'Status', render: (r) => `<button onclick="cycleRecordStatus('timeEntries','${r.id}')" class="px-2.5 py-0.5 rounded-lg text-[11.5px] font-semibold border ${statusBadgeClass(r.status)}">${escapeHtml(r.status)}</button>` },
        ] },
        'timesheets': { title: 'Timesheets', subtitle: 'Weekly consolidated timesheet submissions.', entity: 'timeEntries', rows: appData.timeEntries, filterField: 'status', filterOptions: ['Approved', 'Pending'], columns: [
          { key: 'employee', label: 'Employee', render: (r) => `<span class="font-medium text-[#0F172A]">${escapeHtml(r.employee)}</span>` },
          { key: 'project', label: 'Project', render: (r) => escapeHtml(r.project) },
          { key: 'date', label: 'Period', render: (r) => escapeHtml(r.date) },
          { key: 'duration', label: 'Logged', render: (r) => `<strong>${escapeHtml(r.duration)}</strong>` },
          { key: 'status', label: 'Status', render: (r) => `<button onclick="cycleRecordStatus('timeEntries','${r.id}')" class="px-2.5 py-0.5 rounded-lg text-[11.5px] font-semibold border ${statusBadgeClass(r.status)}">${escapeHtml(r.status)}</button>` },
        ] },
        'daily-attendance': { title: 'Daily Attendance', subtitle: 'Real-time check-in and check-out logs.', entity: 'attendanceLogs', rows: appData.attendanceLogs, filterField: 'status', filterOptions: ['On Time', 'Late', 'Absent'], columns: [
          { key: 'employee', label: 'Employee', render: (r) => `<span class="font-medium text-[#0F172A]">${escapeHtml(r.employee)}</span>` },
          { key: 'date', label: 'Date', render: (r) => escapeHtml(r.date) },
          { key: 'checkIn', label: 'Check In', render: (r) => escapeHtml(r.checkIn) },
          { key: 'checkOut', label: 'Check Out', render: (r) => escapeHtml(r.checkOut) },
          { key: 'status', label: 'Status', render: (r) => `<span class="px-2.5 py-0.5 rounded-lg text-[11.5px] font-semibold border ${statusBadgeClass(r.status)}">${escapeHtml(r.status)}</span>` },
        ] },
        'weekly-overview': { title: 'Weekly Attendance Overview', subtitle: 'Department attendance summary across the week.', entity: 'attendanceLogs', rows: appData.attendanceLogs, filterField: 'status', filterOptions: ['On Time', 'Late', 'Absent'], columns: [
          { key: 'employee', label: 'Employee', render: (r) => `<span class="font-medium text-[#0F172A]">${escapeHtml(r.employee)}</span>` },
          { key: 'shift', label: 'Shift', render: (r) => escapeHtml(r.shift) },
          { key: 'checkIn', label: 'Avg Check-In', render: (r) => escapeHtml(r.checkIn) },
          { key: 'status', label: 'Standing', render: (r) => `<span class="px-2.5 py-0.5 rounded-lg text-[11.5px] font-semibold border ${statusBadgeClass(r.status)}">${escapeHtml(r.status)}</span>` },
        ] },
        'shift-schedules': { title: 'Shift Schedules', subtitle: 'Manage employee shift assignments.', entity: 'attendanceLogs', rows: appData.attendanceLogs, filterField: 'status', filterOptions: ['On Time', 'Late', 'Absent'], columns: [
          { key: 'employee', label: 'Employee', render: (r) => `<span class="font-medium text-[#0F172A]">${escapeHtml(r.employee)}</span>` },
          { key: 'shift', label: 'Assigned Shift', render: (r) => `<span class="font-medium text-[#4F46E5]">${escapeHtml(r.shift)}</span>` },
          { key: 'date', label: 'Effective Date', render: (r) => escapeHtml(r.date) },
          { key: 'status', label: 'Status', render: (r) => `<span class="px-2.5 py-0.5 rounded-lg text-[11.5px] font-semibold border ${statusBadgeClass(r.status)}">${escapeHtml(r.status)}</span>` },
        ] },
        'all-employees': { title: 'All Employees', subtitle: 'Manage workforce profiles, roles, and live status.', entity: 'employees', rows: appData.employees, filterField: 'status', filterOptions: ['Working', 'In Meeting', 'Offline'], columns: [
          { key: 'name', label: 'Employee', render: (r) => `<div class="flex items-center gap-2.5"><img src="${escapeHtml(r.avatar)}" onerror="avatarFallback(this,'${escapeHtml(r.name)}')" class="w-8 h-8 rounded-full object-cover" /><div><div class="font-semibold text-[#0F172A]">${escapeHtml(r.name)}</div><div class="text-[11px] text-[#64748B]">${escapeHtml(r.email)}</div></div></div>` },
          { key: 'role', label: 'Role', render: (r) => escapeHtml(r.role) },
          { key: 'department', label: 'Department', render: (r) => `<span class="px-2 py-0.5 rounded-md bg-slate-100 text-[#334155] text-[11.5px] font-medium">${escapeHtml(r.department)}</span>` },
          { key: 'trackedToday', label: 'Today', render: (r) => `<strong>${escapeHtml(r.trackedToday)}</strong>` },
          { key: 'status', label: 'Status', render: (r) => `<button onclick="cycleEmployeeStatus('${r.id}')" class="px-2.5 py-0.5 rounded-lg text-[11.5px] font-semibold border ${statusBadgeClass(r.status)}">${escapeHtml(r.status)}</button>` },
        ] },
        'departments': { title: 'Departments', subtitle: 'Organization structure grouped by department.', entity: 'employees', rows: appData.employees, filterField: 'department', filterOptions: ['Engineering', 'Design', 'Product', 'Marketing', 'HR'], columns: [
          { key: 'department', label: 'Department', render: (r) => `<span class="font-semibold text-[#4F46E5]">${escapeHtml(r.department)}</span>` },
          { key: 'name', label: 'Member', render: (r) => escapeHtml(r.name) },
          { key: 'role', label: 'Title', render: (r) => escapeHtml(r.role) },
          { key: 'status', label: 'Status', render: (r) => `<span class="px-2.5 py-0.5 rounded-lg text-[11.5px] font-semibold border ${statusBadgeClass(r.status)}">${escapeHtml(r.status)}</span>` },
        ] },
        'all-projects': { title: 'All Projects', subtitle: 'Monitor active client and internal projects.', entity: 'projects', rows: appData.projects, filterField: 'status', filterOptions: ['Active', 'In Review', 'Completed'], columns: [
          { key: 'name', label: 'Project', render: (r) => `<span class="font-semibold text-[#0F172A]">${escapeHtml(r.name)}</span>` },
          { key: 'lead', label: 'Lead', render: (r) => escapeHtml(r.lead) },
          { key: 'hours', label: 'Tracked', render: (r) => `<strong>${r.hours}h</strong> / ${r.budgetHours}h` },
          { key: 'deadline', label: 'Deadline', render: (r) => escapeHtml(r.deadline) },
          { key: 'status', label: 'Status', render: (r) => `<span class="px-2.5 py-0.5 rounded-lg text-[11.5px] font-semibold border ${statusBadgeClass(r.status)}">${escapeHtml(r.status)}</span>` },
        ] },
        'project-distribution': { title: 'Project Distribution', subtitle: 'Resource allocation and hours distribution.', entity: 'projects', rows: appData.projects, filterField: 'status', filterOptions: ['Active', 'In Review', 'Completed'], columns: [
          { key: 'name', label: 'Project', render: (r) => `<span class="font-semibold text-[#0F172A]">${escapeHtml(r.name)}</span>` },
          { key: 'client', label: 'Client', render: (r) => escapeHtml(r.client) },
          { key: 'hours', label: 'Hours', render: (r) => `<strong class="text-[#4F46E5]">${r.hours}h</strong>` },
          { key: 'status', label: 'Status', render: (r) => `<span class="px-2.5 py-0.5 rounded-lg text-[11.5px] font-semibold border ${statusBadgeClass(r.status)}">${escapeHtml(r.status)}</span>` },
        ] },
        'milestones': { title: 'Project Milestones', subtitle: 'Upcoming deliverables and target dates.', entity: 'projects', rows: appData.projects, filterField: 'status', filterOptions: ['Active', 'In Review', 'Completed'], columns: [
          { key: 'name', label: 'Milestone / Project', render: (r) => `<span class="font-semibold text-[#0F172A]">${escapeHtml(r.name)}</span>` },
          { key: 'lead', label: 'Owner', render: (r) => escapeHtml(r.lead) },
          { key: 'deadline', label: 'Target Date', render: (r) => escapeHtml(r.deadline) },
          { key: 'status', label: 'Status', render: (r) => `<span class="px-2.5 py-0.5 rounded-lg text-[11.5px] font-semibold border ${statusBadgeClass(r.status)}">${escapeHtml(r.status)}</span>` },
        ] },
        'task-list': { title: 'Task List', subtitle: 'Manage all team tasks and priorities.', entity: 'tasks', rows: appData.tasks, filterField: 'priority', filterOptions: ['High', 'Medium', 'Low'], columns: [
          { key: 'title', label: 'Task', render: (r) => `<span class="font-medium text-[#0F172A]">${escapeHtml(r.title)}</span>` },
          { key: 'project', label: 'Project', render: (r) => escapeHtml(r.project) },
          { key: 'assignee', label: 'Assignee', render: (r) => escapeHtml(r.assignee) },
          { key: 'dueDate', label: 'Due Date', render: (r) => escapeHtml(r.dueDate) },
          { key: 'priority', label: 'Priority', render: (r) => `<button onclick="cycleTaskPriority('${r.id}')" class="px-2.5 py-0.5 rounded-lg text-[11.5px] font-semibold border ${statusBadgeClass(r.priority)}">${escapeHtml(r.priority)}</button>` },
        ] },
        'upcoming-deadlines': { title: 'Upcoming Deadlines', subtitle: 'Open tasks requiring attention soon.', entity: 'tasks', rows: appData.tasks.filter((t) => !t.completed), filterField: 'priority', filterOptions: ['High', 'Medium', 'Low'], columns: [
          { key: 'title', label: 'Task', render: (r) => `<span class="font-medium text-[#0F172A]">${escapeHtml(r.title)}</span>` },
          { key: 'project', label: 'Project', render: (r) => escapeHtml(r.project) },
          { key: 'dueDate', label: 'Due Date', render: (r) => `<strong class="text-rose-600">${escapeHtml(r.dueDate)}</strong>` },
          { key: 'priority', label: 'Priority', render: (r) => `<span class="px-2.5 py-0.5 rounded-lg text-[11.5px] font-semibold border ${statusBadgeClass(r.priority)}">${escapeHtml(r.priority)}</span>` },
        ] },
        'completed-tasks': { title: 'Completed Tasks', subtitle: 'Archive of finished deliverables.', entity: 'tasks', rows: appData.tasks.filter((t) => t.completed || t.status === 'Completed'), filterField: 'priority', filterOptions: ['High', 'Medium', 'Low'], columns: [
          { key: 'title', label: 'Task', render: (r) => `<span class="font-medium text-[#0F172A]">${escapeHtml(r.title)}</span>` },
          { key: 'project', label: 'Project', render: (r) => escapeHtml(r.project) },
          { key: 'assignee', label: 'Completed By', render: (r) => escapeHtml(r.assignee) },
          { key: 'dueDate', label: 'Date', render: (r) => escapeHtml(r.dueDate) },
        ] },
        'workspaces-rooms': { title: 'Workspaces & Rooms', subtitle: 'Bookable meeting rooms and quiet pods.', entity: 'officeResources', rows: appData.officeResources.filter((o) => o.category === 'Workspace'), filterField: 'status', filterOptions: ['Available', 'Booked'], columns: [
          { key: 'name', label: 'Room Name', render: (r) => `<span class="font-semibold text-[#0F172A]">${escapeHtml(r.name)}</span>` },
          { key: 'capacity', label: 'Capacity', render: (r) => escapeHtml(r.capacity) },
          { key: 'assignedTo', label: 'Booked By', render: (r) => escapeHtml(r.assignedTo) },
          { key: 'status', label: 'Status', render: (r) => `<span class="px-2.5 py-0.5 rounded-lg text-[11.5px] font-semibold border ${statusBadgeClass(r.status)}">${escapeHtml(r.status)}</span>` },
        ] },
        'equipment-assets': { title: 'Equipment Assets', subtitle: 'Track company laptops, displays, and hardware.', entity: 'officeResources', rows: appData.officeResources.filter((o) => o.category === 'Equipment'), filterField: 'status', filterOptions: ['In Use', 'Available'], columns: [
          { key: 'name', label: 'Asset', render: (r) => `<span class="font-semibold text-[#0F172A]">${escapeHtml(r.name)}</span>` },
          { key: 'assignedTo', label: 'Assigned To', render: (r) => escapeHtml(r.assignedTo) },
          { key: 'status', label: 'Status', render: (r) => `<span class="px-2.5 py-0.5 rounded-lg text-[11.5px] font-semibold border ${statusBadgeClass(r.status)}">${escapeHtml(r.status)}</span>` },
        ] },
        'leave-requests': { title: 'Leave Requests', subtitle: 'Review and approve employee time-off requests.', entity: 'leaveRequests', rows: appData.leaveRequests, filterField: 'status', filterOptions: ['Pending', 'Approved', 'Rejected'], columns: [
          { key: 'employee', label: 'Employee', render: (r) => `<div class="flex items-center gap-2.5"><img src="${escapeHtml(r.avatar)}" onerror="avatarFallback(this,'${escapeHtml(r.employee)}')" class="w-7 h-7 rounded-full object-cover" /><span class="font-medium text-[#0F172A]">${escapeHtml(r.employee)}</span></div>` },
          { key: 'type', label: 'Leave Type', render: (r) => escapeHtml(r.type) },
          { key: 'dates', label: 'Dates', render: (r) => escapeHtml(r.dates) },
          { key: 'days', label: 'Days', render: (r) => `<strong>${r.days}d</strong>` },
          { key: 'status', label: 'Status', render: (r) => `<button onclick="cycleRecordStatus('leaveRequests','${r.id}')" class="px-2.5 py-0.5 rounded-lg text-[11.5px] font-semibold border ${statusBadgeClass(r.status)}">${escapeHtml(r.status)}</button>` },
        ] },
        'company-holidays': { title: 'Company Holidays', subtitle: 'Official national holidays and Heroes company breaks.', entity: 'holidays', rows: appData.holidays, filterField: 'type', filterOptions: ['National Holiday', 'Company Event', 'Optional Holiday'], columns: [
          { key: 'name', label: 'Holiday Name', render: (r) => `<span class="font-semibold text-[#0F172A]">${escapeHtml(r.name)}</span>` },
          { key: 'date', label: 'Date', render: (r) => escapeHtml(r.date) },
          { key: 'type', label: 'Category', render: (r) => escapeHtml(r.type) },
          { key: 'status', label: 'Status', render: (r) => `<span class="px-2.5 py-0.5 rounded-lg text-[11.5px] font-semibold border ${statusBadgeClass(r.status)}">${escapeHtml(r.status)}</span>` },
        ] },
      };

      const cfg = map[route] || map['time-logs'];
      return `
        <div class="space-y-5 max-w-[1600px] mx-auto animate-enter">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 class="text-[20px] font-display font-bold text-[#0F172A]">${escapeHtml(cfg.title)}</h1>
              <p class="text-[13px] text-[#64748B] mt-0.5">${escapeHtml(cfg.subtitle)}</p>
            </div>
            <button onclick="openCrudModal('${cfg.entity}')" class="px-4 py-2 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] text-white text-[13px] font-medium flex items-center gap-2 shadow-sm shadow-indigo-500/20">
              <i data-lucide="plus" class="w-4 h-4"></i> Add New
            </button>
          </div>
          ${renderInteractiveTable({
            tableKey: 'page_' + route,
            entity: cfg.entity,
            title: cfg.title,
            rows: cfg.rows,
            columns: cfg.columns,
            filterField: cfg.filterField,
            filterOptions: cfg.filterOptions,
            defaultPageSize: 6,
            showAddButton: false,
          })}
        </div>
      `;
    }

    /* LIVE TIMER VIEW */
    function formatStopwatch(sec) {
      const h = String(Math.floor(sec / 3600)).padStart(2, '0');
      const m = String(Math.floor((sec % 3600) / 60)).padStart(2, '0');
      const s = String(sec % 60).padStart(2, '0');
      return `${h}:${m}:${s}`;
    }

    function renderLiveTimerView() {
      const t = uiState.timer;
      return `
        <div class="space-y-5 max-w-3xl mx-auto animate-enter">
          <div>
            <h1 class="text-[20px] font-display font-bold text-[#0F172A]">Live Time Tracker</h1>
            <p class="text-[13px] text-[#64748B]">Start a live work session and save directly into Heroes Time Logs.</p>
          </div>
          <div class="bg-white rounded-2xl border border-[#E8EBF2] p-6 sm:p-8 text-center space-y-6">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
              <div>
                <label class="block text-[12px] font-medium text-[#64748B] mb-1">Project</label>
                <select onchange="uiState.timer.project=this.value" class="w-full rounded-xl border border-[#E8EBF2] px-3 py-2 text-[13px]">
                  ${appData.projects.map((p) => `<option value="${escapeHtml(p.name)}" ${t.project === p.name ? 'selected' : ''}>${escapeHtml(p.name)}</option>`).join('')}
                </select>
              </div>
              <div>
                <label class="block text-[12px] font-medium text-[#64748B] mb-1">Employee</label>
                <select onchange="uiState.timer.employee=this.value" class="w-full rounded-xl border border-[#E8EBF2] px-3 py-2 text-[13px]">
                  <option value="Raka Pratama">Raka Pratama</option>
                  ${appData.employees.map((e) => `<option value="${escapeHtml(e.name)}" ${t.employee === e.name ? 'selected' : ''}>${escapeHtml(e.name)}</option>`).join('')}
                </select>
              </div>
            </div>
            <div id="live-timer-display" class="text-[48px] sm:text-[56px] font-display font-extrabold tracking-tight text-[#4F46E5] tabular-nums">
              ${formatStopwatch(t.seconds)}
            </div>
            <div class="flex flex-wrap items-center justify-center gap-3">
              <button onclick="toggleLiveTimer()" class="px-6 py-2.5 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] text-white text-[13.5px] font-semibold flex items-center gap-2 shadow-sm shadow-indigo-500/25">
                <i data-lucide="${t.running ? 'pause' : 'play'}" class="w-4 h-4"></i>
                ${t.running ? 'Pause Timer' : 'Start Timer'}
              </button>
              <button onclick="saveLiveTimerEntry()" class="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-[13.5px] font-semibold flex items-center gap-2">
                <i data-lucide="save" class="w-4 h-4"></i> Save to Time Logs
              </button>
              <button onclick="resetLiveTimer()" class="px-4 py-2.5 rounded-xl border border-[#E8EBF2] bg-white text-[#475569] hover:bg-slate-50 text-[13.5px] font-medium">
                Reset
              </button>
            </div>
          </div>
        </div>
      `;
    }

    function toggleLiveTimer() {
      const t = uiState.timer;
      if (t.running) {
        clearInterval(t.intervalId);
        t.running = false;
      } else {
        t.running = true;
        t.intervalId = setInterval(() => {
          t.seconds += 1;
          const el = document.getElementById('live-timer-display');
          if (el) el.textContent = formatStopwatch(t.seconds);
        }, 1000);
      }
      renderCurrentView();
    }

    function resetLiveTimer() {
      const t = uiState.timer;
      clearInterval(t.intervalId);
      t.running = false;
      t.seconds = 0;
      renderCurrentView();
    }

    function saveLiveTimerEntry() {
      const t = uiState.timer;
      const mins = Math.max(15, Math.round(t.seconds / 60));
      const h = Math.floor(mins / 60);
      const m = mins % 60;
      appData.timeEntries.unshift({
        id: generateId('te'),
        employee: t.employee,
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80',
        project: t.project,
        date: 'Jul 31, 2026',
        duration: `${h}h ${m}m`,
        hoursNum: Number((mins / 60).toFixed(2)),
        status: 'Approved',
        notes: 'Logged via Heroes Live Timer.',
      });
      saveAppData();
      resetLiveTimer();
      showToast(`Saved ${h}h ${m}m to Time Logs!`);
    }

    /* TEAM DIRECTORY VIEW */
    function renderTeamDirectoryView() {
      return `
        <div class="space-y-5 max-w-[1600px] mx-auto animate-enter">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 class="text-[20px] font-display font-bold text-[#0F172A]">Team Directory</h1>
              <p class="text-[13px] text-[#64748B]">Visual directory of all Heroes team members.</p>
            </div>
            <button onclick="openCrudModal('employees')" class="px-4 py-2 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] text-white text-[13px] font-medium flex items-center gap-2">
              <i data-lucide="user-plus" class="w-4 h-4"></i> Add Employee
            </button>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            ${appData.employees.map((e) => `
              <div onclick="openDetailDrawer('employees','${e.id}')" class="bg-white rounded-2xl border border-[#E8EBF2] p-5 hover:border-[#C7D2FE] hover:shadow-md transition-all cursor-pointer flex flex-col items-center text-center">
                <img src="${escapeHtml(e.avatar)}" onerror="avatarFallback(this,'${escapeHtml(e.name)}')" class="w-16 h-16 rounded-full object-cover border-2 border-[#EEF2FF] mb-3" />
                <h3 class="text-[14px] font-bold text-[#0F172A]">${escapeHtml(e.name)}</h3>
                <p class="text-[12px] text-[#64748B]">${escapeHtml(e.role)}</p>
                <span class="mt-2 px-2.5 py-0.5 rounded-lg text-[11px] font-semibold border ${statusBadgeClass(e.status)}">${escapeHtml(e.status)}</span>
                <div class="mt-3 pt-3 border-t border-[#E8EBF2]/70 w-full flex items-center justify-between text-[12px] text-[#64748B]">
                  <span>${escapeHtml(e.department)}</span>
                  <strong class="text-[#0F172A]">${escapeHtml(e.trackedToday)}</strong>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    /* REPORTS VIEW */
    function renderReportsView(route) {
      const isProd = route === 'productivity-analytics';
      return `
        <div class="space-y-5 max-w-[1600px] mx-auto animate-enter">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 class="text-[20px] font-display font-bold text-[#0F172A]">${isProd ? 'Productivity Analytics' : 'Attendance Reports'}</h1>
              <p class="text-[13px] text-[#64748B]">Interactive performance metrics and CSV export.</p>
            </div>
            <button onclick="exportCSV('${isProd ? 'timeEntries' : 'attendanceLogs'}')" class="px-4 py-2 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] text-white text-[13px] font-medium flex items-center gap-2">
              <i data-lucide="download" class="w-4 h-4"></i> Export CSV Report
            </button>
          </div>
          <div class="bg-white rounded-2xl border border-[#E8EBF2] p-5">
            <h3 class="text-[15px] font-bold text-[#0F172A] mb-4">${isProd ? 'Monthly Productive vs Idle Trend' : 'Weekly Attendance Rate Trend'}</h3>
            <div class="h-[300px] relative"><canvas id="reports-main-chart"></canvas></div>
          </div>
        </div>
      `;
    }

    function initReportsChart(route) {
      destroyChart('reports');
      const canvas = document.getElementById('reports-main-chart');
      if (!canvas) return;
      const isProd = route === 'productivity-analytics';
      chartInstances.reports = new Chart(canvas, {
        type: 'line',
        data: {
          labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5'],
          datasets: isProd ? [
            { label: 'Productive Hours', data: [240, 265, 290, 278, 310], borderColor: '#4F46E5', backgroundColor: 'rgba(79,70,229,0.12)', fill: true, tension: 0.35 },
            { label: 'Idle Hours', data: [48, 42, 39, 44, 36], borderColor: '#F59E0B', backgroundColor: 'rgba(245,158,11,0.10)', fill: true, tension: 0.35 },
          ] : [
            { label: 'On-Time %', data: [91, 93, 92, 95, 94], borderColor: '#4F46E5', backgroundColor: 'rgba(79,70,229,0.12)', fill: true, tension: 0.35 },
          ],
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } } },
      });
    }

    /* SETTINGS VIEW */
    function renderSettingsView() {
      const s = appData.settings;
      return `
        <div class="space-y-5 max-w-2xl mx-auto animate-enter">
          <div>
            <h1 class="text-[20px] font-display font-bold text-[#0F172A]">Workspace Settings</h1>
            <p class="text-[13px] text-[#64748B]">Configure Heroes workspace profile, notifications, and data.</p>
          </div>
          <form onsubmit="saveSettingsForm(event)" class="bg-white rounded-2xl border border-[#E8EBF2] p-6 space-y-4">
            <div>
              <label class="block text-[12.5px] font-semibold text-[#334155] mb-1">Workspace Name</label>
              <input id="set-ws-name" type="text" value="${escapeHtml(s.workspaceName)}" class="w-full rounded-xl border border-[#E8EBF2] px-3.5 py-2 text-[13px] focus:outline-none focus:border-[#4F46E5]" required />
            </div>
            <div>
              <label class="block text-[12.5px] font-semibold text-[#334155] mb-1">Timezone</label>
              <input id="set-ws-tz" type="text" value="${escapeHtml(s.timezone)}" class="w-full rounded-xl border border-[#E8EBF2] px-3.5 py-2 text-[13px] focus:outline-none focus:border-[#4F46E5]" required />
            </div>
            <div class="flex items-center justify-between pt-2">
              <span class="text-[13px] text-[#334155]">Email Alerts for Pending Leave Requests</span>
              <input id="set-email-alerts" type="checkbox" ${s.emailAlerts ? 'checked' : ''} class="rounded text-[#4F46E5] focus:ring-[#4F46E5]" />
            </div>
            <div class="pt-4 border-t border-[#E8EBF2] flex flex-wrap items-center justify-between gap-3">
              <button type="button" onclick="confirmResetDefaultData()" class="px-4 py-2 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 text-[13px] font-medium">
                Reset Data Default
              </button>
              <button type="submit" class="px-5 py-2 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] text-white text-[13px] font-semibold">
                Save Preferences
              </button>
            </div>
          </form>
        </div>
      `;
    }

    function saveSettingsForm(e) {
      e.preventDefault();
      appData.settings.workspaceName = document.getElementById('set-ws-name')?.value.trim() || 'Heroes HQ';
      appData.settings.timezone = document.getElementById('set-ws-tz')?.value.trim() || 'Asia/Makassar (WITA)';
      appData.settings.emailAlerts = !!document.getElementById('set-email-alerts')?.checked;
      saveAppData();
      showToast('Workspace settings saved!');
    }

