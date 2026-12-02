export type NewsCategory =
  | "Semua"
  | "Kabar Alumni"
  | "Lowongan Kerja"
  | "Info Beasiswa"
  | "Lainnya";

export interface StatItem {
  value: string;
  label: string;
  detail: string;
}

export interface TimelineItem {
  year: string;
  title: string;
  summary: string;
  details: string;
  location: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  cohort: string;
  campus: string;
  avatar: string;
  excerpt: string;
  fullQuote: string;
}

export interface NewsItem {
  id: string;
  category: Exclude<NewsCategory, "Semua">;
  date: string;
  title: string;
  excerpt: string;
  body: string;
  views: number;
  image: string;
}

export const SITE_LINKS = {
  evoting: "https://evoting.ikasmauctaf.or.id",
  adminEmail: "admin@ikasmauctaf.or.id",
  noreplyEmail: "noreply@mail.ikasmauctaf.or.id",
  domain: "ikasmauctaf.or.id",
};

export interface SocialLinkItem {
  id: "instagram" | "facebook" | "github";
  label: string;
  handle: string;
  href: string;
}

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: "instagram",
    label: "Instagram",
    handle: "@alumnictaf.id",
    href: "https://www.instagram.com/alumnictaf.id/",
  },
  {
    id: "facebook",
    label: "Facebook",
    handle: "alumnictfoundation",
    href: "https://www.facebook.com/alumnictfoundation",
  },
  {
    id: "github",
    label: "GitHub",
    handle: "IKA SMAUCTAF",
    href: "https://github.com/Ikatan-Alumni-SMAU-CT-ARSA-Foundation",
  },
];

export const STATS_ITEMS: StatItem[] = [
  {
    value: "2",
    label: "Sekolah Unggulan",
    detail: "Deli Serdang & Sukoharjo",
  },
  {
    value: "14",
    label: "Angkatan Alumni",
    detail: "Tumbuh lintas generasi",
  },
  {
    value: "1000+",
    label: "Lulusan Aktif",
    detail: "Kampus ternama & profesional",
  },
  {
    value: "1000+",
    label: "Lulusan Unggulan",
    detail: "Prestasi & beasiswa nasional",
  },
];

