// Data Mahasiswa dan Transkrip
const studentData = {
  name: 'RIF\'AA YUDHA PRATAMA',
  nim: '25410104480',
  batch: 2022,
  currentIpk: 3.68,
  semesters: [
    {
      semester: 1,
      ip: 3.75,
      totalSks: 20,
      status: 'Excellent',
      courses: [
        { no: 1, code: 'TKS25101', name: 'Matematika I', sks: 4, score: 90, grade: 'A', point: 4.0, status: 'Lulus' },
        { no: 2, code: 'TKS25102', name: 'Fisika Dasar – Mekanika', sks: 2, score: 88, grade: 'A', point: 4.0, status: 'Lulus' },
        { no: 3, code: 'TKS25103', name: 'Algoritma dan Pemrograman', sks: 2, score: 82, grade: 'B+', point: 3.5, status: 'Lulus' },
        { no: 4, code: 'TKS25104', name: 'Geologi dan Geotektonik', sks: 2, score: 85, grade: 'A', point: 4.0, status: 'Lulus' },
        { no: 5, code: 'TKS25105', name: 'Gambar Struktur Bangunan', sks: 3, score: 78, grade: 'B', point: 3.0, status: 'Lulus' },
        { no: 6, code: 'TKS25106', name: 'Analisis Struktur I', sks: 3, score: 87, grade: 'A', point: 4.0, status: 'Lulus' },
        { no: 7, code: 'TKS25107', name: 'Geomatika', sks: 1, score: 81, grade: 'B+', point: 3.5, status: 'Lulus' },
        { no: 8, code: 'TKS25108', name: 'Praktikum Geomatika', sks: 1, score: 86, grade: 'A', point: 4.0, status: 'Lulus' },
        { no: 9, code: 'UNO2010', name: 'Jati Diri Unwiku', sks: 2, score: 76, grade: 'B', point: 3.0, status: 'Lulus' },
      ]
    },
    {
      semester: 2,
      ip: 3.82,
      totalSks: 20,
      status: 'Excellent',
      courses: [
        { no: 1, code: 'TKS25201', name: 'Matematika 2', sks: 3, grade: 'A', point: 4.0, status: 'Lulus', prerequisite: 'TKS25101' },
        { no: 2, code: 'TKS25202', name: 'Kimia', sks: 3, grade: 'A', point: 4.0, status: 'Lulus', prerequisite: '' },
        { no: 3, code: 'TKS25203', name: 'Fisika dasar listrik dan termal', sks: 2, grade: 'A', point: 4.0, status: 'Lulus', prerequisite: 'TKS25106' },
        { no: 4, code: 'TKS25204', name: 'Analisa struktur II', sks: 3, grade: 'B+', point: 3.5, status: 'Lulus', prerequisite: '' },
        { no: 5, code: 'TKS25205', name: 'Rekayasa lingkungan', sks: 2, grade: 'A', point: 4.0, status: 'Lulus', prerequisite: '' },
        { no: 6, code: 'TKS25206', name: 'Mekanika fluida', sks: 2, grade: 'B', point: 3.0, status: 'Lulus', prerequisite: '' },
        { no: 7, code: 'TKS25207', name: 'Rekayasa lalu lintas', sks: 2, grade: 'A', point: 4.0, status: 'Lulus', prerequisite: '' },
        { no: 8, code: 'TKS25208', name: 'Mekanika tanah', sks: 3, grade: 'A', point: 4.0, status: 'Lulus', prerequisite: '' },
      ]
    },
    {
      semester: 3,
      ip: 3.65,
      totalSks: 22,
      status: 'Very Good',
      courses: [
        { no: 1, code: 'TKS25301', name: 'Matematika 3', sks: 3, grade: 'B+', point: 3.5, status: 'Lulus', prerequisite: 'TKS25201' },
        { no: 2, code: 'TKS25302', name: 'Biologi lingkungan dan ekologi', sks: 2, grade: 'A', point: 4.0, status: 'Lulus', prerequisite: '' },
        { no: 3, code: 'TKS25303', name: 'Mekanika Bahan', sks: 3, grade: 'A', point: 4.0, status: 'Lulus', prerequisite: 'TKS25106' },
        { no: 4, code: 'TKS25304', name: 'Bahan bangunan dan dasar-dasar teknologi beton', sks: 3, grade: 'B', point: 3.0, status: 'Lulus', prerequisite: '' },
        { no: 5, code: 'TKS25305', name: 'Geometri jalan raya', sks: 2, grade: 'A', point: 4.0, status: 'Lulus', prerequisite: '' },
        { no: 6, code: 'TKS25306', name: 'Rekayasa pondasi', sks: 4, grade: 'B+', point: 3.5, status: 'Lulus', prerequisite: 'TKS25208' },
        { no: 7, code: 'TKS25307', name: 'Praktikum mekanika tanah', sks: 1, grade: 'B', point: 3.0, status: 'Lulus', prerequisite: 'TKS25208' },
        { no: 8, code: 'TKS25308', name: 'Struktur kayu dan bambu', sks: 2, grade: 'A', point: 4.0, status: 'Lulus', prerequisite: 'TKS25204' },
        { no: 9, code: 'TKS25309', name: 'Hidraulika', sks: 1, grade: 'A', point: 4.0, status: 'Lulus', prerequisite: 'TKS25206' },
        { no: 10, code: 'TKS25310', name: 'Praktikum hidraulika', sks: 1, grade: 'A', point: 4.0, status: 'Lulus', prerequisite: 'TKS25206' },
      ]
    },
    {
      semester: 4,
      ip: 3.71,
      totalSks: 22,
      status: 'Excellent',
      courses: [
        { no: 1, code: 'TKS25401', name: 'Metode Numerik', sks: 3, grade: '', point: 0.0, status: '', prerequisite: '' },
        { no: 2, code: 'TKS25402', name: 'Statistik dan Probabilitas', sks: 2, grade: '', point: 0.0, status: '', prerequisite: '' },
        { no: 3, code: 'TKS25403', name: 'Analisis Struktur III', sks: 2, grade: '', point: 0.0, status: '', prerequisite: 'TKS25204' },
        { no: 4, code: 'TKS25404', name: 'Struktur Baja I', sks: 2, grade: '', point: 0.0, status: '', prerequisite: 'TKS25303' },
        { no: 5, code: 'TKS25405', name: 'Struktur Beton Bertulang I', sks: 3, grade: '', point: 0.0, status: '', prerequisite: 'TKS25303' },
        { no: 6, code: 'TKS25406', name: 'Bahan Perkerasan', sks: 2, grade: '', point: 0.0, status: '', prerequisite: '' },
        { no: 7, code: 'TKS25407', name: 'Manajemen Konstruksi', sks: 3, grade: '', point: 0.0, status: '', prerequisite: '' },
        { no: 8, code: 'TKS25408', name: 'Hidrologi Terapan', sks: 1, grade: '', point: 0.0, status: '', prerequisite: '' },
        { no: 9, code: 'TKS25409', name: 'Praktikum Teknologi Bahan & Beton', sks: 1, grade: '', point: 0.0, status: '', prerequisite: 'TKS25304' },
        { no: 10, code: 'TKS25410', name: 'Praktikum Hidrologi', sks: 1, grade: '', point: 0.0, status: '', prerequisite: '' },
        { no: 11, code: 'TKS25411', name: 'Bahasa Inggris Teknik', sks: 2, grade: '', point: 0.0, status: '', prerequisite: '' },
      ]
    },
    {
      semester: 5,
      ip: 3.68,
      totalSks: 24,
      status: 'Excellent',
      courses: [
        { no: 1, code: 'TKS25501', name: 'Matematika IV', sks: 2, grade: '', point: 0.0, status: '', prerequisite: 'TKS25301' },
        { no: 2, code: 'TKS25502', name: 'Struktur Baja II', sks: 3, grade: '', point: 0.0, status: '', prerequisite: 'TKS25404' },
        { no: 3, code: 'TKS25503', name: 'Struktur Beton Bertulang II', sks: 3, grade: '', point: 0.0, status: '', prerequisite: 'TKS25405' },
        { no: 4, code: 'TKS25504', name: 'Rekayasa Irigasi', sks: 3, grade: '', point: 0.0, status: '', prerequisite: 'TKS25408' },
        { no: 5, code: 'TKS25505', name: 'Drainase', sks: 2, grade: '', point: 0.0, status: '', prerequisite: 'TKS25408' },
        { no: 6, code: 'TKS25506', name: 'Metode Pelaksanaan Konstruksi', sks: 2, grade: '', point: 0.0, status: '', prerequisite: 'TKS25407' },
        { no: 7, code: 'TKS25507', name: 'K3 Konstruksi & Manajemen Risiko', sks: 2, grade: '', point: 0.0, status: '', prerequisite: 'TKS25407' },
        { no: 8, code: 'TKS25508', name: 'Praktikum Bahan Perkerasan', sks: 1, grade: '', point: 0.0, status: '', prerequisite: 'TKS25406' },
        { no: 9, code: 'UNO3011', name: 'Kewirausahaan', sks: 3, grade: '', point: 0.0, status: '', prerequisite: '' },
        { no: 10, code: 'UNO3012', name: 'KKN (Kuliah Kerja Nyata)', sks: 3, grade: '', point: 0.0, status: '', prerequisite: '≥ 80 SKS' },
      ]
    },
    {
      semester: 6,
      ip: '',
      totalSks: 18,
      status: '',
      courses: [
        { no: 1, code: 'TKS25601', name: 'Aplikasi Komputer Teknik Sipil', sks: 2, grade: '', point: 0.0, status: '', prerequisite: '' },
        { no: 2, code: 'TKS25602', name: 'Perancangan Bangunan Sipil I (Capstone)', sks: 2, grade: '', point: 0.0, status: '', prerequisite: '' },
        { no: 3, code: 'TKS25603', name: 'Praktik Kerja', sks: 2, grade: '', point: 0.0, status: '', prerequisite: '≥ 100 SKS' },
        { no: 4, code: 'UNO2001', name: 'Pend. Pancasila', sks: 2, grade: '', point: 0.0, status: '', prerequisite: '' },
        { no: 5, code: 'TKSP', name: 'MK Pilihan', sks: 2, grade: '', point: 0.0, status: '', prerequisite: '' },
        { no: 6, code: 'TKSP', name: 'MK Pilihan', sks: 2, grade: '', point: 0.0, status: '', prerequisite: '' },
        { no: 7, code: 'TKSP', name: 'MK Pilihan', sks: 2, grade: '', point: 0.0, status: '', prerequisite: '' },
        { no: 8, code: 'TKSP', name: 'MK Pilihan', sks: 2, grade: '', point: 0.0, status: '', prerequisite: '' },
        { no: 9, code: 'TKSP', name: 'MK Pilihan', sks: 2, grade: '', point: 0.0, status: '', prerequisite: '' },
      ]
    },
    {
      semester: 7,
      ip: 3.70,
      totalSks: 14,
      status: 'Excellent',
      courses: [
        { no: 1, code: 'TKS25701', name: 'Metode Penelitian', sks: 2, grade: 'A', point: 4.0, status: 'Lulus' },
        { no: 2, code: 'TKS25702', name: 'Etika Profesi & Tanggung Jawab Insinyur', sks: 2, grade: 'A', point: 4.0, status: 'Lulus (Prasyarat: UNO3011)' },
        { no: 3, code: 'TKS25703', name: 'Perancangan Bangunan Sipil II (Capstone)', sks: 2, grade: 'B+', point: 3.5, status: 'Lulus' },
        { no: 4, code: 'UNO2002', name: 'Pend. Kewarganegaraan', sks: 2, grade: 'A', point: 4.0, status: 'Lulus' },
        { no: 5, code: 'UNO2003', name: 'Bahasa Indonesia', sks: 2, grade: 'A', point: 4.0, status: 'Lulus' },
        { no: 6, code: 'UNO2004', name: 'Pendidikan Agama', sks: 2, grade: 'A', point: 4.0, status: 'Lulus' },
        { no: 7, code: 'TKSP', name: 'MK Pilihan', sks: 2, grade: 'B+', point: 3.5, status: 'Lulus' },
      ]
    },
    {
      semester: 8,
      ip: 3.85,
      totalSks: 4,
      status: 'Excellent',
      courses: [
        { no: 1, code: 'TKS25801', name: 'Tugas Akhir', sks: 3, score: 88, grade: 'A', point: 4.0, status: 'Lulus (Prasyarat: ≥ 125 SKS)' },
        { no: 2, code: 'TKS25802', name: 'Pendaran', sks: 1, score: 85, grade: 'A', point: 4.0, status: 'Lulus (Prasyarat: TKS25801)' },
      ]
    }
  ]
};

