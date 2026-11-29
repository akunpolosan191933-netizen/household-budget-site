export const INCOME = [
  { label: 'Gaji', amount: 8500000 },
  { label: 'Usaha sampingan', amount: 1200000 }
];

export const TRANSACTIONS = [
  { date: '2026-11-01', desc: 'Gaji Bulanan', cat: 'Pemasukan', amount: 8500000, type: 'in' },
  { date: '2026-11-02', desc: 'Belanja Pasar Minggu 1', cat: 'Belanja Dapur', amount: 420000, type: 'out' },
  { date: '2026-11-03', desc: 'Token Listrik', cat: 'Listrik & Air', amount: 300000, type: 'out' },
  { date: '2026-11-05', desc: 'Bensin Motor', cat: 'Transport', amount: 150000, type: 'out' },
  { date: '2026-11-06', desc: 'SPP Sekolah Anak', cat: 'Sekolah Anak', amount: 1500000, type: 'out' },
  { date: '2026-11-08', desc: 'Belanja Bulanan Supermarket', cat: 'Belanja Dapur', amount: 980000, type: 'out' },
  { date: '2026-11-09', desc: 'Iuran RT & Kebersihan', cat: 'Lainnya', amount: 515000, type: 'out' },
  { date: '2026-11-10', desc: 'Internet Bulanan', cat: 'Listrik & Air', amount: 350000, type: 'out' },
  { date: '2026-11-11', desc: 'Peralatan Rumah Tangga', cat: 'Lainnya', amount: 950000, type: 'out' },
  { date: '2026-11-12', desc: 'Usaha Sampingan', cat: 'Pemasukan', amount: 1200000, type: 'in' },
  { date: '2026-11-14', desc: 'Ojek Online', cat: 'Transport', amount: 220000, type: 'out' },
  { date: '2026-11-16', desc: 'Belanja Pasar Minggu 3', cat: 'Belanja Dapur', amount: 700000, type: 'out' },
  { date: '2026-11-18', desc: 'Nonton Bioskop Keluarga', cat: 'Hiburan', amount: 450000, type: 'out' },
  { date: '2026-11-20', desc: 'Obat & Vitamin', cat: 'Kesehatan', amount: 300000, type: 'out' },
  { date: '2026-11-22', desc: 'Parkir & Tol', cat: 'Transport', amount: 180000, type: 'out' },
  { date: '2026-11-24', desc: 'Laundry & Kebersihan', cat: 'Lainnya', amount: 480000, type: 'out' },
  { date: '2026-11-25', desc: 'Servis Motor', cat: 'Transport', amount: 350000, type: 'out' }
];

export const BUDGETS = [
  { cat: 'Belanja Dapur', limit: 2500000, spent: 2100000 },
  { cat: 'Listrik & Air', limit: 800000, spent: 650000 },
  { cat: 'Transport', limit: 1000000, spent: 900000 },
  { cat: 'Sekolah Anak', limit: 1500000, spent: 1500000 },
  { cat: 'Hiburan', limit: 600000, spent: 450000 },
  { cat: 'Kesehatan', limit: 500000, spent: 300000 },
  { cat: 'Lainnya', limit: 2000000, spent: 1945000 }
];

export const BILLS = [
  { name: 'Listrik PLN', amount: 420000, due: 5, paid: true },
  { name: 'Air PDAM', amount: 180000, due: 8, paid: true },
  { name: 'Internet', amount: 350000, due: 10, paid: false },
  { name: 'Sekolah Anak', amount: 1500000, due: 15, paid: false },
  { name: 'BPJS Kesehatan', amount: 210000, due: 20, paid: false }
];

export const MONTHLY = [
  { m: 'Jun', spent: 6900000 },
  { m: 'Jul', spent: 7200000 },
  { m: 'Agu', spent: 7450000 },
  { m: 'Sep', spent: 7100000 },
  { m: 'Okt', spent: 7600000 },
  { m: 'Nov', spent: 7845000 }
];

export function rp(n) {
  return 'Rp ' + Number(n).toLocaleString('id-ID');
}