export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    year: "2004",
    title: "Tragedi Tsunami Aceh & Lahirnya Kepedulian",
    summary:
      "Bencana tsunami melanda Nanggroe Aceh Darussalam dan menggerakkan inisiatif kemanusiaan bagi anak-anak penyintas.",
    details:
      "Pasca bencana tsunami 26 Desember 2004 di Aceh, kepedulian untuk memutus mata rantai kemiskinan melalui pendidikan berkualitas menjadi pijakan awal berdirinya berbagai program sosial dan pendidikan CT ARSA Foundation.",
    location: "Nanggroe Aceh Darussalam",
  },
  {
    year: "2005",
    title: "Pendirian Rumah Anak Madani",
    summary:
      "Didirikan Rumah Anak Madani di Deli Serdang sebagai rumah asuh dan pembinaan bagi anak-anak terdampak.",
    details:
      "Rumah Anak Madani di Deli Serdang, Sumatera Utara, menjadi cikal bakal pendidikan berasrama penuh beasiswa yang menanamkan karakter, kemandirian, dan semangat berprestasi.",
    location: "Deli Serdang, Sumatera Utara",
  },
  {
    year: "2010",
    title: "Lahirnya SMA Unggulan CT ARSA Foundation",
    summary:
      "Program pembinaan dikembangkan secara resmi menjadi SMA Unggulan CT ARSA Foundation Deli Serdang.",
    details:
      "Dengan kurikulum unggulan, sistem asrama, serta beasiswa penuh bagi siswa berprestasi dari keluarga prasejahtera, SMA Unggulan CT ARSA Foundation mulai mencetak lulusan yang diterima di berbagai perguruan tinggi terbaik.",
    location: "Deli Serdang, Sumatera Utara",
  },
  {
    year: "2015",
    title: "Pengembangan Jejaring & Perluasan Program Pendidikan",
    summary:
      "Perluasan program pendidikan CT ARSA Foundation beserta penguatan jejaring alumni lintas angkatan.",
    details:
      "Seiring bertambahnya jumlah lulusan yang tersebar di berbagai universitas dan bidang profesi di Indonesia maupun mancanegara, kebutuhan akan perluasan sekolah baru dan wadah komunikasi alumni semakin menguat.",
    location: "Nasional",
  },
  {
    year: "2018",
    title: "Berdirinya SMA Unggulan CT ARSA Foundation Sukoharjo",
    summary:
      "Didirikan kampus kedua SMA Unggulan CT ARSA Foundation di Kabupaten Sukoharjo, Jawa Tengah.",
    details:
      "Kehadiran kampus Sukoharjo memperluas akses pendidikan unggulan penuh beasiswa di Pulau Jawa dan melahirkan gelombang baru alumni yang bersatu dalam naungan Ikatan Alumni SMAU CT ARSA Foundation (IKA SMAUCTAF).",
    location: "Sukoharjo, Jawa Tengah",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "tri-ardian",
    name: "Tri Ardian Rinalda",
    cohort: "Alumni SMAU CT ARSA Foundation",
    campus: "Deli Serdang",
    avatar: "/images/alumni-1.png",
    excerpt:
      "Assalamualaikum warahmatullahi wabarakatuh. Halo teman-teman semuanya, perkenalkan nama saya Tri Ardian Rinalda dan biasa dipanggil Ardi. Pendidikan di SMAU CT ARSA membentuk cara pandang serta solidaritas kami sebagai keluarga besar.",
    fullQuote:
      "Assalamualaikum warahmatullahi wabarakatuh. Halo teman-teman semuanya, perkenalkan nama saya Tri Ardian Rinalda dan biasa dipanggil Ardi. Menjadi bagian dari keluarga besar SMA Unggulan CT ARSA Foundation bukan hanya soal belajar di kelas, tetapi tentang tumbuh bersama, saling menopang, dan membawa nilai pengabdian ke mana pun kami melangkah.",
  },
  {
    id: "hilwa-iffatur",
    name: "Hilwa Iffatur Ramadhani",
    cohort: "Angkatan Pertama",
    campus: "Sukoharjo",
    avatar: "/images/alumni-2.png",
    excerpt:
      "Assalamualaikum warahmatullahi wabarakatuh. Saya Hilwa Iffatur Ramadhani, alumni angkatan pertama SMA Unggulan CT ARSA Foundation Sukoharjo. Wadah IKA membuat ikatan kami tetap hangat meski tersebar di berbagai kota.",
    fullQuote:
      "Assalamualaikum warahmatullahi wabarakatuh. Halo teman-teman semua, saya Hilwa Iffatur Ramadhani, alumni angkatan pertama SMA Unggulan CT ARSA Foundation Sukoharjo. Melalui Ikatan Alumni ini, kami tetap bisa saling berbagi informasi akademik, karir, dan menjaga kenangan perjuangan selama di asrama.",
  },
  {
    id: "davin-jenny",
    name: "Davin Jenny Nur Anantha",
    cohort: "Angkatan Kedua",
    campus: "Sukoharjo",
    avatar: "/images/alumni-3.png",
    excerpt:
      "Halo, perkenalkan saya Davin Jenny Nur Anantha, alumni angkatan ke-2 SMA Unggulan CT ARSA Foundation Sukoharjo. Jejaring alumni sangat membantu proses adaptasi di bangku kuliah hingga persiapan karir.",
    fullQuote:
      "Halo, perkenalkan saya Davin Jenny Nur Anantha, alumni angkatan ke-2 SMA Unggulan CT ARSA Foundation Sukoharjo. Kehadiran kakak tingkat dan teman-teman dalam jejaring IKA SMAUCTAF memberi banyak bimbingan nyata saat memasuki dunia perkuliahan serta membuka ruang kolaborasi positif.",
  },
  {
    id: "muhammad-iqbal",
    name: "Muhammad Iqbal Saputra",
    cohort: "Angkatan Pertama",
    campus: "Sukoharjo",
    avatar: "/images/alumni-4.png",
    excerpt:
      "Halo, perkenalkan nama saya Muhammad Iqbal Saputra dari SMA Unggulan CT ARSA Foundation Sukoharjo angkatan pertama. Semangat disiplin dan kebersamaan di sekolah menjadi bekal utama di perkuliahan.",
    fullQuote:
      "Halo, perkenalkan nama saya Muhammad Iqbal Saputra. Saya lulusan angkatan pertama SMA Unggulan CT ARSA Foundation Sukoharjo. Berbagai pembinaan karakter dan jejaring alumni yang solid menjadi modal penting bagi kami untuk terus berkembang dan memberi manfaat kembali bagi adik-adik angkatan.",
  },
  {
    id: "firda-dian",
    name: "Firda Dian Yudha Az Zahra",
    cohort: "Alumni SMAU CT ARSA Foundation",
    campus: "Sukoharjo",
    avatar: "/images/alumni-5.png",
    excerpt:
      "Assalamualaikum warahmatullahi wabarakatuh. Saya Firda Dian Azzahra, alumnus SMA Unggulan CT ARSA Foundation Sukoharjo. IKA SMAUCTAF adalah rumah pulang untuk berkolaborasi dan saling menguatkan.",
    fullQuote:
      "Assalamualaikum warahmatullahi wabarakatuh. Perkenalkan saya Firda Dian Yudha Az Zahra, salah satu alumnus SMA Unggulan CT ARSA Foundation Sukoharjo. Semoga portal resmi dan partisipasi kita di setiap agenda organisasi semakin memperkuat kontribusi alumni untuk almamater dan masyarakat.",
  },
  {
    id: "adnan-hasyim",
    name: "Adnan Hasyim Wibowo",
    cohort: "Angkatan Pertama",
    campus: "Sukoharjo",
    avatar: "/images/alumni-6.png",
    excerpt:
      "Halo semuanya, saya Adnan Hasyim, salah satu alumni angkatan pertama SMA Unggulan CT ARSA Foundation Sukoharjo. Transformasi digital organisasi membuat setiap alumni bisa terlibat aktif dari mana saja.",
    fullQuote:
      "Halo semuanya, saya Adnan Hasyim Wibowo, salah satu alumni angkatan pertama SMA Unggulan CT ARSA Foundation Sukoharjo. Hadirnya ekosistem digital seperti portal informasi dan e-voting resmi memastikan suara seluruh alumni dapat tersalurkan secara transparan meski sedang menempuh studi di berbagai daerah.",
  },
];

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: "peluang-karir-ct-corp",
    category: "Lowongan Kerja",
    date: "1 November 2023",
    title:
      "Buka Peluang untuk Lulusan SMA CT ARSA Berkarir di Ekosistem Perusahaan CT Corp",
    excerpt:
      "Kesempatan berkarir dan pengembangan talenta bagi lulusan SMA Unggulan CT ARSA Foundation di berbagai unit bisnis CT Corp.",
    body: "Melalui sinergi antara yayasan, sekolah, dan jejaring alumni, terbuka jalur informasi lowongan kerja serta program magang bagi para lulusan SMA Unggulan CT ARSA Foundation yang telah menyelesaikan studi perguruan tinggi maupun siap terjun ke dunia profesional.",
    views: 12,
    image: "/images/news-1.jpeg",
  },
  {
    id: "lulus-100-persen-wisuda",
    category: "Lainnya",
    date: "1 November 2023",
    title:
      "Lulus 100 Persen, SMA Unggulan CT ARSA Sukoharjo Gelar Wisuda Angkatan",
    excerpt:
      "Seluruh siswa kelas XII dinyatakan lulus 100 persen dengan mayoritas diterima di perguruan tinggi negeri dan unggulan.",
    body: "SMA Unggulan CT ARSA Foundation Sukoharjo kembali menorehkan capaian kelulusan 100 persen. Para wisudawan resmi bergabung ke dalam keluarga besar Ikatan Alumni SMAU CT ARSA Foundation untuk melanjutkan estafet prestasi di perguruan tinggi.",
    views: 2,
    image: "/images/news-2.jpeg",
  },
  {
    id: "cerita-kesuksesan-alumni",
    category: "Info Beasiswa",
    date: "8 November 2023",
    title: "Cerita Menuju Kesuksesan dan Perolehan Beasiswa Para Alumni SMA CT ARSA",
    excerpt:
      "Kilas perjalanan alumni dari lingkungan asrama hingga meraih beasiswa studi lanjut di kampus-kampus ternama.",
    body: "Berbagai kisah perjuangan alumni dalam menembus seleksi PTN favorit serta program beasiswa nasional dan internasional dirangkum sebagai inspirasi sekaligus panduan praktis bagi adik kelas dan sesama alumni.",
    views: 30,
    image: "/images/news-3.jpeg",
  },
  {
    id: "in-house-training-pbd",
    category: "Kabar Alumni",
    date: "1 November 2023",
    title: "In-House Training Perencanaan Berbasis Data untuk Penguatan Mutu",
    excerpt:
      "Kegiatan peningkatan kapasitas perencanaan berbasis data untuk mendukung tata kelola pendidikan yang terukur.",
    body: "Pelatihan perencanaan berbasis data ini menjadi bagian dari upaya berkelanjutan dalam menjaga standar mutu akademik dan manajemen sekolah, sekaligus membuka ruang kolaborasi antara pendidik dan alumni praktisi data.",
    views: 41,
    image: "/images/news-4.jpg",
  },
  {
    id: "trkb-peluang-karir",
    category: "Kabar Alumni",
    date: "1 November 2023",
    title: "Mengenal Program Studi dengan Peluang Karir Cemerlang di Masa Depan",
    excerpt:
      "Berbagi wawasan seputar pilihan jurusan kuliah, prospek industri, dan pengalaman studi langsung dari para alumni.",
    body: "Forum berbagi jurusan oleh para alumni membantu siswa tingkat akhir memahami prospek karir lintas bidang—mulai dari teknologi rekayasa, kedokteran, ekonomi, hingga kebijakan publik—berdasarkan pengalaman riil di kampus dan industri.",
    views: 49,
    image: "/images/news-5.png",
  },
  {
    id: "kisah-inspiratif-alumni",
    category: "Kabar Alumni",
    date: "1 November 2023",
    title: "Kisah Inspiratif Alumni SMA Unggulan CT ARSA Foundation di Kancah Nasional",
    excerpt:
      "Dedikasi dan capaian para alumni yang aktif mengabdi di bidang riset, kepemimpinan mahasiswa, serta sosial kemasyarakatan.",
    body: "Berangkat dari semangat memutus mata rantai kemiskinan melalui pendidikan, para alumni SMA Unggulan CT ARSA Foundation terus melahirkan inisiatif berdampak di lingkungan kampus, dunia kerja, dan komunitas daerah asal.",
    views: 60,
    image: "/images/news-6.jpeg",
  },
];