// Opsi mata kuliah pilihan dikelompokkan per konsentrasi
const ELECTIVE_OPTIONS = {
  'Konsentrasi Struktur': [
    { code: 'TKSP2501', name: 'Analisis Dinamika Struktur & Teknik Gempa', sks: 2 },
    { code: 'TKSP2502', name: 'Beton Pracetak & Prategang', sks: 2 },
    { code: 'TKSP2503', name: 'Metode Elemen Hingga', sks: 2 },
    { code: 'TKSP2504', name: 'Struktur Jembatan', sks: 2 },
  ],
  'Konsentrasi Transport': [
    { code: 'TKSP2505', name: 'Perencanaan dan Permodelan Transportasi', sks: 2 },
    { code: 'TKSP2506', name: 'Manajemen Lalu Lintas', sks: 2 },
    { code: 'TKSP2507', name: 'Jalan Rel', sks: 2 },
    { code: 'TKSP2508', name: 'Lapangan Terbang', sks: 2 },
    { code: 'TKSP2509', name: 'Perkerasan Jalan Raya', sks: 2 },
  ],
  'Konsentrasi Hidroteknik': [
    { code: 'TKSP2510', name: 'Rekayasa Sungai', sks: 2 },
    { code: 'TKSP2511', name: 'Pengembangan & Manajemen SDA', sks: 2 },
    { code: 'TKSP2512', name: 'Bangunan Air', sks: 2 },
    { code: 'TKSP2513', name: 'Dasar Teknik Pantai & Lepas Pantai', sks: 2 },
    { code: 'TKSP2514', name: 'Pengendalian Sedimen dan Erosi', sks: 2 },
  ],
  'Konsentrasi Geoteknik': [
    { code: 'TKSP2515', name: 'Pemindahan Tanah Mekanis', sks: 2 },
    { code: 'TKSP2516', name: 'Trowongan dan Galian Dalam', sks: 2 },
    { code: 'TKSP2517', name: 'Aplikasi Geosintetik', sks: 2 },
    { code: 'TKSP2518', name: 'Mekanika Batuan', sks: 2 },
    { code: 'TKSP2519', name: 'Perbaikan Tanah', sks: 2 },
  ],
  'Konsentrasi Manajemen Konstruksi': [
    { code: 'TKSP2520', name: 'Estimasi Biaya', sks: 2 },
    { code: 'TKSP2521', name: 'Ekonomi Teknik', sks: 2 },
    { code: 'TKSP2522', name: 'Infrastruktur Berkelanjutan', sks: 2 },
    { code: 'TKSP2523', name: 'Aspek Hukum Pembangunan', sks: 2 },
    { code: 'TKSP2524', name: 'Pengelolaan Alat Berat', sks: 2 },
    { code: 'TKSP2525', name: 'Pemeliharaan & Perawatan Infrastruktur', sks: 2 },
  ],
  'Konsentrasi Lingkungan': [
    { code: 'TKSP2526', name: 'Teknik Pengelolaan Air & Air Limbah', sks: 2 },
    { code: 'TKSP2527', name: 'Mitigasi Bencana Alam', sks: 2 },
  ]
};

