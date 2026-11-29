import { rp, MONTHLY } from './data.js';

export function renderDashboard(state) {
  const totalIn = state.transactions.filter(t => t.type === 'in').reduce((sum, t) => sum + t.amount, 0);
  const totalOut = state.transactions.filter(t => t.type === 'out').reduce((sum, t) => sum + t.amount, 0);
  const sisa = totalIn - totalOut;
  const savingPct = totalIn > 0 ? ((sisa / totalIn) * 100).toFixed(1) : 0;

  const unpaidBills = state.bills.filter(b => !b.paid);
  const recentTx = [...state.transactions].reverse().slice(0, 5);

  return `
    <div class="page-header">
      <div>
        <h1>Halo, Keluarga Santoso 👋</h1>
        <p class="subtitle">Ringkasan keuangan bulan November 2026</p>
      </div>
    </div>

    <div class="grid-3">
      <div class="card stat-card">
        <h3>Total Pemasukan</h3>
        <div class="stat-value" style="color: var(--primary);">${rp(totalIn)}</div>
        <div class="stat-desc">Gaji & Usaha Sampingan</div>
      </div>
      <div class="card stat-card">
        <h3>Total Pengeluaran</h3>
        <div class="stat-value" style="color: var(--danger);">${rp(totalOut)}</div>
        <div class="stat-desc">Bulan November 2026</div>
      </div>
      <div class="card stat-card">
        <h3>Sisa Anggaran</h3>
        <div class="stat-value" style="color: ${sisa >= 0 ? 'var(--primary)' : 'var(--danger)'};">${rp(sisa)}</div>
        <div class="stat-desc">Rasio Tabungan: ${savingPct}%</div>
      </div>
    </div>

    <div class="grid-2">
      <div class="card">
        <h2>Pengeluaran per Kategori</h2>
        <div class="canvas-wrapper">
          <canvas id="donutCanvas"></canvas>
        </div>
      </div>
      <div class="card">
        <h2>Tren Pengeluaran Bulanan</h2>
        <div class="canvas-wrapper">
          <canvas id="barCanvas"></canvas>
        </div>
      </div>
    </div>

    <div class="grid-2">
      <div class="card">
        <h2>Tagihan Segera</h2>
        ${unpaidBills.length === 0 ? '<p class="subtitle">Semua tagihan sudah lunas!</p>' : `
          <div class="table-responsive">
            <table>
              <thead>
                <tr><th>Tagihan</th><th>Jatuh Tempo</th><th>Jumlah</th><th>Status</th></tr>
              </thead>
              <tbody>
                ${unpaidBills.map(b => `
                  <tr>
                    <td><strong>${b.name}</strong></td>
                    <td>Tgl ${b.due}</td>
                    <td>${rp(b.amount)}</td>
                    <td><span class="badge badge-unpaid">Belum</span></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        `}
      </div>

      <div class="card">
        <h2>Transaksi Terakhir</h2>
        <div class="table-responsive">
          <table>
            <thead>
              <tr><th>Tanggal</th><th>Keterangan</th><th>Kategori</th><th>Jumlah</th></tr>
            </thead>
            <tbody>
              ${recentTx.map(t => `
                <tr>
                  <td>${t.date}</td>
                  <td>${t.desc}</td>
                  <td>${t.cat}</td>
                  <td><span class="badge ${t.type === 'in' ? 'badge-in' : 'badge-out'}">${t.type === 'in' ? '+' : '-'}${rp(t.amount)}</span></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

export function renderTransaksi(state) {
  const categories = [...new Set(state.budgets.map(b => b.cat).concat(['Pemasukan', 'Lainnya']))];

  return `
    <div class="page-header">
      <div>
        <h1>Daftar Transaksi</h1>
        <p class="subtitle">Catatan pemasukan dan pengeluaran Keluarga Santoso</p>
      </div>
    </div>

    <div class="card" style="margin-bottom: 2rem;">
      <h3 style="margin-bottom: 1rem;">Tambah Transaksi Baru</h3>
      <form id="addTxForm" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 1rem; align-items: end;">
        <div class="form-group" style="margin:0;">
          <label>Tanggal</label>
          <input type="date" id="txDate" value="2026-11-26" required>
        </div>
        <div class="form-group" style="margin:0;">
          <label>Keterangan</label>
          <input type="text" id="txDesc" placeholder="Contoh: Belanja Mingguan" required>
        </div>
        <div class="form-group" style="margin:0;">
          <label>Kategori</label>
          <select id="txCat">
            ${categories.map(c => `<option value="${c}">${c}</option>`).join('')}
          </select>
        </div>
        <div class="form-group" style="margin:0;">
          <label>Jumlah (Rp)</label>
          <input type="number" id="txAmount" placeholder="100000" min="1000" required>
        </div>
        <div class="form-group" style="margin:0;">
          <label>Tipe</label>
          <select id="txType">
            <option value="out">Pengeluaran (-)</option>
            <option value="in">Pemasukan (+)</option>
          </select>
        </div>
        <div>
          <button type="submit" style="width: 100%; justify-content: center;">Simpan</button>
        </div>
      </form>
    </div>

    <div class="card">
      <div class="filter-bar">
        <input type="text" id="searchTx" placeholder="Cari keterangan..." style="flex: 2; min-width: 200px;">
        <select id="filterCat" style="flex: 1; min-width: 150px;">
          <option value="">Semua Kategori</option>
          ${categories.map(c => `<option value="${c}">${c}</option>`).join('')}
        </select>
        <select id="filterType" style="flex: 1; min-width: 130px;">
          <option value="">Semua Tipe</option>
          <option value="in">Pemasukan</option>
          <option value="out">Pengeluaran</option>
        </select>
      </div>

      <div class="table-responsive">
        <table id="txTable">
          <thead>
            <tr>
              <th>Tanggal</th>
              <th>Keterangan</th>
              <th>Kategori</th>
              <th>Jumlah</th>
              <th>Tipe</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            ${renderTxRows(state.transactions)}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

export function renderTxRows(transactions) {
  if (transactions.length === 0) {
    return `<tr><td colspan="6" style="text-align: center; color: var(--text-muted);">Tidak ada transaksi ditemukan.</td></tr>`;
  }
  return transactions.map((t, index) => `
    <tr>
      <td>${t.date}</td>
      <td><strong>${t.desc}</strong></td>
      <td>${t.cat}</td>
      <td style="color: ${t.type === 'in' ? 'var(--primary)' : 'var(--danger)'}; font-weight: 600;">
        ${t.type === 'in' ? '+' : '-'}${rp(t.amount)}
      </td>
      <td><span class="badge ${t.type === 'in' ? 'badge-in' : 'badge-out'}">${t.type === 'in' ? 'Masuk' : 'Keluar'}</span></td>
      <td>
        <button class="btn btn-danger btn-sm delete-tx" data-index="${index}">Hapus</button>
      </td>
    </tr>
  `).join('');
}

export function renderAnggaran(state) {
  // Compute spent dynamically from transactions for each budget category
  const budgetsWithSpent = state.budgets.map(b => {
    const computedSpent = state.transactions
      .filter(t => t.type === 'out' && t.cat === b.cat)
      .reduce((sum, t) => sum + t.amount, 0);
    return { ...b, spent: computedSpent };
  });

  return `
    <div class="page-header">
      <div>
        <h1>Anggaran Bulanan</h1>
        <p class="subtitle">Batas dan pengeluaran per kategori bulan November 2026</p>
      </div>
    </div>

    <div class="grid-2">
      ${budgetsWithSpent.map((b, idx) => {
        const pct = Math.min(Math.round((b.spent / b.limit) * 100), 100);
        const rawPct = (b.spent / b.limit) * 100;
        let barClass = 'progress-green';
        if (rawPct >= 100) barClass = 'progress-red';
        else if (rawPct >= 90) barClass = 'progress-amber';

        const remaining = b.limit - b.spent;

        return `
          <div class="card">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
              <h3 style="margin: 0;">${b.cat}</h3>
              <span style="font-size: 0.85rem; font-weight: 600; color: var(--text-muted);">${pct}%</span>
            </div>
            <div style="display: flex; justify-content: space-between; font-size: 0.95rem; margin-bottom: 0.5rem;">
              <span>Terpakai: <strong>${rp(b.spent)}</strong></span>
              <span>Batas: ${rp(b.limit)}</span>
            </div>
            <div class="progress-container">
              <div class="progress-bar ${barClass}" style="width: ${pct}%;"></div>
            </div>
            <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 1rem;">
              <span class="subtitle" style="color: ${remaining >= 0 ? 'var(--text-muted)' : 'var(--danger)'};">
                Sisa: ${rp(remaining)}
              </span>
              <div style="display: flex; gap: 0.5rem; align-items: center;">
                <input type="number" class="limit-input" data-cat="${b.cat}" value="${b.limit}" step="50000" style="width: 120px; padding: 0.35rem 0.5rem; font-size: 0.85rem;">
                <button class="btn btn-sm update-limit" data-cat="${b.cat}">Ubah</button>
              </div>
            </div>
            ${rawPct >= 100 ? '<div class="alert alert-danger">⚠️ Melebihi anggaran!</div>' : (rawPct >= 90 ? '<div class="alert alert-warning">⚡ Hampir habis!</div>' : '')}
          </div>
        `;
      }).join('')}
    </div>
  `;
}

export function renderTagihan(state) {
  return `
    <div class="page-header">
      <div>
        <h1>Tagihan Bulanan</h1>
        <p class="subtitle">Daftar tagihan rutin Keluarga Santoso</p>
      </div>
    </div>

    <div class="card">
      <div class="table-responsive">
        <table>
          <thead>
            <tr>
              <th>Nama Tagihan</th>
              <th>Jatuh Tempo</th>
              <th>Jumlah</th>
              <th>Status</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            ${state.bills.map((b, idx) => `
              <tr>
                <td><strong>${b.name}</strong></td>
                <td>Tanggal ${b.due} November 2026</td>
                <td>${rp(b.amount)}</td>
                <td>
                  <span class="badge ${b.paid ? 'badge-paid' : 'badge-unpaid'}">
                    ${b.paid ? 'Lunas' : 'Belum Lunas'}
                  </span>
                </td>
                <td>
                  ${b.paid ? '<span style="color: var(--text-muted); font-size: 0.85rem;">Selesai</span>' : `
                    <button class="btn btn-sm pay-bill" data-index="${idx}">Tandai Lunas</button>
                  `}
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

export function renderLaporan(state) {
  const totalIn = state.transactions.filter(t => t.type === 'in').reduce((sum, t) => sum + t.amount, 0);
  const totalOut = state.transactions.filter(t => t.type === 'out').reduce((sum, t) => sum + t.amount, 0);
  const sisa = totalIn - totalOut;
  const savingPct = totalIn > 0 ? ((sisa / totalIn) * 100).toFixed(1) : 0;

  // Compute spending per category
  const catSpent = {};
  state.transactions.filter(t => t.type === 'out').forEach(t => {
    catSpent[t.cat] = (catSpent[t.cat] || 0) + t.amount;
  });

  const sortedCats = Object.entries(catSpent).sort((a, b) => b[1] - a[1]);
  const top3 = sortedCats.slice(0, 3);

  return `
    <div class="page-header">
      <div>
        <h1>Laporan Keuangan</h1>
        <p class="subtitle">Analisis menyeluruh anggaran dan pengeluaran November 2026</p>
      </div>
    </div>

    <div class="grid-3" style="margin-bottom: 2rem;">
      <div class="card stat-card">
        <h3>Total Pemasukan</h3>
        <div class="stat-value">${rp(totalIn)}</div>
      </div>
      <div class="card stat-card">
        <h3>Total Pengeluaran</h3>
        <div class="stat-value" style="color: var(--danger);">${rp(totalOut)}</div>
      </div>
      <div class="card stat-card">
        <h3>Tabungan Bersih</h3>
        <div class="stat-value" style="color: var(--primary);">${savingPct}%</div>
      </div>
    </div>

    <div class="grid-2">
      <div class="card">
        <h2>3 Kategori Pengeluaran Terbesar</h2>
        <div class="table-responsive">
          <table>
            <thead>
              <tr><th>Peringkat</th><th>Kategori</th><th>Jumlah</th></tr>
            </thead>
            <tbody>
              ${top3.map(([cat, amt], i) => `
                <tr>
                  <td>#${i + 1}</td>
                  <td><strong>${cat}</strong></td>
                  <td>${rp(amt)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <h2>💡 Tips Keuangan Keluarga</h2>
        <ul style="padding-left: 1.25rem; display: flex; flex-direction: column; gap: 0.75rem; font-size: 0.95rem; color: var(--text);">
          <li>
            <strong>Belanja Dapur Tertinggi:</strong> Pengeluaran Belanja Dapur mencapai ${rp(catSpent['Belanja Dapur'] || 0)}, menjadikannya pos pengeluaran terbesar bulan ini. Pertimbangkan membuat daftar belanja mingguan yang lebih ketat.
          </li>
          <li>
            <strong>Kontrol Transportasi:</strong> Sektor Transportasi sudah terpakai ${rp(catSpent['Transport'] || 0)} dari batas ${rp(1000000)}. Manfaatkan efisiensi perjalanan di minggu terakhir.
          </li>
          <li>
            <strong>Sisa Anggaran Sehat:</strong> Keluarga Santoso berhasil mengamankan sisa anggaran sebesar ${rp(sisa)} (${savingPct}% dari total pemasukan). Pertahankan disiplin finansial ini untuk tabungan masa depan.
          </li>
        </ul>
      </div>
    </div>
  `;
}