export const EVOTING_STEPS = [
  {
    step: "01",
    title: "Pendataan & Verifikasi Anggota",
    description:
      "Data alumni yang terdaftar melalui formulir pendataan resmi IKA SMAUCTAF diverifikasi oleh panitia pemilihan lintas angkatan.",
  },
  {
    step: "02",
    title: "Aktivasi Akun via Email Resmi",
    description:
      "Alumni terverifikasi menerima pemberitahuan akun secara transaksional dari alamat resmi noreply@mail.ikasmauctaf.or.id.",
  },
  {
    step: "03",
    title: "Pemungutan Suara Terenkripsi",
    description:
      "Login ke evoting.ikasmauctaf.or.id, tinjau visi-misi kandidat, dan gunakan hak suara secara aman, rahasia, dan terverifikasi.",
  },
];

export const PRIVACY_FAQS = [
  {
    id: "sumber-data",
    question: "Dari mana data alamat email alumni diperoleh?",
    answer:
      "Seluruh alamat email penerima diperoleh secara sukarela (opt-in) melalui formulir pendataan resmi anggota dan verifikasi pemilih Ikatan Alumni SMAU CT ARSA Foundation. Organisasi tidak pernah membeli, menyewa, atau mengambil daftar email dari pihak ketiga.",
  },
  {
    id: "tujuan-email",
    question: "Untuk apa alamat email noreply@mail.ikasmauctaf.or.id digunakan?",
    answer:
      "Alamat noreply@mail.ikasmauctaf.or.id digunakan khusus untuk email transaksional organisasi, meliputi pemberitahuan pembuatan/aktivasi akun e-voting, tautan pengaturan ulang kata sandi, serta konfirmasi agenda resmi organisasi—bukan untuk iklan atau promosi komersial.",
  },
  {
    id: "balasan-dan-bantuan",
    question: "Bagaimana jika alumni mengalami kendala atau ingin memperbarui/menghapus email?",
    answer:
      "Setiap email notifikasi menyertakan header Reply-To yang mengarah langsung ke kotak masuk pengurus aktif di admin@ikasmauctaf.or.id. Anggota dapat menghubungi alamat tersebut kapan saja untuk bantuan akses e-voting, pembaruan data, atau permintaan berhenti menerima notifikasi email.",
  },
  {
    id: "keamanan-evoting",
    question: "Apakah pilihan suara di Portal E-Voting terjamin kerahasiaannya?",
    answer:
      "Ya. Sistem E-Voting IKA SMAUCTAF (evoting.ikasmauctaf.or.id) memisahkan identitas akun pemilih dari pilihan surat suara dengan perlindungan kriptografis serta validasi satu alumni satu suara.",
  },
];
