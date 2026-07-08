// data/scheduleData.js

export const mataKuliah = [
  {
    id: '1',
    kode: 'IF-101',
    nama: 'Pemrograman Mobile',
    sks: 3,
    dosen: 'Dr. Andi Wijaya',
    hari: 'Senin',
    jam: '08:00 - 10:30',
    ruang: 'Lab Mobile A'
  },
  {
    id: '2',
    kode: 'IF-102',
    nama: 'Basis Data',
    sks: 3,
    dosen: 'Prof. Budi Santoso',
    hari: 'Senin',
    jam: '10:45 - 13:15',
    ruang: 'Lab Database'
  },
  {
    id: '3',
    kode: 'IF-103',
    nama: 'Jaringan Komputer',
    sks: 3,
    dosen: 'Dr. Citra Dewi',
    hari: 'Selasa',
    jam: '08:00 - 10:30',
    ruang: 'Lab Jaringan'
  },
  {
    id: '4',
    kode: 'IF-104',
    nama: 'Pemrograman Web',
    sks: 3,
    dosen: 'Dr. Eko Prasetyo',
    hari: 'Selasa',
    jam: '10:45 - 13:15',
    ruang: 'Lab Web'
  },
  {
    id: '5',
    kode: 'IF-105',
    nama: 'Kecerdasan Buatan',
    sks: 3,
    dosen: 'Dr. Fitriani',
    hari: 'Rabu',
    jam: '08:00 - 10:30',
    ruang: 'Lab AI'
  },
  {
    id: '6',
    kode: 'IF-106',
    nama: 'Rekayasa Perangkat Lunak',
    sks: 3,
    dosen: 'Dr. Gunawan',
    hari: 'Rabu',
    jam: '10:45 - 13:15',
    ruang: 'Lab RPL'
  }
];

// Generate pertemuan untuk semua mata kuliah (minimal 10)
export const daftarPertemuan = [];
const topics = [
  'Pengenalan Konsep Dasar',
  'Struktur Data dan Algoritma',
  'Implementasi Praktikum',
  'Studi Kasus dan Analisis',
  'Evaluasi Tengah Semester',
  'Optimasi dan Performance',
  'Integrasi Sistem',
  'Pengujian dan Debugging',
  'Deployment dan Maintenance',
  'Evaluasi Akhir Semester'
];

mataKuliah.forEach((mk, index) => {
  for (let i = 1; i <= 10; i++) {
    const date = new Date(2026, 2, (i * 3) + index);
    daftarPertemuan.push({
      id: `${mk.id}-pertemuan-${i}`,
      mataKuliah: mk.nama,
      kode: mk.kode,
      pertemuanKe: i,
      topik: topics[i - 1] || `Topik ${i}`,
      tanggal: date.toLocaleDateString('id-ID', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      })
    });
  }
});

// Data untuk SectionList (Jadwal per Hari)
export const jadwalPerHari = [
  {
    title: 'Senin',
    data: mataKuliah.filter(mk => mk.hari === 'Senin')
  },
  {
    title: 'Selasa',
    data: mataKuliah.filter(mk => mk.hari === 'Selasa')
  },
  {
    title: 'Rabu',
    data: mataKuliah.filter(mk => mk.hari === 'Rabu')
  }
];