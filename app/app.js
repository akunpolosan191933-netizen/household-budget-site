import { TRANSACTIONS, BUDGETS, BILLS, MONTHLY } from './data.js';
import { renderDashboard, renderTransaksi, renderTxRows, renderAnggaran, renderTagihan, renderLaporan } from './views.js';
import { donut, bars } from './charts.js';

const STORAGE_KEY = 'dompetku-v1';

let state = {
  transactions: [...TRANSACTIONS],
  budgets: [...BUDGETS],
  bills: [...BILLS]
};

try {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    const parsed = JSON.parse(saved);
    if (parsed.transactions && parsed.budgets && parsed.bills) {
      state = parsed;
    }
  }
} catch (e) {
  console.warn('Failed to load from localStorage:', e);
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.warn('Failed to save to localStorage:', e);
  }
}

function router() {
  const hash = window.location.hash || '#/';
  const appEl = document.getElementById('app');

  // Update active nav link
  document.querySelectorAll('.nav-link').forEach(link => {
    const route = link.getAttribute('data-route');
    if (hash === '#' + route || (hash === '#/' && route === '/')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  if (hash === '#/transaksi') {
    appEl.innerHTML = renderTransaksi(state);
    wireTransaksiEvents();
  } else if (hash === '#/anggaran') {
    appEl.innerHTML = renderAnggaran(state);
    wireAnggaranEvents();
  } else if (hash === '#/tagihan') {
    appEl.innerHTML = renderTagihan(state);
    wireTagihanEvents();
  } else if (hash === '#/laporan') {
    appEl.innerHTML = renderLaporan(state);
  } else {
    appEl.innerHTML = renderDashboard(state);
    wireDashboardCharts();
  }
}

function wireDashboardCharts() {
  // Donut parts from budgets spent or transaction out categories
  const catSpent = {};
  state.transactions.filter(t => t.type === 'out').forEach(t => {
    catSpent[t.cat] = (catSpent[t.cat] || 0) + t.amount;
  });
  const donutParts = Object.entries(catSpent).map(([label, amount]) => ({ label, amount }));
  const donutCanvas = document.getElementById('donutCanvas');
  donut(donutCanvas, donutParts);

  const barCanvas = document.getElementById('barCanvas');
  bars(barCanvas, MONTHLY);
}

function wireTransaksiEvents() {
  const form = document.getElementById('addTxForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const date = document.getElementById('txDate').value;
      const desc = document.getElementById('txDesc').value.trim();
      const cat = document.getElementById('txCat').value;
      const amount = Number(document.getElementById('txAmount').value);
      const type = document.getElementById('txType').value;

      if (!date || !desc || !amount) return;

      state.transactions.push({ date, desc, cat, amount, type });
      saveState();
      router();
    });
  }

  const searchInput = document.getElementById('searchTx');
  const filterCat = document.getElementById('filterCat');
  const filterType = document.getElementById('filterType');

  function filterAndRender() {
    const q = searchInput.value.toLowerCase();
    const c = filterCat.value;
    const tp = filterType.value;

    const filtered = state.transactions.filter(t => {
      const matchQ = t.desc.toLowerCase().includes(q) || t.cat.toLowerCase().includes(q) || t.date.includes(q);
      const matchC = !c || t.cat === c;
      const matchType = !tp || t.type === tp;
      return matchQ && matchC && matchType;
    });

    const tbody = document.querySelector('#txTable tbody');
    if (tbody) {
      tbody.innerHTML = renderTxRows(filtered);
      wireDeleteButtons();
    }
  }

  if (searchInput) searchInput.addEventListener('input', filterAndRender);
  if (filterCat) filterCat.addEventListener('change', filterAndRender);
  if (filterType) filterType.addEventListener('change', filterAndRender);

  wireDeleteButtons();
}

function wireDeleteButtons() {
  document.querySelectorAll('.delete-tx').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const index = Number(e.target.getAttribute('data-index'));
      if (!isNaN(index)) {
        state.transactions.splice(index, 1);
        saveState();
        router();
      }
    });
  });
}

function wireAnggaranEvents() {
  document.querySelectorAll('.update-limit').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const cat = e.target.getAttribute('data-cat');
      const input = document.querySelector(`.limit-input[data-cat="${cat}"]`);
      if (input) {
        const newLimit = Number(input.value);
        if (newLimit > 0) {
          const budget = state.budgets.find(b => b.cat === cat);
          if (budget) {
            budget.limit = newLimit;
            saveState();
            router();
          }
        }
      }
    });
  });
}

function wireTagihanEvents() {
  document.querySelectorAll('.pay-bill').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const index = Number(e.target.getAttribute('data-index'));
      if (!isNaN(index) && state.bills[index]) {
        state.bills[index].paid = true;
        saveState();
        router();
      }
    });
  });
}

window.addEventListener('hashchange', router);
window.addEventListener('DOMContentLoaded', router);