// Opsi Pendidikan Agama (disederhanakan: hanya UNO2004)
const RELIGION_OPTIONS = [
  { code: 'UNO2004', name: 'Pendidikan Agama', sks: 2 },
];

// Current semester yang dipilih
let currentSemester = 1;
let isEditMode = false;
// Jumlah semester yang sudah ditempuh (default: semua tersedia)
let completedSemesters = studentData.semesters.length;

// Fungsi untuk konversi nilai angka ke letter grade dan poin
function convertScoreToGrade(score) {
  score = parseInt(score) || 0;
  
  if (score >= 85) return { grade: 'A', point: 4.0 };
  if (score >= 80) return { grade: 'B+', point: 3.5 };
  if (score >= 75) return { grade: 'B', point: 3.0 };
  if (score >= 70) return { grade: 'C+', point: 2.5 };
  if (score >= 60) return { grade: 'C', point: 2.0 };
  if (score >= 50) return { grade: 'D', point: 1.0 };
  return { grade: 'E', point: 0.0 };
}

// Fungsi untuk render table berdasarkan semester
function renderTable(semester) {
  const semesterData = studentData.semesters.find(s => s.semester === semester);
  const tableBody = document.getElementById('tableBody');
  
  if (!semesterData) return;

  // Clear table
  tableBody.innerHTML = '';

  // Render setiap course
  semesterData.courses.forEach(course => {
    const gradeClass = 'grade-' + (course.grade ? course.grade.split('+')[0].trim() : 'none');
    const row = document.createElement('tr');
    row.className = gradeClass;
    
    const isElectivePlaceholder = (course.code && course.code.startsWith && course.code.startsWith('TKSP')) || course.name === 'MK Pilihan';
    const isReligionPlaceholder = (course.code && course.code.startsWith && course.code.startsWith('UNO200')) || (course.name && course.name.toLowerCase().includes('pendidikan agama'));

    const statusText = course.status || '';

    if (isEditMode) {
      // Mode edit - nilai bisa diubah dengan input angka
      row.innerHTML = `
        <td>${course.no}</td>
        <td>${course.code}</td>
        <td>` + (isElectivePlaceholder ? generateElectiveSelectHTML(semester, course) : (isReligionPlaceholder ? generateReligionSelectHTML(semester, course) : `${course.name}`)) + `</td>
        <td style="text-align: center;">${course.sks}</td>
        <td style="text-align: center;">
          <input type="number" min="0" max="100" class="score-input" data-semester="${semester}" data-course="${course.code}" value="${course.score || 0}" onchange="updateScore(this, ${semester}, '${course.code}')">
        </td>
        <td style="text-align: center;"><span class="grade-badge" id="badge-${course.code}">${course.grade || ''}</span></td>
        <td style="text-align: center;"><span id="point-${course.code}">${course.point || 0}</span></td>
        <td class="status-cell" style="text-align: center;">${statusText}</td>
      `;
    } else {
      // Mode normal
      row.innerHTML = `
        <td>${course.no}</td>
        <td>${course.code}</td>
        <td>${course.name}</td>
        <td style="text-align: center;">${course.sks}</td>
        <td style="text-align: center;"><strong>${course.score || 0}</strong></td>
        <td style="text-align: center;"><span class="grade-badge">${course.grade || ''}</span></td>
        <td style="text-align: center;">${course.point || 0}</td>
        <td class="status-cell" style="text-align: center;">${statusText}</td>
      `;
    }
    
    tableBody.appendChild(row);
  });

  // Update summary info
  document.getElementById('totalSks').textContent = semesterData.totalSks;
  document.getElementById('semesterIp').textContent = semesterData.ip;
  document.getElementById('summaryTotalSks').textContent = semesterData.totalSks;
  document.getElementById('summaryIp').textContent = semesterData.ip;
  document.getElementById('summaryIpk').textContent = studentData.currentIpk;
  document.getElementById('summaryStatus').textContent = semesterData.status;
}

