    /* =========================================================================
       5. BADGE HELPERS & LIVE METRICS COMPUTATION
    ========================================================================= */
    function statusBadgeClass(status) {
      const s = String(status || '').toLowerCase();
      if (['working', 'approved', 'completed', 'active', 'on time', 'available'].includes(s)) {
        return 'bg-emerald-50 text-emerald-600 border-emerald-200/60';
      }
      if (['in meeting', 'pending', 'medium', 'in progress', 'in review', 'late', 'booked', 'upcoming'].includes(s)) {
        return 'bg-amber-50 text-amber-600 border-amber-200/60';
      }
      if (['high', 'rejected', 'absent'].includes(s)) {
        return 'bg-rose-50 text-rose-600 border-rose-200/60';
      }
      return 'bg-slate-100 text-slate-600 border-slate-200/70';
    }

    function computeDashboardKPIs() {
      const m = uiState.dateRangeMultiplier;
      const baseHours = 1284 + Math.round(appData.timeEntries.reduce((sum, t) => sum + (Number(t.hoursNum) || 0), 0) - 26.99);
      const totalHours = Math.max(0, Math.round(baseHours * m));
      const activeEmp = 42 + (appData.employees.filter((e) => e.status !== 'Offline').length - 9);
      const totalEmp = 48 + (appData.employees.length - 10);
      const completedTasks = 328 + (appData.tasks.filter((t) => t.completed || t.status === 'Completed').length - 1);
      const totalTasks = 420 + (appData.tasks.length - 6);
      const onTimePct = Math.min(99.9, Math.max(70, 92.4 + (m === 0.89 ? -1.2 : m === 0.28 ? 1.4 : 0)));
      return { totalHours, activeEmp, totalEmp, completedTasks, totalTasks, onTimePct };
    }

    /* =========================================================================
       6. REUSABLE INTERACTIVE TABLE ENGINE (SEARCH, FILTER, SORT, PAGINATION, BULK)
    ========================================================================= */
    function getTableState(tableKey, defaultPageSize = 4) {
      if (!uiState.tableStates[tableKey]) {
        uiState.tableStates[tableKey] = {
          search: '',
          filter: 'All',
          sortCol: null,
          sortDir: 'asc',
          page: 1,
          pageSize: defaultPageSize,
          selectedIds: [],
        };
      }
      return uiState.tableStates[tableKey];
    }

    function renderInteractiveTable(config) {
      const {
        tableKey,
        entity,
        title,
        rows,
        columns,
        filterField,
        filterOptions,
        defaultPageSize = 4,
        viewAllRoute = null,
        showAddButton = false,
      } = config;

      const st = getTableState(tableKey, defaultPageSize);
      // Filter
      let filtered = rows.filter((row) => {
        if (st.filter && st.filter !== 'All' && filterField) {
          if (String(row[filterField]) !== st.filter) return false;
        }
        if (st.search) {
          const q = st.search.toLowerCase();
          const match = Object.values(row).some((v) => String(v || '').toLowerCase().includes(q));
          if (!match) return false;
        }
        return true;
      });

      // Sort
      if (st.sortCol) {
        filtered = [...filtered].sort((a, b) => {
          const va = String(a[st.sortCol] ?? '').toLowerCase();
          const vb = String(b[st.sortCol] ?? '').toLowerCase();
          const cmp = va.localeCompare(vb, undefined, { numeric: true });
          return st.sortDir === 'asc' ? cmp : -cmp;
        });
      }

      const total = filtered.length;
      const totalPages = Math.max(1, Math.ceil(total / st.pageSize));
      if (st.page > totalPages) st.page = totalPages;
      const startIdx = (st.page - 1) * st.pageSize;
      const pageRows = filtered.slice(startIdx, startIdx + st.pageSize);
      const validSelected = st.selectedIds.filter((id) => rows.some((r) => r.id === id));
      st.selectedIds = validSelected;
      const allPageSelected = pageRows.length > 0 && pageRows.every((r) => validSelected.includes(r.id));

      return `
        <div class="bg-white rounded-2xl border border-[#E8EBF2] p-5 flex flex-col">
          <!-- Card Header -->
          <div class="flex flex-wrap items-center justify-between gap-3 mb-3.5">
            <div class="flex items-center gap-2.5">
              <h3 class="text-[15px] font-bold text-[#0F172A]">${escapeHtml(title)}</h3>
              ${uiState.chartDateFilter && entity === 'timeEntries' ? `
                <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#EEF2FF] text-[#4F46E5] text-[11px] font-semibold">
                  ${escapeHtml(uiState.chartDateFilter)}
                  <button onclick="clearChartDateFilter()" class="hover:text-rose-600">×</button>
                </span>
              ` : ''}
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <div class="relative">
                <i data-lucide="search" class="w-3.5 h-3.5 text-[#94A3B8] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"></i>
                <input
                  type="text"
                  value="${escapeHtml(st.search)}"
                  placeholder="Search..."
                  oninput="updateTableSearch('${tableKey}', this.value)"
                  class="w-32 sm:w-40 bg-[#F8FAFC] border border-[#E8EBF2] rounded-xl pl-8 pr-2.5 py-1.5 text-[12px] text-[#0F172A] focus:outline-none focus:border-[#4F46E5]"
                />
              </div>
              ${filterOptions ? `
                <select onchange="updateTableFilter('${tableKey}', this.value)" class="bg-[#F8FAFC] border border-[#E8EBF2] rounded-xl px-2.5 py-1.5 text-[12px] text-[#334155] focus:outline-none focus:border-[#4F46E5]">
                  <option value="All" ${st.filter === 'All' ? 'selected' : ''}>All</option>
                  ${filterOptions.map((opt) => `<option value="${escapeHtml(opt)}" ${st.filter === opt ? 'selected' : ''}>${escapeHtml(opt)}</option>`).join('')}
                </select>
              ` : ''}
              ${showAddButton ? `
                <button onclick="openCrudModal('${entity}')" class="px-3 py-1.5 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] text-white text-[12px] font-medium flex items-center gap-1.5 transition-colors">
                  <i data-lucide="plus" class="w-3.5 h-3.5"></i> Add
                </button>
              ` : ''}
              ${viewAllRoute ? `
                <button onclick="navigateTo('${viewAllRoute}')" class="px-3 py-1.5 rounded-xl border border-[#E8EBF2] hover:border-[#C7D2FE] text-[12px] font-medium text-[#475569] hover:text-[#4F46E5] transition-colors">
                  View all
                </button>
              ` : ''}
            </div>
          </div>

          <!-- Bulk Action Bar -->
          ${validSelected.length > 0 ? `
            <div class="mb-3 px-3.5 py-2 rounded-xl bg-[#EEF2FF] border border-[#C7D2FE] flex flex-wrap items-center justify-between gap-2 animate-enter">
              <span class="text-[12px] font-semibold text-[#4F46E5]">${validSelected.length} selected</span>
              <div class="flex items-center gap-2">
                <button onclick="bulkApprove('${entity}', '${tableKey}')" class="px-2.5 py-1 rounded-lg bg-white border border-[#C7D2FE] text-[11.5px] font-medium text-[#4F46E5] hover:bg-[#4F46E5] hover:text-white transition-colors">
                  Mark Approved / Done
                </button>
                <button onclick="confirmBulkDelete('${entity}', '${tableKey}')" class="px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-[11.5px] font-medium transition-colors">
                  Delete Selected
                </button>
              </div>
            </div>
          ` : ''}

          <!-- Table Container -->
          <div class="overflow-x-auto -mx-1 px-1">
            ${pageRows.length === 0 ? `
              <div class="py-10 text-center">
                <div class="w-11 h-11 rounded-2xl bg-slate-100 text-[#94A3B8] flex items-center justify-center mx-auto mb-2.5">
                  <i data-lucide="inbox" class="w-5 h-5"></i>
                </div>
                <p class="text-[13px] font-semibold text-[#334155]">No matching records found</p>
                <p class="text-[12px] text-[#94A3B8] mt-0.5">Try adjusting your search or filter criteria.</p>
                <button onclick="resetTableState('${tableKey}')" class="mt-3 px-3.5 py-1.5 rounded-xl bg-[#EEF2FF] text-[#4F46E5] text-[12px] font-semibold hover:bg-[#4F46E5] hover:text-white transition-colors">
                  Reset Filter
                </button>
              </div>
            ` : `
              <table class="w-full text-left border-collapse min-w-[520px]">
                <thead>
                  <tr class="border-b border-[#E8EBF2] text-[11.5px] font-semibold text-[#94A3B8]">
                    <th class="py-2.5 pr-2 w-8">
                      <input type="checkbox" ${allPageSelected ? 'checked' : ''} onchange="toggleSelectAllPage('${tableKey}', ${JSON.stringify(pageRows.map((r) => r.id)).replace(/"/g, '&quot;')}, this.checked)" class="rounded border-slate-300 text-[#4F46E5] focus:ring-[#4F46E5] cursor-pointer" />
                    </th>
                    ${columns.map((col) => `
                      <th class="py-2.5 px-2 cursor-pointer hover:text-[#4F46E5] select-none transition-colors" onclick="toggleTableSort('${tableKey}', '${col.key}')">
                        <div class="inline-flex items-center gap-1">
                          <span>${escapeHtml(col.label)}</span>
                          <i data-lucide="${st.sortCol === col.key ? (st.sortDir === 'asc' ? 'arrow-up' : 'arrow-down') : 'chevrons-up-down'}" class="w-3 h-3 ${st.sortCol === col.key ? 'text-[#4F46E5]' : 'opacity-40'}"></i>
                        </div>
                      </th>
                    `).join('')}
                    <th class="py-2.5 pl-2 text-right w-20">Actions</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-[#E8EBF2]/70 text-[13px]">
                  ${pageRows.map((row) => {
                    const isChecked = validSelected.includes(row.id);
                    return `
                      <tr class="hover:bg-[#F8FAFC] transition-colors group">
                        <td class="py-2.5 pr-2">
                          <input type="checkbox" ${isChecked ? 'checked' : ''} onchange="toggleSelectRow('${tableKey}', '${row.id}', this.checked)" class="rounded border-slate-300 text-[#4F46E5] focus:ring-[#4F46E5] cursor-pointer" />
                        </td>
                        ${columns.map((col) => `<td class="py-2.5 px-2">${col.render(row)}</td>`).join('')}
                        <td class="py-2.5 pl-2 text-right">
                          <div class="inline-flex items-center gap-1">
                            <button onclick="openDetailDrawer('${entity}', '${row.id}')" title="View Detail" class="w-7 h-7 rounded-lg text-[#64748B] hover:text-[#4F46E5] hover:bg-[#EEF2FF] flex items-center justify-center transition-colors">
                              <i data-lucide="eye" class="w-3.5 h-3.5"></i>
                            </button>
                            <button onclick="openCrudModal('${entity}', '${row.id}')" title="Edit" class="w-7 h-7 rounded-lg text-[#64748B] hover:text-[#4F46E5] hover:bg-[#EEF2FF] flex items-center justify-center transition-colors">
                              <i data-lucide="pencil" class="w-3.5 h-3.5"></i>
                            </button>
                            <button onclick="confirmDeleteRecord('${entity}', '${row.id}')" title="Delete" class="w-7 h-7 rounded-lg text-[#64748B] hover:text-rose-600 hover:bg-rose-50 flex items-center justify-center transition-colors">
                              <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                            </button>
                          </div>
                        </td>
                      </tr>
                    `;
                  }).join('')}
                </tbody>
              </table>
            `}
          </div>

          <!-- Pagination Footer -->
          ${total > 0 ? `
            <div class="mt-3.5 pt-3 border-t border-[#E8EBF2]/70 flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#64748B]">
              <div class="flex items-center gap-2">
                <span>Showing ${startIdx + 1}–${Math.min(startIdx + st.pageSize, total)} of ${total}</span>
                <select onchange="updateTablePageSize('${tableKey}', Number(this.value))" class="bg-[#F8FAFC] border border-[#E8EBF2] rounded-lg px-1.5 py-0.5 text-[11.5px] text-[#334155]">
                  ${[4, 6, 10].map((n) => `<option value="${n}" ${st.pageSize === n ? 'selected' : ''}>${n} / page</option>`).join('')}
                </select>
              </div>
              <div class="flex items-center gap-1">
                <button ${st.page <= 1 ? 'disabled' : ''} onclick="updateTablePage('${tableKey}', ${st.page - 1})" class="px-2.5 py-1 rounded-lg border border-[#E8EBF2] hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed">Prev</button>
                <span class="px-2 font-medium text-[#0F172A]">${st.page} / ${totalPages}</span>
                <button ${st.page >= totalPages ? 'disabled' : ''} onclick="updateTablePage('${tableKey}', ${st.page + 1})" class="px-2.5 py-1 rounded-lg border border-[#E8EBF2] hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed">Next</button>
              </div>
            </div>
          ` : ''}
        </div>
      `;
    }

    function updateTableSearch(key, val) {
      const st = getTableState(key);
      st.search = val;
      st.page = 1;
      renderCurrentView();
    }
    function updateTableFilter(key, val) {
      const st = getTableState(key);
      st.filter = val;
      st.page = 1;
      renderCurrentView();
    }
    function toggleTableSort(key, col) {
      const st = getTableState(key);
      if (st.sortCol === col) st.sortDir = st.sortDir === 'asc' ? 'desc' : 'asc';
      else { st.sortCol = col; st.sortDir = 'asc'; }
      renderCurrentView();
    }
    function updateTablePage(key, page) {
      const st = getTableState(key);
      st.page = Math.max(1, page);
      renderCurrentView();
    }
    function updateTablePageSize(key, size) {
      const st = getTableState(key);
      st.pageSize = size;
      st.page = 1;
      renderCurrentView();
    }
    function resetTableState(key) {
      const st = getTableState(key);
      st.search = '';
      st.filter = 'All';
      st.page = 1;
      uiState.chartDateFilter = null;
      renderCurrentView();
    }
    function toggleSelectRow(key, id, checked) {
      const st = getTableState(key);
      if (checked && !st.selectedIds.includes(id)) st.selectedIds.push(id);
      if (!checked) st.selectedIds = st.selectedIds.filter((x) => x !== id);
      renderCurrentView();
    }
    function toggleSelectAllPage(key, ids, checked) {
      const st = getTableState(key);
      if (checked) {
        ids.forEach((id) => { if (!st.selectedIds.includes(id)) st.selectedIds.push(id); });
      } else {
        st.selectedIds = st.selectedIds.filter((id) => !ids.includes(id));
      }
      renderCurrentView();
    }

