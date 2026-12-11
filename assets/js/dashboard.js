    /* =========================================================================
       7. DASHBOARD MAIN VIEW (1:1 BENTO LAYOUT) & CHARTS
    ========================================================================= */
    function renderDashboardView() {
      const kpi = computeDashboardKPIs();

      // Apply global department/status filter to Team Activity
      const teamList = appData.employees.filter((e) => {
        if (uiState.globalDept !== 'All' && e.department !== uiState.globalDept) return false;
        if (uiState.globalStatus !== 'All' && e.status !== uiState.globalStatus) return false;
        return true;
      }).slice(0, 5);

      const totalProjectHours = appData.projects.reduce((s, p) => s + (Number(p.hours) || 0), 0) || 1;

      const filteredTimeEntries = uiState.chartDateFilter
        ? appData.timeEntries.filter((t) => t.date.includes(uiState.chartDateFilter))
        : appData.timeEntries;

      const recentTimeTableHtml = renderInteractiveTable({
        tableKey: 'dash_time_entries',
        entity: 'timeEntries',
        title: 'Recent Time Entries',
        rows: filteredTimeEntries,
        filterField: 'status',
        filterOptions: ['Approved', 'Pending', 'Rejected'],
        defaultPageSize: 4,
        viewAllRoute: 'time-logs',
        columns: [
          {
            key: 'employee', label: 'Employee',
            render: (r) => `
              <div class="flex items-center gap-2.5">
                <img src="${escapeHtml(r.avatar)}" onerror="avatarFallback(this,'${escapeHtml(r.employee)}')" class="w-7 h-7 rounded-full object-cover border border-[#E8EBF2] shrink-0" />
                <span class="font-medium text-[#0F172A] truncate">${escapeHtml(r.employee)}</span>
              </div>`,
          },
          { key: 'project', label: 'Project / Task', render: (r) => `<span class="text-[#475569]">${escapeHtml(r.project)}</span>` },
          { key: 'date', label: 'Date', render: (r) => `<span class="text-[#64748B] whitespace-nowrap">${escapeHtml(r.date)}</span>` },
          { key: 'duration', label: 'Duration', render: (r) => `<span class="font-semibold text-[#0F172A] whitespace-nowrap">${escapeHtml(r.duration)}</span>` },
          {
            key: 'status', label: 'Status',
            render: (r) => `<button onclick="cycleRecordStatus('timeEntries','${r.id}')" title="Click to toggle status" class="px-2.5 py-0.5 rounded-lg text-[11.5px] font-semibold border ${statusBadgeClass(r.status)} transition-transform active:scale-95">${escapeHtml(r.status)}</button>`,
          },
        ],
      });

      const upcomingTasksTableHtml = renderInteractiveTable({
        tableKey: 'dash_upcoming_tasks',
        entity: 'tasks',
        title: 'Upcoming Tasks',
        rows: appData.tasks,
        filterField: 'priority',
        filterOptions: ['High', 'Medium', 'Low'],
        defaultPageSize: 5,
        viewAllRoute: 'task-list',
        columns: [
          { key: 'title', label: 'Task', render: (r) => `<span class="font-medium text-[#0F172A] ${r.completed ? 'line-through text-[#94A3B8]' : ''}">${escapeHtml(r.title)}</span>` },
          { key: 'project', label: 'Project', render: (r) => `<span class="text-[#64748B]">${escapeHtml(r.project)}</span>` },
          { key: 'dueDate', label: 'Due Date', render: (r) => `<span class="text-[#64748B] whitespace-nowrap">${escapeHtml(r.dueDate)}</span>` },
          {
            key: 'priority', label: 'Priority',
            render: (r) => `<button onclick="cycleTaskPriority('${r.id}')" title="Click to cycle priority" class="px-2.5 py-0.5 rounded-lg text-[11.5px] font-semibold border ${statusBadgeClass(r.priority)} transition-transform active:scale-95">${escapeHtml(r.priority)}</button>`,
          },
        ],
      });

      const prodHours = Math.round(kpi.totalHours * 0.78);
      const idleHours = Math.round(kpi.totalHours * 0.15);
      const offlineHours = Math.max(0, kpi.totalHours - prodHours - idleHours);

      return `
        <div class="space-y-5 max-w-[1600px] mx-auto">
          <!-- ROW 1: 4 EQUAL KPI CARDS -->
          <section class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            <div class="bg-white rounded-2xl border border-[#E8EBF2] p-5 flex items-center gap-4 hover:border-[#C7D2FE] hover:shadow-md transition-all animate-enter stagger-1">
              <div class="w-11 h-11 rounded-xl bg-[#EEF2FF] text-[#4F46E5] flex items-center justify-center shrink-0">
                <i data-lucide="clock" class="w-5 h-5"></i>
              </div>
              <div class="min-w-0">
                <p class="text-[13px] text-[#64748B] font-medium">Total Tracked Hours</p>
                <div class="flex items-center gap-2 mt-0.5">
                  <span id="kpi-hours" class="text-[24px] font-display font-bold text-[#0F172A] tracking-tight">${kpi.totalHours.toLocaleString()}h</span>
                  <span class="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-600 text-[11px] font-semibold">↑ 12.5%</span>
                </div>
                <p class="text-[12px] text-[#94A3B8] mt-0.5">vs last month</p>
              </div>
            </div>

            <div class="bg-white rounded-2xl border border-[#E8EBF2] p-5 flex items-center gap-4 hover:border-[#C7D2FE] hover:shadow-md transition-all animate-enter stagger-2">
              <div class="w-11 h-11 rounded-xl bg-[#EEF2FF] text-[#4F46E5] flex items-center justify-center shrink-0">
                <i data-lucide="users" class="w-5 h-5"></i>
              </div>
              <div class="min-w-0">
                <p class="text-[13px] text-[#64748B] font-medium">Active Employees</p>
                <div class="flex items-center gap-2 mt-0.5">
                  <span id="kpi-employees" class="text-[24px] font-display font-bold text-[#0F172A] tracking-tight">${kpi.activeEmp}</span>
                  <span class="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-600 text-[11px] font-semibold">↑ 8.1%</span>
                </div>
                <p class="text-[12px] text-[#94A3B8] mt-0.5">of ${kpi.totalEmp} total employees</p>
              </div>
            </div>

            <div class="bg-white rounded-2xl border border-[#E8EBF2] p-5 flex items-center gap-4 hover:border-[#C7D2FE] hover:shadow-md transition-all animate-enter stagger-3">
              <div class="w-11 h-11 rounded-xl bg-[#EEF2FF] text-[#4F46E5] flex items-center justify-center shrink-0">
                <i data-lucide="check-square" class="w-5 h-5"></i>
              </div>
              <div class="min-w-0">
                <p class="text-[13px] text-[#64748B] font-medium">Completed Tasks</p>
                <div class="flex items-center gap-2 mt-0.5">
                  <span id="kpi-tasks" class="text-[24px] font-display font-bold text-[#0F172A] tracking-tight">${kpi.completedTasks}</span>
                  <span class="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-600 text-[11px] font-semibold">↑ 16.3%</span>
                </div>
                <p class="text-[12px] text-[#94A3B8] mt-0.5">of ${kpi.totalTasks} total tasks</p>
              </div>
            </div>

            <div class="bg-white rounded-2xl border border-[#E8EBF2] p-5 flex items-center gap-4 hover:border-[#C7D2FE] hover:shadow-md transition-all animate-enter stagger-4">
              <div class="w-11 h-11 rounded-xl bg-[#EEF2FF] text-[#4F46E5] flex items-center justify-center shrink-0">
                <i data-lucide="target" class="w-5 h-5"></i>
              </div>
              <div class="min-w-0">
                <p class="text-[13px] text-[#64748B] font-medium">On-Time Attendance</p>
                <div class="flex items-center gap-2 mt-0.5">
                  <span id="kpi-attendance" class="text-[24px] font-display font-bold text-[#0F172A] tracking-tight">${kpi.onTimePct.toFixed(1)}%</span>
                  <span class="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-600 text-[11px] font-semibold">↑ 4.8%</span>
                </div>
                <p class="text-[12px] text-[#94A3B8] mt-0.5">vs last month</p>
              </div>
            </div>
          </section>

          <!-- ROW 2 & 3: ASYMMETRIC 12-COLUMN BENTO GRID -->
          <section class="grid grid-cols-1 xl:grid-cols-12 gap-4">
            <!-- LEFT 8 COLUMNS -->
            <div class="xl:col-span-8 flex flex-col gap-4">
              <!-- Card 1: Tracked Hours Overview -->
              <div class="bg-white rounded-2xl border border-[#E8EBF2] p-5 animate-enter stagger-2">
                <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <h2 class="text-[15px] font-bold text-[#0F172A]">Tracked Hours Overview</h2>
                  <div class="flex items-center gap-2">
                    <div class="inline-flex bg-[#F4F5F9] p-1 rounded-xl">
                      ${['Hours', 'Projects', 'Employees'].map((tab) => `
                        <button onclick="switchTrackedChartTab('${tab}')" class="px-3 py-1 rounded-lg text-[12px] font-medium transition-all ${uiState.trackedChartTab === tab ? 'bg-[#4F46E5] text-white shadow-sm' : 'text-[#64748B] hover:text-[#0F172A]'}">
                          ${tab}
                        </button>
                      `).join('')}
                    </div>
                    <button onclick="exportCSV('timeEntries')" title="Export CSV" class="w-8 h-8 rounded-xl border border-[#E8EBF2] hover:border-[#C7D2FE] flex items-center justify-center text-[#64748B] hover:text-[#4F46E5]">
                      <i data-lucide="download" class="w-4 h-4"></i>
                    </button>
                  </div>
                </div>

                <div class="h-[245px] w-full relative">
                  <canvas id="tracked-hours-chart"></canvas>
                </div>

                <div class="mt-4 pt-3 border-t border-[#E8EBF2]/70 flex flex-wrap items-center justify-between gap-3 text-[12.5px]">
                  <div class="flex items-center gap-4">
                    <button id="legend-btn-0" onclick="toggleTrackedDataset(0)" class="flex items-center gap-2 text-[#334155] hover:text-[#4F46E5] transition-opacity">
                      <span class="w-2.5 h-2.5 rounded-full bg-[#4F46E5]"></span>
                      <span>Productive Hours</span>
                    </button>
                    <button id="legend-btn-1" onclick="toggleTrackedDataset(1)" class="flex items-center gap-2 text-[#334155] hover:text-[#F59E0B] transition-opacity">
                      <span class="w-2.5 h-2.5 rounded-full bg-[#F59E0B]"></span>
                      <span>Idle Hours</span>
                    </button>
                  </div>
                  <div class="flex items-center gap-2">
                    <span class="text-[#64748B]">Total</span>
                    <span class="font-display font-bold text-[15px] text-[#0F172A]">${kpi.totalHours.toLocaleString()}h</span>
                    <span class="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-600 text-[11px] font-semibold">↑ 12.5%</span>
                  </div>
                </div>
              </div>

              <!-- Sub-Row: Team Activity + Attendance -->
              <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
                <!-- Card 2: Team Activity -->
                <div class="lg:col-span-6 bg-white rounded-2xl border border-[#E8EBF2] p-5 flex flex-col animate-enter stagger-3">
                  <div class="flex items-center justify-between mb-3.5">
                    <h2 class="text-[15px] font-bold text-[#0F172A]">Team Activity</h2>
                    <button onclick="navigateTo('all-employees')" class="px-2.5 py-1 rounded-xl border border-[#E8EBF2] hover:border-[#C7D2FE] text-[12px] font-medium text-[#475569] hover:text-[#4F46E5]">View all</button>
                  </div>
                  <div class="divide-y divide-[#E8EBF2]/60 flex-1">
                    ${teamList.length === 0 ? `<p class="py-8 text-center text-[13px] text-[#94A3B8]">No employees match active filter.</p>` : teamList.map((emp) => {
                      const dotColor = emp.status === 'Working' ? 'bg-emerald-500' : emp.status === 'In Meeting' ? 'bg-amber-500' : 'bg-slate-400';
                      return `
                        <div class="py-2.5 flex items-center justify-between gap-2 hover:bg-slate-50/80 -mx-2 px-2 rounded-xl transition-colors cursor-pointer" onclick="openDetailDrawer('employees','${emp.id}')">
                          <div class="flex items-center gap-2.5 min-w-0">
                            <img src="${escapeHtml(emp.avatar)}" onerror="avatarFallback(this,'${escapeHtml(emp.name)}')" class="w-9 h-9 rounded-full object-cover border border-[#E8EBF2] shrink-0" />
                            <div class="min-w-0">
                              <p class="text-[13px] font-semibold text-[#0F172A] truncate">${escapeHtml(emp.name)}</p>
                              <p class="text-[11.5px] text-[#64748B] truncate">${escapeHtml(emp.role)}</p>
                            </div>
                          </div>
                          <div class="flex items-center gap-2.5 shrink-0" onclick="event.stopPropagation()">
                            <span class="flex items-center gap-1.5 text-[12px] font-medium text-[#334155]">
                              <span class="w-1.5 h-1.5 rounded-full ${dotColor}"></span>
                              ${escapeHtml(emp.trackedToday)}
                            </span>
                            <button onclick="cycleEmployeeStatus('${emp.id}')" title="Click to change status" class="px-2.5 py-0.5 rounded-lg text-[11px] font-semibold border ${statusBadgeClass(emp.status)}">
                              ${escapeHtml(emp.status)}
                            </button>
                          </div>
                        </div>
                      `;
                    }).join('')}
                  </div>
                </div>

                <!-- Card 3: Attendance -->
                <div class="lg:col-span-6 bg-white rounded-2xl border border-[#E8EBF2] p-5 flex flex-col animate-enter stagger-4">
                  <div class="flex items-center justify-between gap-2 mb-3.5">
                    <h2 class="text-[15px] font-bold text-[#0F172A]">Attendance</h2>
                    <select onchange="switchAttendanceRange(this.value)" class="bg-[#F8FAFC] border border-[#E8EBF2] rounded-xl px-2.5 py-1 text-[12px] font-medium text-[#334155] focus:outline-none focus:border-[#4F46E5]">
                      <option value="This Week" ${uiState.attendanceRange === 'This Week' ? 'selected' : ''}>This Week</option>
                      <option value="Last Week" ${uiState.attendanceRange === 'Last Week' ? 'selected' : ''}>Last Week</option>
                      <option value="This Month" ${uiState.attendanceRange === 'This Month' ? 'selected' : ''}>This Month</option>
                    </select>
                  </div>
                  <div class="flex-1 min-h-[210px] relative">
                    <canvas id="attendance-capsule-chart"></canvas>
                  </div>
                </div>
              </div>
            </div>

            <!-- RIGHT 4 COLUMNS -->
            <div class="xl:col-span-4 flex flex-col gap-4">
              <!-- Card 4: Productivity Donut -->
              <div class="bg-white rounded-2xl border border-[#E8EBF2] p-5 animate-enter stagger-2">
                <div class="flex items-center justify-between mb-3">
                  <h2 class="text-[15px] font-bold text-[#0F172A]">Productivity</h2>
                  <button onclick="navigateTo('productivity-analytics')" title="Analytics" class="w-7 h-7 rounded-lg hover:bg-slate-100 flex items-center justify-center text-[#64748B]">
                    <i data-lucide="more-horizontal" class="w-4 h-4"></i>
                  </button>
                </div>
                <div class="flex items-center gap-4">
                  <div class="w-[126px] h-[126px] relative shrink-0">
                    <canvas id="productivity-donut-chart"></canvas>
                    <div class="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                      <span class="text-[20px] font-display font-bold text-[#0F172A] leading-none">78%</span>
                      <span class="text-[11px] text-[#64748B] mt-1">Productive</span>
                    </div>
                  </div>
                  <div class="flex-1 space-y-2.5 text-[12.5px]">
                    <button onclick="toggleDonutSlice(0)" class="w-full flex items-center justify-between hover:bg-slate-50 px-2 py-1 rounded-lg transition-colors">
                      <span class="flex items-center gap-2"><span class="w-2.5 h-2.5 rounded-full bg-[#4F46E5]"></span><strong class="text-[#0F172A]">78%</strong> <span class="text-[#64748B]">Productive</span></span>
                      <span class="font-semibold text-[#0F172A]">${prodHours.toLocaleString()}h</span>
                    </button>
                    <button onclick="toggleDonutSlice(1)" class="w-full flex items-center justify-between hover:bg-slate-50 px-2 py-1 rounded-lg transition-colors">
                      <span class="flex items-center gap-2"><span class="w-2.5 h-2.5 rounded-full bg-[#F59E0B]"></span><strong class="text-[#0F172A]">15%</strong> <span class="text-[#64748B]">Idle</span></span>
                      <span class="font-semibold text-[#0F172A]">${idleHours.toLocaleString()}h</span>
                    </button>
                    <button onclick="toggleDonutSlice(2)" class="w-full flex items-center justify-between hover:bg-slate-50 px-2 py-1 rounded-lg transition-colors">
                      <span class="flex items-center gap-2"><span class="w-2.5 h-2.5 rounded-full bg-[#CBD5E1]"></span><strong class="text-[#0F172A]">7%</strong> <span class="text-[#64748B]">Offline</span></span>
                      <span class="font-semibold text-[#0F172A]">${offlineHours.toLocaleString()}h</span>
                    </button>
                  </div>
                </div>
              </div>

              <!-- Card 5: Project Time Distribution -->
              <div class="bg-white rounded-2xl border border-[#E8EBF2] p-5 animate-enter stagger-3">
                <div class="flex items-center justify-between mb-3.5">
                  <h2 class="text-[15px] font-bold text-[#0F172A]">Project Time Distribution</h2>
                  <button onclick="navigateTo('all-projects')" title="View Projects" class="w-7 h-7 rounded-lg hover:bg-slate-100 flex items-center justify-center text-[#64748B]">
                    <i data-lucide="more-horizontal" class="w-4 h-4"></i>
                  </button>
                </div>
                <div class="space-y-3">
                  ${appData.projects.slice(0, 5).map((p, idx) => {
                    const pct = Math.round((Number(p.hours) / totalProjectHours) * 100);
                    const barColor = idx % 2 === 0 ? 'bg-gradient-to-r from-[#4F46E5] to-[#6366F1]' : 'bg-gradient-to-r from-[#4F46E5] to-[#F59E0B]';
                    return `
                      <div onclick="openDetailDrawer('projects','${p.id}')" class="grid grid-cols-12 items-center gap-2 cursor-pointer group">
                        <span class="col-span-5 text-[12.5px] text-[#334155] group-hover:text-[#4F46E5] truncate font-medium">${escapeHtml(p.name)}</span>
                        <div class="col-span-4 h-2.5 bg-[#F1F5F9] rounded-full overflow-hidden">
                          <div class="h-full rounded-full ${barColor} transition-all duration-500" style="width:${Math.min(100, Math.max(8, pct * 2.5))}%"></div>
                        </div>
                        <span class="col-span-3 text-right text-[12px] whitespace-nowrap">
                          <strong class="text-[#0F172A]">${p.hours}h</strong> <span class="text-[#94A3B8]">${pct}%</span>
                        </span>
                      </div>
                    `;
                  }).join('')}
                </div>
              </div>

              <!-- Card 6: Leave Requests -->
              <div class="bg-white rounded-2xl border border-[#E8EBF2] p-5 flex-1 animate-enter stagger-4">
                <div class="flex items-center justify-between mb-3">
                  <h2 class="text-[15px] font-bold text-[#0F172A]">Leave Requests</h2>
                  <button onclick="navigateTo('leave-requests')" class="px-2.5 py-1 rounded-xl border border-[#E8EBF2] hover:border-[#C7D2FE] text-[12px] font-medium text-[#475569] hover:text-[#4F46E5]">View all</button>
                </div>
                <div class="divide-y divide-[#E8EBF2]/60">
                  ${appData.leaveRequests.slice(0, 4).map((lv) => `
                    <div class="py-2.5 flex items-center justify-between gap-2 hover:bg-slate-50/80 -mx-2 px-2 rounded-xl transition-colors cursor-pointer" onclick="openDetailDrawer('leaveRequests','${lv.id}')">
                      <div class="flex items-center gap-2.5 min-w-0">
                        <img src="${escapeHtml(lv.avatar)}" onerror="avatarFallback(this,'${escapeHtml(lv.employee)}')" class="w-8 h-8 rounded-full object-cover border border-[#E8EBF2] shrink-0" />
                        <div class="min-w-0">
                          <p class="text-[12.5px] font-semibold text-[#0F172A] truncate">${escapeHtml(lv.employee)}</p>
                          <p class="text-[11px] text-[#64748B] truncate">${escapeHtml(lv.type)} · ${escapeHtml(lv.dates)}</p>
                        </div>
                      </div>
                      <button onclick="event.stopPropagation(); cycleRecordStatus('leaveRequests','${lv.id}')" title="Click to toggle status" class="px-2.5 py-0.5 rounded-lg text-[11px] font-semibold border shrink-0 ${statusBadgeClass(lv.status)}">
                        ${escapeHtml(lv.status)}
                      </button>
                    </div>
                  `).join('')}
                </div>
              </div>
            </div>
          </section>

          <!-- ROW 4: BOTTOM 2-COLUMN INTERACTIVE DATA TABLES -->
          <section class="grid grid-cols-1 xl:grid-cols-12 gap-4 animate-enter stagger-5">
            <div class="xl:col-span-6">${recentTimeTableHtml}</div>
            <div class="xl:col-span-6">${upcomingTasksTableHtml}</div>
          </section>
        </div>
      `;
    }

    function initDashboardCharts() {
      const kpi = computeDashboardKPIs();
      animateCountUp(document.getElementById('kpi-hours'), kpi.totalHours, 'h', 0);
      animateCountUp(document.getElementById('kpi-employees'), kpi.activeEmp, '', 0);
      animateCountUp(document.getElementById('kpi-tasks'), kpi.completedTasks, '', 0);
      animateCountUp(document.getElementById('kpi-attendance'), kpi.onTimePct, '%', 1);

      // 1. Tracked Hours Overview (Stacked Bar + Crosshair Plugin)
      destroyChart('tracked');
      const trackedCanvas = document.getElementById('tracked-hours-chart');
      if (trackedCanvas) {
        let labels = [];
        let prodData = [];
        let idleData = [];
        const m = uiState.dateRangeMultiplier;

        if (uiState.trackedChartTab === 'Hours') {
          labels = Array.from({ length: 31 }, (_, i) => `Jul ${String(i + 1).padStart(2, '0')}`);
          const baseProd = [36, 54, 82, 44, 65, 52, 74, 48, 76, 46, 59, 41, 66, 56, 86, 114, 58, 128, 66, 54, 70, 56, 41, 62, 72, 68, 86, 58, 45, 52, 32];
          const baseIdle = [18, 22, 26, 16, 20, 19, 24, 15, 22, 18, 21, 14, 20, 19, 25, 28, 18, 24, 21, 17, 23, 19, 14, 20, 22, 21, 26, 19, 16, 18, 12];
          prodData = baseProd.map((v) => Math.round(v * m));
          idleData = baseIdle.map((v) => Math.round(v * m));
        } else if (uiState.trackedChartTab === 'Projects') {
          labels = appData.projects.map((p) => p.name.split(' ').slice(0, 2).join(' '));
          prodData = appData.projects.map((p) => Math.round(p.hours * 0.82));
          idleData = appData.projects.map((p) => Math.round(p.hours * 0.18));
        } else {
          labels = appData.employees.slice(0, 8).map((e) => e.name.split(' ')[0]);
          prodData = [142, 128, 110, 154, 88, 130, 120, 115];
          idleData = [22, 18, 26, 16, 14, 20, 19, 24];
        }

        const crosshairPlugin = {
          id: 'crosshairPlugin',
          afterDatasetsDraw(chart) {
            const { ctx, tooltip, chartArea } = chart;
            if (tooltip && tooltip._active && tooltip._active.length) {
              const x = tooltip._active[0].element.x;
              ctx.save();
              ctx.beginPath();
              ctx.setLineDash([4, 4]);
              ctx.moveTo(x, chartArea.top);
              ctx.lineTo(x, chartArea.bottom);
              ctx.lineWidth = 1;
              ctx.strokeStyle = '#94A3B8';
              ctx.stroke();
              ctx.restore();
            }
          },
        };

        chartInstances.tracked = new Chart(trackedCanvas, {
          type: 'bar',
          data: {
            labels,
            datasets: [
              { label: 'Productive Hours', data: prodData, backgroundColor: '#4F46E5', hoverBackgroundColor: '#4338CA', borderRadius: 4, barPercentage: 0.68, categoryPercentage: 0.85 },
              { label: 'Idle Hours', data: idleData, backgroundColor: '#F59E0B', hoverBackgroundColor: '#D97706', borderRadius: 4, barPercentage: 0.68, categoryPercentage: 0.85 },
            ],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: { mode: 'index', intersect: false },
            onClick: (evt, elements) => {
              if (elements.length && uiState.trackedChartTab === 'Hours') {
                const lbl = labels[elements[0].index];
                uiState.chartDateFilter = lbl;
                renderCurrentView();
                showToast(`Filtered time entries for ${lbl}`, 'info');
              }
            },
            plugins: {
              legend: { display: false },
              tooltip: {
                backgroundColor: '#0F172A',
                titleColor: '#F8FAFC',
                bodyColor: '#E2E8F0',
                padding: 12,
                cornerRadius: 12,
                displayColors: true,
                callbacks: {
                  title: (items) => `${items[0].label}, 2026`,
                  label: (ctx) => ` ${ctx.dataset.label}: ${ctx.parsed.y}h`,
                },
              },
            },
            scales: {
              x: {
                stacked: true,
                grid: { display: false },
                border: { display: false },
                ticks: { color: '#94A3B8', font: { size: 11 }, maxTicksLimit: 7 },
              },
              y: {
                stacked: true,
                beginAtZero: true,
                border: { display: false },
                grid: { color: '#F1F5F9', borderDash: [4, 4] },
                ticks: { color: '#94A3B8', font: { size: 11 }, maxTicksLimit: 5 },
              },
            },
          },
          plugins: [crosshairPlugin],
        });
      }

      // 2. Attendance Rounded Capsule Bar Chart
      destroyChart('attendance');
      const attCanvas = document.getElementById('attendance-capsule-chart');
      if (attCanvas) {
        const rangeData = {
          'This Week': [92, 88, 96, 90, 84],
          'Last Week': [89, 91, 94, 87, 86],
          'This Month': [93, 90, 95, 91, 88],
        };
        const vals = rangeData[uiState.attendanceRange] || rangeData['This Week'];
        const valueLabelPlugin = {
          id: 'valueLabelPlugin',
          afterDatasetsDraw(chart) {
            const { ctx } = chart;
            const meta = chart.getDatasetMeta(1);
            ctx.save();
            ctx.font = '600 11.5px Inter, sans-serif';
            ctx.fillStyle = '#334155';
            ctx.textAlign = 'center';
            meta.data.forEach((bar, i) => {
              ctx.fillText(vals[i] + '%', bar.x, bar.y - 8);
            });
            ctx.restore();
          },
        };

        chartInstances.attendance = new Chart(attCanvas, {
          type: 'bar',
          data: {
            labels: ['Mon 28', 'Tue 29', 'Wed 30', 'Thu 31', 'Fri 01'],
            datasets: [
              { label: 'Capacity', data: [100, 100, 100, 100, 100], backgroundColor: '#EEF2FF', borderRadius: 10, barThickness: 28, grouped: false, order: 2 },
              { label: 'On-Time %', data: vals, backgroundColor: '#4F46E5', hoverBackgroundColor: '#4338CA', borderRadius: 10, barThickness: 28, grouped: false, order: 1 },
            ],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: { display: false },
              tooltip: {
                backgroundColor: '#0F172A',
                cornerRadius: 10,
                padding: 10,
                filter: (item) => item.datasetIndex === 1,
                callbacks: { label: (ctx) => ` Attendance: ${ctx.parsed.y}%` },
              },
            },
            scales: {
              x: { grid: { display: false }, border: { display: false }, ticks: { color: '#64748B', font: { size: 11.5 } } },
              y: { display: false, min: 0, max: 115 },
            },
          },
          plugins: [valueLabelPlugin],
        });
      }

      // 3. Productivity Donut Chart
      destroyChart('productivity');
      const prodCanvas = document.getElementById('productivity-donut-chart');
      if (prodCanvas) {
        chartInstances.productivity = new Chart(prodCanvas, {
          type: 'doughnut',
          data: {
            labels: ['Productive', 'Idle', 'Offline'],
            datasets: [{
              data: [78, 15, 7],
              backgroundColor: ['#4F46E5', '#F59E0B', '#CBD5E1'],
              borderWidth: 0,
              hoverOffset: 4,
            }],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '76%',
            plugins: {
              legend: { display: false },
              tooltip: {
                backgroundColor: '#0F172A',
                cornerRadius: 10,
                callbacks: { label: (ctx) => ` ${ctx.label}: ${ctx.parsed}%` },
              },
            },
          },
        });
      }
    }

    function switchTrackedChartTab(tab) {
      uiState.trackedChartTab = tab;
      renderCurrentView();
    }
    function switchAttendanceRange(val) {
      uiState.attendanceRange = val;
      renderCurrentView();
    }
    function clearChartDateFilter() {
      uiState.chartDateFilter = null;
      renderCurrentView();
    }
    function toggleTrackedDataset(index) {
      const ch = chartInstances.tracked;
      if (!ch) return;
      const meta = ch.getDatasetMeta(index);
      meta.hidden = meta.hidden === null ? !ch.data.datasets[index].hidden : null;
      ch.update();
      const btn = document.getElementById(`legend-btn-${index}`);
      if (btn) btn.classList.toggle('opacity-40', !!meta.hidden);
    }
    function toggleDonutSlice(index) {
      const ch = chartInstances.productivity;
      if (!ch) return;
      ch.toggleDataVisibility(index);
      ch.update();
    }