// Fungsi untuk switch semester
function switchSemester(semester, event) {
  currentSemester = semester;

  // Update active tab
  const tabs = document.querySelectorAll('.tab-btn');
  tabs.forEach(tab => tab.classList.remove('active'));
  event.target.classList.add('active');

  // Render table untuk semester yang dipilih
  renderTable(semester);

  // Smooth scroll ke table
  document.querySelector('.main-content').scrollIntoView({ behavior: 'smooth' });
}

// Fungsi Print
function printTranscript(mode = 'current') {
  // Populate print layout dengan data
  document.getElementById('print-name').textContent = studentData.name;
  document.getElementById('print-nim').textContent = studentData.nim;
  document.getElementById('print-ipk').textContent = studentData.currentIpk;

  // Hitung total SKS semua semester
  const totalSks = studentData.semesters.reduce((sum, sem) => sum + sem.totalSks, 0);
  document.getElementById('print-total-sks').textContent = totalSks;

  // Generate semester HTML berdasarkan mode
  const semestersContainer = document.getElementById('print-semesters-container');
  semestersContainer.innerHTML = '';

  if (mode === 'current') {
    // Cetak semester saat ini saja
    const semesterData = studentData.semesters.find(s => s.semester === currentSemester);
    if (semesterData) {
      const semesterHTML = createPrintSemesterHTML(semesterData);
      semestersContainer.innerHTML = semesterHTML;
    }
  } else if (mode === 'all') {
    // Cetak semua semester yang dipilih (1..completedSemesters)
    const allSemestersHTML = createPrintAllSemestersHTML(completedSemesters);
    semestersContainer.innerHTML = allSemestersHTML;
  }

  // Set print date
  const now = new Date();
  const dateStr = now.toLocaleDateString('id-ID', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
  document.getElementById('print-date').textContent = dateStr;

  // Print
  window.print();
}

// Helper function untuk create semester HTML (satu semester saja)
function createPrintSemesterHTML(semesterData) {
  // Return only the table HTML so it appears immediately below the print info
  let html = `
    <table class="print-course-table">
      <thead>
        <tr>
          <th>No</th>
          <th>Kode</th>
          <th>Mata Kuliah</th>
          <th>SKS</th>
          <th>Nilai</th>
          <th>Grade</th>
          <th>Poin</th>
        </tr>
      </thead>
      <tbody>
  `;

  semesterData.courses.forEach(course => {
    html += `
      <tr>
        <td>${course.no}</td>
        <td>${course.code}</td>
        <td style="text-align: left; padding-left: 8px;">${course.name}</td>
        <td style="text-align: center;">${course.sks}</td>
        <td style="text-align: center;">${course.score || 0}</td>
        <td style="text-align: center;">${course.grade}</td>
        <td style="text-align: center;">${course.point}</td>
      </tr>
    `;
  });

  html += `
      </tbody>
      <tfoot>
        <tr style="background: #f3f4f6; font-weight: 600;">
          <td colspan="3" style="text-align: right;">Total</td>
          <td style="text-align: center;">${semesterData.totalSks}</td>
          <td></td>
          <td style="text-align: center;">${semesterData.ip}</td>
          <td></td>
        </tr>
      </tfoot>
    </table>
  `;

  return html;
}

// Helper function untuk create all semestres dalam 1 tabel besar
function createPrintAllSemestersHTML(limitSemesters) {
  const maxSem = Math.max(1, Math.min(limitSemesters || completedSemesters, studentData.semesters.length));
  let totalSksAll = 0;
  let totalPoints = 0;

  let html = `
    <table class="print-course-table">
      <thead>
        <tr>
          <th style="width: 5%;">Sem</th>
          <th style="width: 8%;">Kode</th>
          <th style="width: 35%;">Mata Kuliah</th>
          <th style="width: 5%;">SKS</th>
          <th style="width: 6%;">Nilai</th>
          <th style="width: 6%;">Grade</th>
          <th style="width: 6%;">Poin</th>
        </tr>
      </thead>
      <tbody>
  `;

  // Loop semester hingga batas yang dipilih
  studentData.semesters.slice(0, maxSem).forEach((semesterData) => {
    semesterData.courses.forEach((course, courseIndex) => {
      totalSksAll += course.sks;
      totalPoints += (course.sks * (course.point || 0));

      html += `
        <tr>
          ${courseIndex === 0 ? `<td rowspan="${semesterData.courses.length}" style="font-weight: bold; background: #f0f4f8; text-align: center; vertical-align: middle; padding: 1px;">${semesterData.semester}</td>` : ''}
          <td style="text-align: center;">${course.code}</td>
          <td style="text-align: left; padding-left: 4px; font-size: 8px;">${course.name}</td>
          <td style="text-align: center;">${course.sks}</td>
          <td style="text-align: center;">${course.score || 0}</td>
          <td style="text-align: center;">${course.grade}</td>
          <td style="text-align: center;">${course.point || 0}</td>
        </tr>
      `;
    });
  });

  // Hitung rata-rata IP (hindari pembagian 0)
  const averageIp = totalSksAll ? (totalPoints / totalSksAll).toFixed(2) : '0.00';

  html += `
      </tbody>
      <tfoot>
        <tr style="background: #dbeafe; font-weight: bold;">
          <td colspan="3" style="text-align: right; padding-right: 4px;">TOTAL</td>
          <td style="text-align: center;">${totalSksAll}</td>
          <td></td>
          <td style="background: #fff9e6; color: #b45309; text-align: center;">Avg</td>
          <td style="background: #fff9e6; color: #b45309; text-align: center;">${averageIp}</td>
        </tr>
        <tr style="background: #f0f4f8; font-size: 8px;">
          <td colspan="7" style="padding: 2px 4px;">
            <strong>Info:</strong> Total SKS: ${totalSksAll} | Rata-rata IP: ${averageIp} | IPK Kumulatif: ${studentData.currentIpk}
          </td>
        </tr>
      </tfoot>
    </table>
  `;

  return html;
}

// Fungsi Download
function downloadTranscript() {
  const element = document.documentElement;
  const opt = {
    margin: 10,
    filename: `Transkrip_${studentData.name}_${new Date().getTime()}.html`,
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2 },
    jsPDF: { orientation: 'portrait', unit: 'mm', format: 'a4' }
  };

  // Simple download as HTML
  const content = document.documentElement.outerHTML;
  const blob = new Blob([content], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Transkrip_${studentData.name}.html`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  // Set student data
  document.getElementById('studentName').textContent = studentData.name;
  document.getElementById('studentNim').textContent = studentData.nim;
  document.getElementById('ipkValue').textContent = studentData.currentIpk;

  // Load data dari localStorage jika ada (pindah sebelum renderTable agar tampilan mencerminkan saved)
  loadFromLocalStorage();

  // Render semester 1 by default
  renderTable(1);

  // Add animation
  const sections = document.querySelectorAll('.section');
  sections.forEach((section, index) => {
    section.style.animation = `slideIn 0.5s ease-out ${index * 0.1}s both`;
  });

  // Inisialisasi selector jumlah semester yang ditempuh
  const select = document.getElementById('completedSemestersSelect');
  if (select) {
    // Isi opsi berdasarkan jumlah data semester yang tersedia
    const maxSemesters = studentData.semesters.length;
    select.innerHTML = '';
    for (let i = 1; i <= maxSemesters; i++) {
      const opt = document.createElement('option');
      opt.value = i;
      opt.textContent = i;
      select.appendChild(opt);
    }

    // Load saved choice jika ada
    const saved = localStorage.getItem('completedSemesters');
    if (saved && parseInt(saved) >= 1 && parseInt(saved) <= maxSemesters) {
      completedSemesters = parseInt(saved);
    } else {
      completedSemesters = maxSemesters;
    }

    select.value = completedSemesters;
  }

  // Normalisasi mata kuliah agama: pastikan hanya 1 mata kuliah agama (2 SKS)
  normalizeReligionCourses();
  // Pastikan semua entri agama menggunakan kode UNO2004
  setAllReligionCodesToUNO2004();
  // Pastikan kode untuk mata kuliah inti (Pancasila, Kewarganegaraan, Bahasa Indonesia)
  normalizeCoreCourseCodes();
});

// Fungsi untuk update score (nilai angka)
function updateScore(input, semester, courseCode) {
  let score = parseInt(input.value);
  if (isNaN(score)) score = 0;
  
  // Validasi range 0-100
  if (score < 0) score = 0;
  if (score > 100) score = 100;
  
  input.value = score;
  
  // Konversi ke grade dan point
  const gradeData = convertScoreToGrade(score);
  
  // Update data
  const semesterData = studentData.semesters.find(s => s.semester === semester);
  if (!semesterData) return;
  const course = semesterData.courses.find(c => c.code === courseCode);
  
  // Jika tidak ditemukan berdasarkan code (karena placeholder 'TKSP' duplikat), coba cari berdasarkan data-course attribute menggunakan course.no
  if (!course) {
    const courseNo = parseInt(input.closest('tr').children[0].textContent);
    if (!isNaN(courseNo)) {
      const fallback = semesterData.courses.find(c => c.no === courseNo);
      if (fallback) {
        // update reference
        course = fallback;
      }
    }
  }

  if (course) {
    course.score = score;
    course.grade = gradeData.grade;
    course.point = gradeData.point;

    // Tentukan status lulus/tidak berdasarkan point (>= 2.0 = Lulus)
    course.status = (parseFloat(course.point) >= 2.0) ? 'Lulus' : 'Tidak Lulus';
    
    // Update UI - badge
    const badge = document.getElementById(`badge-${courseCode}`);
    if (badge) {
      badge.textContent = gradeData.grade;
    }
    
    // Update UI - poin
    const pointSpan = document.getElementById(`point-${courseCode}`);
    if (pointSpan) {
      pointSpan.textContent = gradeData.point;
    }

    // Update row class & status cell
    const row = input.closest('tr');
    if (row) {
      row.className = 'grade-' + (gradeData.grade ? gradeData.grade.split('+')[0].trim() : 'none');
      const statusCell = row.querySelector('.status-cell');
      if (statusCell) {
        statusCell.textContent = course.status;
        statusCell.classList.remove('status-lulus', 'status-tidak');
        statusCell.classList.add(course.status === 'Lulus' ? 'status-lulus' : 'status-tidak');
      } else {
        // fallback: update last cell
        const last = row.cells[row.cells.length - 1];
        if (last) last.textContent = course.status;
      }
    }

    // Simpan perubahan segera
    saveToLocalStorage();
  }
}

// Generate HTML string for elective select (grouped by concentration)
function generateElectiveSelectHTML(semester, course) {
  let html = `<select onchange="chooseElective(this, ${semester}, ${course.no})" class="elective-select">
    <option value="">-- Pilih MK Pilihan --</option>`;

  Object.keys(ELECTIVE_OPTIONS).forEach(group => {
    html += `<optgroup label="${group}">`;
    ELECTIVE_OPTIONS[group].forEach(opt => {
      const selected = (opt.code === course.code || opt.name === course.name) ? 'selected' : '';
      html += `<option value="${opt.code}" ${selected}>${opt.name}</option>`;
    });
    html += `</optgroup>`;
  });

  html += `</select>`;
  return html;
}

// Handler ketika pengguna memilih MK pilihan
function chooseElective(selectEl, semesterNum, courseNo) {
  const selectedCode = selectEl.value;
  const semesterData = studentData.semesters.find(s => s.semester === semesterNum);
  if (!semesterData) return;

  const course = semesterData.courses.find(c => c.no === courseNo);
  if (!course) return;

  if (!selectedCode) {
    // Reset ke placeholder
    course.code = 'TKSP';
    course.name = 'MK Pilihan';
    course.sks = course.sks || 2;
    course.prerequisite = '';
  } else {
    // Cari di ELECTIVE_OPTIONS
    let found = null;
    Object.values(ELECTIVE_OPTIONS).forEach(arr => {
      arr.forEach(opt => { if (opt.code === selectedCode) found = opt; });
    });

    if (found) {
      course.code = found.code;
      course.name = found.name;
      course.sks = found.sks;
      course.prerequisite = course.prerequisite || '';
    }
  }

  // Re-render current semester to reflect changes
  renderTable(semesterNum);
}

// Generate HTML for religion select
function generateReligionSelectHTML(semester, course) {
  let html = `<select onchange="chooseReligion(this, ${semester}, ${course.no})" class="religion-select">
    <option value="">-- Pilih Pendidikan Agama --</option>`;

  RELIGION_OPTIONS.forEach(opt => {
    const selected = (opt.code === course.code || opt.name === course.name) ? 'selected' : '';
    html += `<option value="${opt.code}" ${selected}>${opt.name}</option>`;
  });

  html += `</select>`;
  return html;
}

// Handler untuk memilih agama
function chooseReligion(selectEl, semesterNum, courseNo) {
  const selectedCode = selectEl.value;
  const semesterData = studentData.semesters.find(s => s.semester === semesterNum);
  if (!semesterData) return;

  const course = semesterData.courses.find(c => c.no === courseNo);
  if (!course) return;

  if (!selectedCode) {
    course.code = 'UNO2004';
    course.name = 'Pendidikan Agama';
    course.sks = course.sks || 2;
    course.prerequisite = '';
  } else {
    const found = RELIGION_OPTIONS.find(opt => opt.code === selectedCode);
    if (found) {
      course.code = found.code;
      course.name = found.name;
      course.sks = found.sks;
      course.prerequisite = '';
    }
  }

  renderTable(semesterNum);
}

// Pastikan hanya satu mata kuliah agama di seluruh data (pertahankan yang pertama)
function normalizeReligionCourses() {
  const religionCodes = new Set(RELIGION_OPTIONS.map(o => o.code));
  let firstFound = null;

  studentData.semesters.forEach(sem => {
    sem.courses.forEach(course => {
      const isReligionCode = course.code && religionCodes.has(course.code);
      const isReligionName = course.name && course.name.toLowerCase().includes('pendidikan agama');
      if (isReligionCode || isReligionName) {
        if (!firstFound) {
          // keep this one, enforce SKS = 2
          firstFound = { sem: sem.semester, no: course.no };
          course.code = course.code || 'UNO2004';
          course.name = course.name || 'Pendidikan Agama';
          course.sks = 2;
          course.prerequisite = '';
        } else {
          // clear other religion entries
          course.code = '';
          course.name = '';
          course.sks = 0;
          course.score = undefined;
          course.grade = '';
          course.point = 0.0;
          course.status = '';
          course.prerequisite = '';
        }
      }
    });
  });
}

// Set semua mata kuliah yang berhubungan dengan agama agar menggunakan kode UNO2004
function setAllReligionCodesToUNO2004() {
  studentData.semesters.forEach(sem => {
    sem.courses.forEach(course => {
      if (course && course.name && course.name.toLowerCase().includes('pendidikan agama')) {
        course.code = 'UNO2004';
      }
      if (course && course.code && String(course.code).startsWith('UNO200')) {
        course.code = 'UNO2004';
      }
    });
  });
}

// Normalisasi kode untuk beberapa mata kuliah umum
function normalizeCoreCourseCodes() {
  studentData.semesters.forEach(sem => {
    sem.courses.forEach(course => {
      if (!course || !course.name) return;
      const name = String(course.name).toLowerCase();
      if (name.includes('pancasila')) {
        course.code = 'UNO2001';
        course.name = 'Pend. Pancasila';
        course.sks = 2;
      } else if (name.includes('kewarganegaraan')) {
        course.code = 'UNO2002';
        course.name = 'Pend. Kewarganegaraan';
        course.sks = 2;
      } else if (name.includes('bahasa indonesia')) {
        course.code = 'UNO2003';
        course.name = 'Bahasa Indonesia';
        course.sks = 2;
      }
    });
  });
}

// Fungsi untuk toggle edit mode
function toggleEditMode() {
  isEditMode = !isEditMode;
  const editBtn = document.getElementById('editBtn');
  const nameItem = document.getElementById('nameItem');
  const nimItem = document.getElementById('nimItem');
  const batchItem = document.getElementById('batchItem');
  const nameSpan = document.getElementById('studentName');
  const nimSpan = document.getElementById('studentNim');
  const batchSpan = document.getElementById('batchValue');

  if (isEditMode) {
    // Mode edit ON
    editBtn.textContent = '💾 Simpan';
    editBtn.classList.remove('btn-secondary');
    editBtn.classList.add('btn-primary');

    // Ubah nama menjadi input
    const nameInput = document.createElement('input');
    nameInput.type = 'text';
    nameInput.id = 'nameInput';
    nameInput.value = nameSpan.textContent;
    nameInput.placeholder = 'Masukkan nama mahasiswa';
    nameInput.className = 'editable-input';
    nameSpan.replaceWith(nameInput);

    // Ubah NIM menjadi input
    const nimInput = document.createElement('input');
    nimInput.type = 'text';
    nimInput.id = 'nimInput';
    nimInput.value = nimSpan.textContent;
    nimInput.placeholder = 'Masukkan NIM';
    nimInput.className = 'editable-input';
    nimSpan.replaceWith(nimInput);

    // Ubah Angkatan menjadi input
    const batchInput = document.createElement('input');
    batchInput.type = 'number';
    batchInput.id = 'batchInput';
    batchInput.value = batchSpan.textContent;
    batchInput.placeholder = 'Masukkan tahun angkatan';
    batchInput.className = 'editable-input';
    batchSpan.replaceWith(batchInput);

    // Re-render table untuk menampilkan select nilai
    renderTable(currentSemester);

    // Focus ke input nama
    document.getElementById('nameInput').focus();
  } else {
    // Mode edit OFF - Simpan data
    const nameInput = document.getElementById('nameInput');
    const nimInput = document.getElementById('nimInput');
    const batchInput = document.getElementById('batchInput');

    if (nameInput && nimInput && batchInput) {
      const newName = nameInput.value.trim() || studentData.name;
      const newNim = nimInput.value.trim() || studentData.nim;
      const newBatch = parseInt(batchInput.value) || studentData.batch;

      // Update data
      studentData.name = newName;
      studentData.nim = newNim;
      studentData.batch = newBatch;

      // Ubah kembali ke span
      const nameSpan = document.createElement('span');
      nameSpan.id = 'studentName';
      nameSpan.className = 'info-value';
      nameSpan.textContent = newName;
      nameInput.replaceWith(nameSpan);

      const nimSpan = document.createElement('span');
      nimSpan.id = 'studentNim';
      nimSpan.className = 'info-value';
      nimSpan.textContent = newNim;
      nimInput.replaceWith(nimSpan);

      const batchSpan = document.createElement('span');
      batchSpan.id = 'batchValue';
      batchSpan.className = 'info-value';
      batchSpan.textContent = newBatch;
      batchInput.replaceWith(batchSpan);

      // Update button
      editBtn.textContent = '✏️ Edit';
      editBtn.classList.remove('btn-primary');
      editBtn.classList.add('btn-secondary');

      // Re-render table untuk kembali ke mode normal
      renderTable(currentSemester);

      // Save ke localStorage
      saveToLocalStorage();

      // Show notifikasi
      showNotification('Data berhasil disimpan! ✓');
    }
  }
}

// Update pilihan jumlah semester yang ditempuh
function updateCompletedSemesters(value) {
  const v = parseInt(value) || studentData.semesters.length;
  completedSemesters = Math.max(1, Math.min(v, studentData.semesters.length));
  localStorage.setItem('completedSemesters', String(completedSemesters));
  showNotification(`Menetapkan ${completedSemesters} semester ditempuh`);
}

// Fungsi save ke localStorage
function saveToLocalStorage() {
  localStorage.setItem('studentName', studentData.name);
  localStorage.setItem('studentNim', studentData.nim);
  
  // Save semua nilai mata kuliah
  studentData.semesters.forEach(semester => {
    semester.courses.forEach(course => {
      const key = `grade-${semester.semester}-${course.code || ('no'+course.no)}`;
      localStorage.setItem(key, JSON.stringify({
        score: course.score,
        grade: course.grade,
        point: course.point,
        status: course.status
      }));
    });
  });
}

// Fungsi load dari localStorage
function loadFromLocalStorage() {
  const savedName = localStorage.getItem('studentName');
  const savedNim = localStorage.getItem('studentNim');

  if (savedName) {
    studentData.name = savedName;
    const el = document.getElementById('studentName');
    if (el) el.textContent = savedName;
  }

  if (savedNim) {
    studentData.nim = savedNim;
    const el = document.getElementById('studentNim');
    if (el) el.textContent = savedNim;
  }

  // Load semua nilai mata kuliah
  studentData.semesters.forEach(semester => {
    semester.courses.forEach(course => {
      const key = `grade-${semester.semester}-${course.code || ('no'+course.no)}`;
      const saved = localStorage.getItem(key);
      if (saved) {
        try {
          const data = JSON.parse(saved);
          course.score = data.score;
          course.grade = data.grade;
          course.point = data.point;
          course.status = data.status || ((course.point >= 2.0) ? 'Lulus' : 'Tidak Lulus');
        } catch (e) {
          // ignore parse errors
        }
      } else {
        // Ensure status exist for older entries
        if (typeof course.status === 'undefined' || course.status === null || course.status === '') {
          course.status = (course.point >= 2.0) ? 'Lulus' : 'Tidak Lulus';
        }
      }
    });
  });
}

// Fungsi show notifikasi
function showNotification(message) {
  const notification = document.createElement('div');
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: linear-gradient(135deg, #16a34a, #22c55e);
    color: white;
    padding: 1rem 1.5rem;
    border-radius: 0.5rem;
    box-shadow: 0 4px 12px rgba(22, 163, 74, 0.3);
    z-index: 1000;
    animation: slideIn 0.3s ease-out;
    font-weight: 500;
  `;
  notification.textContent = message;
  document.body.appendChild(notification);

  setTimeout(() => {
    notification.style.animation = 'slideOut 0.3s ease-out';
    setTimeout(() => notification.remove(), 300);
  }, 2500);
}

// Tab Button Animation on Click
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('btn')) {
    const ripple = document.createElement('span');
    const rect = e.target.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');

    e.target.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  }
});
