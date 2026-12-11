    /* =========================================================================
       2. DEFAULT SEED DATA & STATE MANAGEMENT
    ========================================================================= */
    function getDefaultData() {
      return {
        employees: [
          { id: 'emp-1', name: 'Arlene McCoy', role: 'UI/UX Designer', department: 'Design', email: 'arlene@heroes.io', trackedToday: '6h 24m', status: 'Working', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&h=120&q=80' },
          { id: 'emp-2', name: 'Darrell Steward', role: 'Frontend Developer', department: 'Engineering', email: 'darrell@heroes.io', trackedToday: '5h 11m', status: 'Working', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&h=120&q=80' },
          { id: 'emp-3', name: 'Jenny Wilson', role: 'Project Manager', department: 'Product', email: 'jenny@heroes.io', trackedToday: '2h 40m', status: 'In Meeting', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=120&h=120&q=80' },
          { id: 'emp-4', name: 'Wade Warren', role: 'Backend Developer', department: 'Engineering', email: 'wade@heroes.io', trackedToday: '7h 02m', status: 'Working', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=120&h=120&q=80' },
          { id: 'emp-5', name: 'Annette Black', role: 'Content Writer', department: 'Marketing', email: 'annette@heroes.io', trackedToday: '0h 0m', status: 'Offline', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&h=120&q=80' },
          { id: 'emp-6', name: 'Albert Flores', role: 'Product Designer', department: 'Design', email: 'albert@heroes.io', trackedToday: '4h 30m', status: 'Working', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=120&h=120&q=80' },
          { id: 'emp-7', name: 'Theresa Webb', role: 'Mobile Engineer', department: 'Engineering', email: 'theresa@heroes.io', trackedToday: '3h 15m', status: 'Working', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80' },
          { id: 'emp-8', name: 'Kristin Watson', role: 'Growth Marketer', department: 'Marketing', email: 'kristin@heroes.io', trackedToday: '5h 00m', status: 'In Meeting', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=120&h=120&q=80' },
          { id: 'emp-9', name: 'Cody Fisher', role: 'DevOps Engineer', department: 'Engineering', email: 'cody@heroes.io', trackedToday: '2h 45m', status: 'Working', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=120&h=120&q=80' },
          { id: 'emp-10', name: 'Cameron Williamson', role: 'Designer', department: 'Design', email: 'cameron@heroes.io', trackedToday: '4h 10m', status: 'Working', avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=120&h=120&q=80' },
        ],
        projects: [
          { id: 'prj-1', name: 'Website Redesign', client: 'Heroes Core', lead: 'Arlene McCoy', hours: 320, budgetHours: 400, status: 'Active', deadline: 'Aug 15, 2026' },
          { id: 'prj-2', name: 'Mobile App Development', client: 'Heroes Mobile', lead: 'Theresa Webb', hours: 280, budgetHours: 360, status: 'Active', deadline: 'Sep 01, 2026' },
          { id: 'prj-3', name: 'Marketing Campaign', client: 'Growth Team', lead: 'Kristin Watson', hours: 196, budgetHours: 240, status: 'Active', deadline: 'Aug 20, 2026' },
          { id: 'prj-4', name: 'Internal Tools', client: 'Operations', lead: 'Cody Fisher', hours: 144, budgetHours: 200, status: 'In Review', deadline: 'Aug 10, 2026' },
          { id: 'prj-5', name: 'Other Projects', client: 'Various', lead: 'Jenny Wilson', hours: 218, budgetHours: 280, status: 'Active', deadline: 'Sep 30, 2026' },
        ],
        timeEntries: [
          { id: 'te-1', employee: 'Albert Flores', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=120&h=120&q=80', project: 'Website Redesign', date: 'Jul 31, 2026', duration: '4h 30m', hoursNum: 4.5, status: 'Approved', notes: 'Hero section responsive grid & typography polish.' },
          { id: 'te-2', employee: 'Theresa Webb', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80', project: 'Mobile App Development', date: 'Jul 31, 2026', duration: '3h 15m', hoursNum: 3.25, status: 'Approved', notes: 'Push notification handler and offline cache sync.' },
          { id: 'te-3', employee: 'Kristin Watson', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=120&h=120&q=80', project: 'Marketing Campaign', date: 'Jul 30, 2026', duration: '5h 00m', hoursNum: 5.0, status: 'Pending', notes: 'Q3 social ad creatives and landing copy.' },
          { id: 'te-4', employee: 'Cody Fisher', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=120&h=120&q=80', project: 'Internal Tools', date: 'Jul 30, 2026', duration: '2h 45m', hoursNum: 2.75, status: 'Approved', notes: 'CI/CD deployment pipeline optimization.' },
          { id: 'te-5', employee: 'Arlene McCoy', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&h=120&q=80', project: 'Website Redesign', date: 'Jul 14, 2026', duration: '6h 20m', hoursNum: 6.33, status: 'Approved', notes: 'Design system token audit and component specs.' },
          { id: 'te-6', employee: 'Darrell Steward', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&h=120&q=80', project: 'Mobile App Development', date: 'Jul 14, 2026', duration: '5h 10m', hoursNum: 5.16, status: 'Pending', notes: 'Interactive chart widgets for mobile dashboard.' },
        ],
        tasks: [
          { id: 'tsk-1', title: 'Design landing page', project: 'Website Redesign', assignee: 'Arlene McCoy', dueDate: 'Jul 31, 2026', priority: 'High', status: 'In Progress', completed: false },
          { id: 'tsk-2', title: 'API integration', project: 'Internal Tools', assignee: 'Wade Warren', dueDate: 'Aug 02, 2026', priority: 'Medium', status: 'In Progress', completed: false },
          { id: 'tsk-3', title: 'Content planning', project: 'Marketing Campaign', assignee: 'Annette Black', dueDate: 'Aug 03, 2026', priority: 'Medium', status: 'To Do', completed: false },
          { id: 'tsk-4', title: 'User testing', project: 'Mobile App Development', assignee: 'Theresa Webb', dueDate: 'Aug 04, 2026', priority: 'Low', status: 'To Do', completed: false },
          { id: 'tsk-5', title: 'Project review', project: 'Website Redesign', assignee: 'Jenny Wilson', dueDate: 'Aug 05, 2026', priority: 'Medium', status: 'In Review', completed: false },
          { id: 'tsk-6', title: 'OAuth2 SSO setup', project: 'Internal Tools', assignee: 'Cody Fisher', dueDate: 'Jul 28, 2026', priority: 'High', status: 'Completed', completed: true },
        ],
        leaveRequests: [
          { id: 'lv-1', employee: 'Cameron Williamson', role: 'Designer', avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=120&h=120&q=80', type: 'Annual Leave', dates: 'Jul 10 – Jul 14', days: 5, status: 'Pending' },
          { id: 'lv-2', employee: 'Esther Howard', role: 'Developer', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=120&h=120&q=80', type: 'Sick Leave', dates: 'Jul 08 – Jul 09', days: 2, status: 'Approved' },
          { id: 'lv-3', employee: 'Brooklyn Simmons', role: 'HR Manager', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=120&h=120&q=80', type: 'Personal Leave', dates: 'Jul 15 – Jul 16', days: 2, status: 'Pending' },
          { id: 'lv-4', employee: 'Darlene Robertson', role: 'Marketing', avatar: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=120&h=120&q=80', type: 'Annual Leave', dates: 'Jul 20 – Jul 24', days: 5, status: 'Approved' },
        ],
        holidays: [
          { id: 'hol-1', name: 'Independence Day', date: 'Aug 17, 2026', type: 'National Holiday', status: 'Upcoming' },
          { id: 'hol-2', name: 'Heroes Annual Summit', date: 'Sep 12, 2026', type: 'Company Event', status: 'Upcoming' },
          { id: 'hol-3', name: 'Mid-Autumn Break', date: 'Sep 25, 2026', type: 'Optional Holiday', status: 'Upcoming' },
        ],
        attendanceLogs: [
          { id: 'att-1', employee: 'Arlene McCoy', date: 'Jul 31, 2026', checkIn: '08:52 AM', checkOut: '05:30 PM', shift: 'Morning (09:00–17:00)', status: 'On Time' },
          { id: 'att-2', employee: 'Darrell Steward', date: 'Jul 31, 2026', checkIn: '08:58 AM', checkOut: '05:15 PM', shift: 'Morning (09:00–17:00)', status: 'On Time' },
          { id: 'att-3', employee: 'Jenny Wilson', date: 'Jul 31, 2026', checkIn: '09:14 AM', checkOut: '05:45 PM', shift: 'Morning (09:00–17:00)', status: 'Late' },
          { id: 'att-4', employee: 'Wade Warren', date: 'Jul 31, 2026', checkIn: '08:45 AM', checkOut: '05:20 PM', shift: 'Morning (09:00–17:00)', status: 'On Time' },
          { id: 'att-5', employee: 'Annette Black', date: 'Jul 31, 2026', checkIn: '—', checkOut: '—', shift: 'Flexible', status: 'Absent' },
        ],
        officeResources: [
          { id: 'off-1', name: 'Orion Boardroom (Floor 3)', category: 'Workspace', capacity: '12 Seats', assignedTo: 'Jenny Wilson', status: 'Booked' },
          { id: 'off-2', name: 'Focus Pod A', category: 'Workspace', capacity: '2 Seats', assignedTo: 'Available', status: 'Available' },
          { id: 'off-3', name: 'MacBook Pro 16" M4 #HR-042', category: 'Equipment', capacity: '1 Unit', assignedTo: 'Darrell Steward', status: 'In Use' },
          { id: 'off-4', name: 'Studio Display 27" #HR-019', category: 'Equipment', capacity: '1 Unit', assignedTo: 'Arlene McCoy', status: 'In Use' },
        ],
        notifications: [
          { id: 'n-1', title: 'New Leave Request', desc: 'Cameron Williamson requested Annual Leave (Jul 10–14).', time: '12m ago', read: false },
          { id: 'n-2', title: 'Time Entry Pending', desc: 'Kristin Watson logged 5h 00m on Marketing Campaign.', time: '48m ago', read: false },
          { id: 'n-3', title: 'Milestone Completed', desc: 'Website Redesign reached 80% completion.', time: '2h ago', read: true },
        ],
        settings: {
          workspaceName: 'Heroes HQ',
          timezone: 'Asia/Makassar (WITA)',
          emailAlerts: true,
          weeklyDigest: true,
        },
      };
    }

    function loadAppData() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return getDefaultData();
        const parsed = JSON.parse(raw);
        const def = getDefaultData();
        // Validate top-level arrays
        ['employees', 'projects', 'timeEntries', 'tasks', 'leaveRequests', 'holidays', 'attendanceLogs', 'officeResources', 'notifications'].forEach((k) => {
          if (!Array.isArray(parsed[k])) parsed[k] = def[k];
        });
        if (!parsed.settings || typeof parsed.settings !== 'object') parsed.settings = def.settings;
        return parsed;
      } catch (e) {
        return getDefaultData();
      }
    }

    function saveAppData() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
      } catch (e) {
        // Ignore storage quota errors gracefully
      }
    }

    let appData = loadAppData();

    // Runtime UI State
    const uiState = {
      route: 'dashboard',
      expandedMenus: {},
      dateRangeLabel: 'Jul 01 – Jul 31, 2026',
      dateRangeMultiplier: 1,
      globalDept: 'All',
      globalStatus: 'All',
      trackedChartTab: 'Hours', // Hours | Projects | Employees
      attendanceRange: 'This Week', // This Week | Last Week | This Month
      chartDateFilter: null,
      tableStates: {}, // Per-table search, filter, sort, page, pageSize, selectedIds
      timer: { running: false, seconds: 0, intervalId: null, project: 'Website Redesign', employee: 'Raka Pratama' },
    };

    const chartInstances = {};

    function destroyChart(id) {
      if (chartInstances[id]) {
        try { chartInstances[id].destroy(); } catch (e) {}
        delete chartInstances[id];
      }
    }

    function destroyAllCharts() {
      Object.keys(chartInstances).forEach(destroyChart);
    }

