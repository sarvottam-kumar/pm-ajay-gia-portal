/* PM-AJAY GIA - Vanilla JS logic
   - Mock data
   - Tab navigation
   - Charts (Chart.js)
   - Table rendering, search, filter, CSV export
*/

(() => {
  // -------- MOCK DATA --------
  const KPIs = {
    totalProjects: 128,
    beneficiaries: 4520,
    avgPlacementRate: 72,
    fundsDisbursedL: 12.6,
  };

  const lineData = [
    { month: 'Jan', projects: 8 }, { month: 'Feb', projects: 12 },
    { month: 'Mar', projects: 18 }, { month: 'Apr', projects: 24 },
    { month: 'May', projects: 30 }, { month: 'Jun', projects: 36 },
    { month: 'Jul', projects: 44 }, { month: 'Aug', projects: 52 },
    { month: 'Sep', projects: 66 }, { month: 'Oct', projects: 70 },
    { month: 'Nov', projects: 75 }, { month: 'Dec', projects: 78 }
  ];

  const pieData = [
    { name: 'Skill Development', value: 1800 },
    { name: 'Income Generation', value: 1400 },
    { name: 'Infrastructure', value: 900 },
    { name: 'Admin/Other', value: 420 }
  ];

  const beneficiaries = Array.from({length:24}).map((_,i) => {
    const names = ['Sunita Devi','Ramesh Kumar','Neha Sharma','Ajay Patel','Kavita Yadav','Manoj Singh','Sarla Bai','Vikram Rao','Meena Kumari','Raju Tiwari','Laxmi Das','Arun Joshi','Priya Singh','Rohit Sharma','Aarti Singh','Manish Verma','Priya Desai','Vijay Kumar','Kiran Rao','Suman Patel','Rakesh Yadav','Anita Bose','Deepak Kumar','Geeta Rani'];
    const states = ['UP','MP','Bihar','Karnataka','Tamil Nadu','Rajasthan','Jharkhand','Odisha','West Bengal','Maharashtra','Punjab','Delhi'];
    const projects = ['Tailoring','Dairy','IT Training','Solar Co-op','Carpentry','Electrician','Food Processing','Handicraft','Agri Input','Shop Setup','Beauty','Bakery'];
    const status = ['Enrolled','Placed','Training'];
    return {
      id: 1000 + i,
      name: names[i % names.length],
      state: states[i % states.length],
      project: projects[i % projects.length],
      status: status[i % status.length]
    }
  });

  // -------- DOM ELEMENTS --------
  const tabs = document.querySelectorAll('.nav-btn');
  const tabContents = document.querySelectorAll('.content-tab');
  const stateFilter = document.getElementById('stateFilter');
  const searchInput = document.getElementById('searchInput');
  const clearSearch = document.getElementById('clearSearch');
  const exportBtn = document.getElementById('exportBtn');
  const exportVisible = document.getElementById('exportVisible');
  const resultCount = document.getElementById('resultCount');

  // KPI DOM
  document.getElementById('kpiProjects').innerText = KPIs.totalProjects;
  document.getElementById('kpiBeneficiaries').innerText = KPIs.beneficiaries;
  document.getElementById('kpiPlacement').innerText = KPIs.avgPlacementRate + '%';
  document.getElementById('kpiFunds').innerText = KPIs.fundsDisbursedL + ' Cr';

  // -------- NAV / TABS --------
  tabs.forEach(btn => {
    btn.addEventListener('click', () => {
      tabs.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const tab = btn.dataset.tab;
      tabContents.forEach(tc => tc.classList.toggle('active', tc.id === tab));
    });
  });

  // -------- CHARTS (Chart.js) --------
  // Line chart
  const lineCtx = document.getElementById('lineChart').getContext('2d');
  const lineChart = new Chart(lineCtx, {
    type: 'line',
    data: {
      labels: lineData.map(d => d.month),
      datasets: [{
        label: 'Projects',
        data: lineData.map(d => d.projects),
        borderWidth: 3,
        tension: 0.35,
        fill: true,
        backgroundColor: 'rgba(14,165,233,0.08)',
        borderColor: 'rgba(14,165,233,1)',
        pointRadius: 4
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { display: false } },
        y: { beginAtZero: true }
      }
    }
  });

  // Pie chart
  const pieCtx = document.getElementById('pieChart').getContext('2d');
  const pieChart = new Chart(pieCtx, {
    type: 'pie',
    data: {
      labels: pieData.map(p => p.name),
      datasets: [{
        data: pieData.map(p => p.value),
        backgroundColor: ['#0ea5e9','#34d399','#f59e0b','#ef4444']
      }]
    },
    options: { responsive: true }
  });

  // -------- PROJECT CARDS --------
  const projectGrid = document.getElementById('projectGrid');
  const sampleProjects = [
    { title: 'Skill Development - Bengaluru', beneficiaries: 120, status:'Ongoing'},
    { title: 'Dairy Cooperative - Bihar', beneficiaries: 90, status:'Ongoing'},
    { title: 'Solar Co-op - Rajasthan', beneficiaries: 64, status:'Completed'},
    { title: 'Handicraft Cluster - Odisha', beneficiaries: 50, status:'Ongoing'}
  ];
  sampleProjects.forEach(p => {
    const el = document.createElement('div');
    el.className = 'project-card';
    el.innerHTML = `<h5>${p.title}</h5><p class="muted small">Beneficiaries: ${p.beneficiaries} • ${p.status}</p>`;
    el.onclick = () => alert(`${p.title}\\nBeneficiaries: ${p.beneficiaries}\\nStatus: ${p.status}`);
    projectGrid.appendChild(el);
  });

  // -------- TABLE RENDER / FILTER / SEARCH --------
  const tbody = document.querySelector('#benefTable tbody');

  // populate state filter options
  const states = Array.from(new Set(beneficiaries.map(b => b.state)));
  states.forEach(s => {
    const opt = document.createElement('option'); opt.value = s; opt.innerText = s;
    stateFilter.appendChild(opt);
  });

  function renderTable(data){
    tbody.innerHTML = '';
    data.forEach(r => {
      const tr = document.createElement('tr');
      const pillClass = r.status === 'Placed' ? 'background:rgba(16,185,129,0.12);color:#065f46;padding:6px 8px;border-radius:999px;font-weight:600' :
                        r.status === 'Training' ? 'background:rgba(245,158,11,0.12);color:#92400e;padding:6px 8px;border-radius:999px;font-weight:600' :
                        'background:rgba(14,165,233,0.12);color:#0369a1;padding:6px 8px;border-radius:999px;font-weight:600';
      tr.innerHTML = `<td>${r.id}</td><td style="font-weight:600">${r.name}</td><td>${r.state}</td><td>${r.project}</td><td><span style="${pillClass}">${r.status}</span></td>`;
      tbody.appendChild(tr);
    });
    resultCount.innerText = `Showing ${data.length} results`;
  }

  // filtering logic
  function getFiltered(){
    const q = (searchInput.value || '').trim().toLowerCase();
    const st = stateFilter.value;
    return beneficiaries.filter(b => {
      const matchState = st === 'All' ? true : b.state === st;
      const matchQ = !q ? true : (b.name.toLowerCase().includes(q) || b.project.toLowerCase().includes(q));
      return matchState && matchQ;
    });
  }

  // initial render
  renderTable(getFiltered());

  // event listeners
  searchInput.addEventListener('input', () => renderTable(getFiltered()));
  clearSearch.addEventListener('click', () => { searchInput.value=''; renderTable(getFiltered()); });
  stateFilter.addEventListener('change', () => renderTable(getFiltered()));

  // Export CSV full or visible
  function downloadCSV(rows, filename='beneficiaries.csv'){
    const headers = ['ID','Name','State','Project','Status'];
    const csv = [headers.join(','), ...rows.map(r => [r.id,r.name,r.state,r.project,r.status].map(v => `"${String(v).replace(/"/g,'""')}"`).join(','))].join('\\n');
    const blob = new Blob([csv], {type:'text/csv;charset=utf-8;'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = filename; a.click(); URL.revokeObjectURL(url);
  }

  exportBtn.addEventListener('click', () => downloadCSV(beneficiaries, 'pm-ajay-beneficiaries-full.csv'));
  exportVisible.addEventListener('click', () => downloadCSV(getFiltered(), 'pm-ajay-beneficiaries-filtered.csv'));

  // small polish: when switching to beneficiaries tab, focus search input
  document.querySelectorAll('.nav-btn').forEach(b=>{
    b.addEventListener('click', ()=> {
      if(b.dataset.tab === 'beneficiaries') setTimeout(()=> searchInput.focus(), 220);
    })
  });

  // END IIFE
})();
