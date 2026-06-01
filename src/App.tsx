import { useState, useEffect } from 'react';
import { 
  Menu, X, Calendar, MapPin, Clock, BookOpen, 
  Gamepad2, Users, FileText, Mail, 
  Phone, ArrowUpRight, ChevronRight, Search, ArrowLeft 
} from 'lucide-react';

// --- IMPORT LOGO ---
import mainLogo from './assets/logo/MAIN LOGO SAWALALEMBUR.png';
import secondaryLogo from './assets/logo/SAWALA LEMBUR SECONDARY LOGO.png';
import mainLogoWhite from './assets/logo/MAIN LOGO SAWALALEMBUR.png';

// --- IMPORT FOTO FOTO GALERI ---
import img1 from './assets/galeri/1.jpeg';
import img2 from './assets/galeri/2.jpeg';
import img3 from './assets/galeri/3.jpeg';
import img4 from './assets/galeri/4.jpeg';
import img5 from './assets/galeri/5.jpeg';
import img6 from './assets/galeri/6.jpg';
import img7 from './assets/galeri/7.jpg';
import img8 from './assets/galeri/8.jpg';
import img9 from './assets/galeri/9.jpg';
import img10 from './assets/galeri/10.jpg';

// --- IMPORT FOTO PEMBICARA ---
import abah from './assets/pembicara/abah.png';
import sukanta from './assets/pembicara/sukanta.jpeg';

const GOOGLE_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSdVC8c85AkOGqqfP2FJnlen1fjkDgBlFtMJrRW57jbh1Ez6BA/viewform";

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [selectedImg, setSelectedImg] = useState<string | null>(null);
  const [viewingArticle, setViewingArticle] = useState<boolean>(false);

  const galeriImages = [
    { src: img1, title: "Foto Bersama Kepala Sekolah, Pembina PMR, dan Pembina Pramuka" },
    { src: img2, title: "Foto sedang Wawancara dengan Siswi SMAN 1 Bayah" },
    { src: img3, title: "Foto Bersama Siswi SMAN 1 Bayah" },
    { src: img4, title: "Foto Bersama Pak Nahrudin dan Pak Rian" },
    { src: img5, title: "Foto Bersama Pak Rian" },
    { src: img6, title: "Foto Bersama Anak Osis SMAN 1 Bayah" },
    { src: img7, title: "Foto Bersama Pak UU" },
    { src: img8, title: "Foto Bersama Siswi SMAN 1 Bayah" },
    { src: img9, title: "Foto Bersama Ketua Osis SMAN 1 Bayah" },
    { src: img10, title: "Foto Bersama Siswa SMAN 1 Bayah" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (selectedImg) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    if (viewingArticle) {
      window.scrollTo(0, 0);
    }
  }, [selectedImg, viewingArticle]);

  const scrollToSection = (id: string): void => {
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (viewingArticle) {
    return (
      <div className="min-h-screen bg-sawala-bg text-sawala-text font-sans antialiased">
        <header className="bg-white border-b border-gray-100 fixed top-0 left-0 right-0 z-50 py-4 shadow-sm">
          <div className="max-w-4xl mx-auto px-6 flex justify-between items-center">
            <button 
              onClick={() => setViewingArticle(false)}
              className="flex items-center gap-2 text-sm font-bold text-sawala-dark hover:text-sawala-primary transition-colors group cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
              Kembali ke Beranda
            </button>
            <img src={secondaryLogo} alt="Sawala Lembur" className="h-8 w-auto object-contain" />
          </div>
        </header>

        <main className="max-w-3xl mx-auto px-6 pt-28 pb-24">
          <div className="space-y-6">
            <div className="flex items-center gap-2 text-xs font-bold text-sawala-light uppercase tracking-widest">
              <span>Press Release</span>
              <span>•</span>
              <span>1 Juni 2026</span>
            </div>
            
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-sawala-dark tracking-tight leading-tight">
              Mahasiswa UMN Gelar Pameran Edukasi Mitigasi Bencana di SMAN 1 Bayah
            </h1>

            <div className="rounded-2xl overflow-hidden shadow-md my-8 border border-gray-100 bg-gray-50 aspect-[16/10]">
              <img src={img1} alt="Audiensi" className="w-full h-full object-cover" />
              <p className="text-[11px] text-sawala-muted italic p-3 text-center bg-gray-50 border-t border-gray-100">
                Foto Bersama Kepala Sekolah, Pembina PMR, dan Pembina Pramuka
              </p>
            </div>

            <div className="prose text-sawala-text text-sm sm:text-base space-y-5 font-normal leading-relaxed text-justify">
              <p>
                <span className="font-bold text-sawala-dark">Tangerang, 1 Juni 2026</span> – Sebanyak 70 siswa SMA Negeri 1 Bayah bersiap mengikuti kegiatan pameran edukasi mitigasi bencana bertajuk "Sawala Lembur" pada Rabu, 10 Juni 2026 mendatang. Kegiatan ini merupakan inisiatif mahasiswa Universitas Multimedia Nusantara (UMN) yang tengah melaksanakan Humanity Project di Kecamatan Bayah, Kabupaten Lebak, Banten.
              </p>
              <p>
                Selain menghadirkan pameran edukatif, acara ini akan dikemas dengan konsep interaktif guna meningkatkan kesiapsiagaan generasi muda terhadap potensi bencana di kawasan pesisir selatan Banten.
              </p>
              <p>
                Penyelenggara kegiatan, Gina Fajriatien Nisa, mengatakan bahwa Sawala Lembur dirancang sebagai ruang belajar kreatif untuk memperkuat literasi kebencanaan sejak dini. 
                <span className="italic"> "Dalam pameran edukasi ini, kami juga mengadakan talkshow yang bertujuan meningkatkan pengetahuan serta kesiapsiagaan, khususnya para siswa dalam menghadapi bencana di wilayah pesisir Banten Selatan,"</span> ujar Gina dalam keterangannya, Senin (1/6/2026).
              </p>
              <p>
                Terdapat tiga agenda utama yang akan dihadirkan dalam pameran tersebut, yaitu peluncuran Buku Katalog Rambu Evakuasi Berbasis Kearifan Lokal, edukasi siaga bencana melalui media board game, serta talkshow interaktif mengenai kebencanaan.
              </p>
              <p>
                Menurut Gina, inisiatif ini mendapat dukungan penuh dari pihak sekolah serta sejumlah pegiat mitigasi bencana setempat, termasuk Abah Lala, pendiri Gugus Mitigasi Lebak Selatan (GMLS). GMLS sendiri merupakan organisasi sosial kemasyarakatan yang aktif membangun kemandirian warga dalam menghadapi ancaman gempa bumi dan tsunami di wilayah pesisir Banten Kidul.
              </p>
              <p>
                Dukungan dari pihak sekolah mengemuka dalam audiensi antara tim mahasiswa UMN dengan Kepala SMAN 1 Bayah, Asep Darma Mulya, yang didampingi Pembina Pramuka, Nahrudin, serta Pembina Palang Merah Remaja (PMR), Nanang.
              </p>
              <p>
                Kepala SMAN 1 Bayah, Asep Darma Mulya, menyambut positif agenda ini. Menurutnya, edukasi kebencanaan merupakan kebutuhan mendesak bagi pelajar yang tinggal di wilayah rawan. 
                <span className="italic"> "Kegiatan ini sangat baik. Belum pernah ada sebelumnya pameran yang mengangkat tema mitigasi bencana di sekolah kami. Karena itu, kami tentu mendukung penuh pelaksanaannya,"</span> ungkap Asep.
              </p>
              <p>
                Secara terpisah, Gina menilai pendekatan melalui pameran dan simulasi game jauh lebih efektif dan menarik bagi siswa ketimbang metode ceramah satu arah. Sebagai wilayah yang berhadapan langsung dengan Samudra Hindia, pesisir selatan Kabupaten Lebak memang memiliki kerentanan tinggi terhadap gempa bumi dan tsunami. Kondisi geografis inilah yang mendasari pentingnya membangun budaya siaga sejak usia sekolah.
              </p>
              <p>
                Apresiasi serupa datang dari para pembina Pramuka dan PMR SMAN 1 Bayah. Mereka menilai nilai-nilai kesiapsiagaan dan kepedulian sosial dalam gerakan "Sawala Lembur" sejalan dengan penguatan karakter siswa di organisasi mereka.
              </p>
              <p>
                Melalui media edukasi yang interaktif, para peserta nantinya diajak mengenali risiko di lingkungan sekitar serta langkah-langkah pengurangan risiko bencana yang dapat diterapkan sehari-hari.
              </p>
              <p>
                Untuk memperluas jangkauan informasi, kegiatan Sawala Lembur ini juga didukung oleh Dewan Pimpinan Daerah Komite Wartawan Reformasi Indonesia (DPD KWRI) Provinsi Banten dan radio Panorama FM. Melalui kolaborasi ini, diharapkan pameran "Sawala Lembur" mampu melahirkan generasi muda yang lebih mawas diri, tanggap darurat, dan aktif membangun budaya siaga bencana di lingkungan keluarga maupun masyarakat luas.
              </p>
            </div>

            <div className="pt-10 border-t border-gray-100 flex justify-center">
              <button 
                onClick={() => setViewingArticle(false)}
                className="bg-sawala-dark text-white px-8 py-3 rounded-xl font-bold text-sm hover:bg-sawala-primary transition-colors cursor-pointer flex items-center gap-2 shadow-sm"
              >
                <ArrowLeft className="w-4 h-4" /> Kembali ke Halaman Utama
              </button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-sawala-bg text-sawala-text font-sans antialiased selection:bg-sawala-light/30 selection:text-sawala-dark">
      
      {/* --- LIGHTBOX MODAL --- */}
      {selectedImg && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10 animate-fadeIn" onClick={() => setSelectedImg(null)}>
          <div className="absolute inset-0 bg-sawala-dark/70 backdrop-blur-xl transition-all duration-300" />
          <button className="absolute top-6 right-6 text-white bg-white/10 p-2.5 rounded-full hover:bg-white/20 transition-all z-10 shadow-lg" onClick={() => setSelectedImg(null)}>
            <X className="w-8 h-8" />
          </button>
          <div className="relative max-w-5xl w-full max-h-full flex items-center justify-center overflow-hidden">
            <img src={selectedImg} alt="Pratinjau" className="max-w-full max-h-[85vh] object-contain rounded-2xl shadow-2xl border border-white/10 animate-scaleIn" onClick={(e) => e.stopPropagation()} />
          </div>
        </div>
      )}

      {/* --- NAVBAR --- */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-sawala-bg/95 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center cursor-pointer" onClick={() => scrollToSection('hero')}>
            <img src={secondaryLogo} alt="Sawala Lembur" className="h-10 sm:h-12 w-auto object-contain" />
          </div>
          <div className="hidden md:flex items-center space-x-8 font-semibold">
            <button onClick={() => scrollToSection('about')} className="text-sawala-dark/80 hover:text-sawala-primary transition-colors text-sm">Tentang</button>
            <button onClick={() => scrollToSection('details')} className="text-sawala-dark/80 hover:text-sawala-primary transition-colors text-sm">Jadwal</button>
            <button onClick={() => scrollToSection('programs')} className="text-sawala-dark/80 hover:text-sawala-primary transition-colors text-sm">Program</button>
            <button onClick={() => scrollToSection('press')} className="text-sawala-dark/80 hover:text-sawala-primary transition-colors text-sm">Rilis Pers</button>
            <button onClick={() => scrollToSection('gallery')} className="text-sawala-dark/80 hover:text-sawala-primary transition-colors text-sm">Galeri</button>
            <button onClick={() => scrollToSection('contact')} className="text-sawala-dark/80 hover:text-sawala-primary transition-colors text-sm">Kontak</button>
            <a href={GOOGLE_FORM_URL} target="_blank" rel="noopener noreferrer" className="bg-sawala-dark text-white px-5 py-2.5 rounded-full text-xs font-bold hover:bg-sawala-primary hover:shadow-lg transition-all flex items-center gap-1 group">
              Daftar Sekarang <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>
          <button className="md:hidden text-sawala-dark p-1" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <section id="hero" className="pt-32 pb-20 md:pt-40 md:pb-28 bg-gradient-to-b from-sawala-light/10 via-sawala-bg to-sawala-bg relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#1b4322 2px, transparent 2px)', backgroundSize: '24px 24px' }}></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-sawala-primary/10 border border-sawala-primary/20 text-sawala-dark px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-sawala-light animate-pulse"></span> Kenali Alam & Siagakan Diri
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-sawala-dark tracking-tight leading-[1.15]">
              Sawala <span className="text-sawala-primary underline decoration-sawala-light decoration-wavy decoration-2">Lembur</span>
            </h1>
            <p className="text-lg text-sawala-muted max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              Membangun ruang kolaborasi inklusif untuk peningkatan literasi mitigasi kebencanaan melalui rajutan kearifan lokal demi keselamatan masa depan masyarakat pesisir.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
              <a href={GOOGLE_FORM_URL} target="_blank" rel="noopener noreferrer" className="bg-sawala-dark text-white px-8 py-4 rounded-xl font-bold shadow-lg shadow-sawala-dark/10 hover:bg-sawala-primary hover:shadow-xl hover:shadow-sawala-primary/20 transition-all text-center flex items-center justify-center gap-2 group text-base">
                Daftar Sekarang <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
              <button onClick={() => scrollToSection('about')} className="bg-white text-sawala-dark border-2 border-gray-200/80 px-8 py-4 rounded-xl font-bold hover:bg-gray-50 hover:border-sawala-primary/30 transition-all text-center text-base">Pelajari Kegiatan</button>
            </div>
          </div>
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-72 sm:w-80 md:w-96 aspect-square bg-white rounded-3xl shadow-xl shadow-sawala-dark/5 p-6 flex items-center justify-center border border-gray-100/60 group hover:scale-[1.02] transition-transform duration-300">
              <img src={mainLogo} alt="Sawala Lembur" className="w-full h-full object-contain" />
            </div>
          </div>
        </div>
      </section>

      {/* --- ABOUT --- */}
      <section id="about" className="py-24 bg-white border-y border-gray-100">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-8">
          <div className="w-12 h-1 bg-sawala-light mx-auto rounded-full"></div>
          <h2 className="text-3xl md:text-4xl font-bold text-sawala-dark tracking-tight">Filosofi & Esensi Gerakan</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left pt-4">
            <div className="bg-sawala-bg p-6 rounded-2xl border border-gray-100">
              <span className="text-xs font-bold uppercase tracking-wider text-sawala-light block mb-2">Etimologi Sunda</span>
              <h3 className="text-xl font-bold text-sawala-dark mb-3">Sawala & Lembur</h3>
              <p className="text-sawala-muted leading-relaxed text-sm">
                <strong className="text-sawala-dark">“Sawala”</strong> berarti diskusi atau pertukaran gagasan, sedangkan <strong className="text-sawala-dark">“Lembur”</strong> merepresentasikan masyarakat lokal. Nama ini mencerminkan tujuan kegiatan sebagai ruang berbagi pengetahuan mengenai kesiapsiagaan bencana.
              </p>
            </div>
            <div className="bg-sawala-bg p-6 rounded-2xl border border-gray-100">
              <span className="text-xs font-bold uppercase tracking-wider text-sawala-light block mb-2">Visi Aksi</span>
              <h3 className="text-xl font-bold text-sawala-dark mb-3">Misi Sosial Edukatif</h3>
              <p className="text-sawala-muted leading-relaxed text-sm">
                “Sawala Lembur” adalah kegiatan edukatif yang bertujuan meningkatkan literasi mitigasi bencana melalui pendekatan kearifan lokal dan pembelajaran interaktif bagi masyarakat dan pelajar.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- DETAILS --- */}
      <section id="details" className="py-24 bg-sawala-bg">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <h2 className="text-3xl md:text-4xl font-bold text-sawala-dark tracking-tight">Pelaksanaan Kegiatan</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center space-y-4">
              <MapPin className="w-6 h-6 text-sawala-primary" />
              <div>
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Lokasi Utama</h3>
                <p className="text-lg font-bold text-sawala-dark">SMA Negeri 1 Bayah</p>
              </div>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center space-y-4">
              <Calendar className="w-6 h-6 text-sawala-primary" />
              <div>
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Hari & Tanggal</h3>
                <p className="text-lg font-bold text-sawala-dark">Rabu, 10 Juni 2026</p>
              </div>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center space-y-4">
              <Clock className="w-6 h-6 text-sawala-primary" />
              <div>
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Waktu / Durasi</h3>
                <p className="text-lg font-bold text-sawala-dark">08.00 – 12.00 WIB</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- PROGRAMS --- */}
      <section id="programs" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-sawala-dark tracking-tight">Open Booth Exhibition</h2>
          </div>
          <div className="flex flex-wrap justify-center gap-4 md:gap-6 max-w-6xl mx-auto">
            <div className="bg-sawala-bg p-6 rounded-2xl border border-gray-100 space-y-3 w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]">
              <BookOpen className="w-5 h-5 text-sawala-primary" />
              <h3 className="text-lg font-bold text-sawala-dark">Katalog Rambu Evakuasi</h3>
              <p className="text-xs text-sawala-muted leading-relaxed">Pameran buku katalog rambu evakuasi berbasis kearifan lokal.</p>
            </div>
            <div className="bg-sawala-bg p-6 rounded-2xl border border-gray-100 space-y-3 w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]">
              <FileText className="w-5 h-5 text-sawala-primary" />
              <h3 className="text-lg font-bold text-sawala-dark">Papan Infografis Mitigasi</h3>
              <p className="text-xs text-sawala-muted leading-relaxed">Papan infografis kebencanaan berbasis kearifan lokal.</p>
            </div>
            <div className="bg-sawala-bg p-6 rounded-2xl border border-gray-100 space-y-3 w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]">
              <Gamepad2 className="w-5 h-5 text-sawala-primary" />
              <h3 className="text-lg font-bold text-sawala-dark">Boardgame Edukasi</h3>
              <p className="text-xs text-sawala-muted leading-relaxed">Simulasi kebencanaan interaktif lewat permainan papan mekanik.</p>
            </div>
            <div className="bg-sawala-bg p-6 rounded-2xl border border-gray-100 space-y-3 w-full sm:w-[calc(50%-12px)] lg:w-[calc(50%-12px)] xl:w-[calc(33.333%-16px)]">
              <Users className="w-5 h-5 text-sawala-primary" />
              <h3 className="text-lg font-bold text-sawala-dark">Buku Saku Peer-to-Peer</h3>
              <p className="text-xs text-sawala-muted leading-relaxed">Panduan bagi OSIS menjadi agen komunikasi mitigasi bencana di sekolah.</p>
            </div>
            <div className="bg-sawala-bg p-6 rounded-2xl border border-gray-100 space-y-3 w-full sm:w-[calc(50%-12px)] lg:w-[calc(50%-12px)] xl:w-[calc(33.333%-16px)]">
              <Users className="w-5 h-5 text-sawala-primary" />
              <h3 className="text-lg font-bold text-sawala-dark">Modul Wali Murid</h3>
              <p className="text-xs text-sawala-muted leading-relaxed">Panduan komunikasi krisis dan kesiapsiagaan bencana bagi orang tua.</p>
            </div>
          </div>

          {/* --- TALKSHOW SECTION --- */}
          <div className="mt-24">
            <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
              <span className="text-xs font-bold text-sawala-light uppercase tracking-widest block">Main Event</span>
              <h3 className="text-3xl font-bold text-sawala-dark tracking-tight">Sesi Pembicara Talkshow</h3>
            </div>
            <div className="flex flex-wrap justify-center gap-6 max-w-3xl mx-auto px-4">
              <div className="relative w-[calc(50%-12px)] sm:w-64 aspect-[4/5] rounded-2xl overflow-hidden shadow-md border border-gray-100 group bg-sawala-dark/5 flex flex-col justify-end">
                <div className="absolute inset-0 select-none bg-gradient-to-tr from-sawala-dark to-sawala-primary">
                  <img src={abah} alt="Anis Faisal Reza" className="w-full h-full object-cover" />
                </div>
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/85 via-black/45 to-transparent pointer-events-none z-10" />
                <div className="relative z-20 p-4 md:p-5 text-center text-white">
                  <h4 className="font-bold text-xs sm:text-sm md:text-base tracking-wide text-white">Anis Faisal Reza</h4>
                  <p className="text-[10px] sm:text-xs text-white/70 font-medium tracking-wide mt-0.5">Founder GMLS</p>
                </div>
              </div>

              <div className="relative w-[calc(50%-12px)] sm:w-64 aspect-[4/5] rounded-2xl overflow-hidden shadow-md border border-gray-100 group bg-sawala-dark/5 flex flex-col justify-end">
                <div className="absolute inset-0 select-none bg-gradient-to-tr from-sawala-dark to-sawala-primary">
                  <img src={sukanta} alt="Pak H. Sukanta, S.Pd., M.Pd" className="w-full h-full object-cover" />
                </div>
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/85 via-black/45 to-transparent pointer-events-none z-10" />
                <div className="relative z-20 p-4 md:p-5 text-center text-white">
                  <h4 className="font-bold text-xs sm:text-sm md:text-base tracking-wide text-white leading-snug">Pak H. Sukanta, S.Pd., M.Pd</h4>
                  <p className="text-[10px] sm:text-xs text-white/70 font-medium tracking-wide mt-0.5">Kepala BPBD Kabupaten Lebak</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- PRESS RELEASE SECTION (FIXED CENTERED FOR PC) --- */}
      <section id="press" className="py-24 bg-sawala-bg">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <h2 className="text-3xl md:text-4xl font-bold text-sawala-dark tracking-tight">Rilis Pers Resmi</h2>
            <p className="text-sawala-muted text-sm">Ikuti linimasa rilis dokumentasi informasi berkala proyek Sawala Lembur.</p>
          </div>

          {/* Mengubah ke flex & justify-center agar pada layar lebar (PC) kartu tunggal otomatis rata tengah */}
          <div className="flex justify-center max-w-4xl mx-auto w-full">
            <article className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col justify-between group hover:shadow-md transition-shadow max-w-xl w-full">
              <div className="p-6 md:p-8 space-y-4">
                <div className="flex justify-between items-center text-xs">
                  <span className="bg-sawala-light/20 text-sawala-dark font-semibold px-2.5 py-1 rounded-md">Berita</span>
                  <span className="text-sawala-muted font-medium">Awal Juni 2026</span>
                </div>
                <h3 className="text-xl font-bold text-sawala-dark group-hover:text-sawala-primary transition-colors line-clamp-2">
                  Mahasiswa UMN Gelar Pameran Edukasi Mitigasi Bencana di SMAN 1 Bayah
                </h3>
                <p className="text-xs text-sawala-muted leading-relaxed line-clamp-3">
                  Sebanyak 70 siswa SMA Negeri 1 Bayah bersiap mengikuti kegiatan pameran edukasi mitigasi bencana bertajuk "Sawala Lembur" pada Rabu, 10 Juni 2026 mendatang...
                </p>
              </div>
              <div className="px-6 pb-6 md:px-8 md:pb-8 pt-2">
                <button 
                  onClick={() => setViewingArticle(true)}
                  className="text-sm font-bold text-sawala-primary flex items-center gap-1 hover:text-sawala-dark transition-colors group/btn cursor-pointer"
                >
                  Baca Selengkapnya <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* --- GALLERY --- */}
      <section id="gallery" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-sawala-dark tracking-tight">Galeri Kegiatan</h2>
          </div>
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-8 md:gap-x-6 md:gap-y-10 max-w-5xl mx-auto">
            {galeriImages.map((image, index) => (
              <div key={index} className="w-[calc(50%-8px)] sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] flex flex-col space-y-2.5">
                <div className="group relative aspect-square bg-gray-50 rounded-2xl md:rounded-3xl overflow-hidden cursor-pointer shadow-sm border border-gray-100" onClick={() => setSelectedImg(image.src)}>
                  <img src={image.src} alt="Galeri" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102" />
                  <div className="absolute inset-0 bg-sawala-dark/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Search className="w-5 h-5 text-white" />
                  </div>
                </div>
                <p className="text-left text-sawala-text font-medium text-xs sm:text-sm leading-snug px-1 line-clamp-2">
                  {image.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- REGISTRATION CTA --- */}
      <section className="py-20 bg-gradient-to-br from-sawala-dark to-sawala-primary text-white relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-6 relative z-10">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">Register Now</h2>
          <p className="text-base md:text-lg text-white/80 max-w-2xl mx-auto font-light leading-relaxed">
            Daftarkan diri Anda sekarang untuk mengikuti diskusi interaktif dan mendapatkan akses eksklusif ke seluruh media edukasi mitigasi kami.
          </p>
          <div className="pt-4">
            <a href={GOOGLE_FORM_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 bg-sawala-light text-sawala-dark px-10 py-5 rounded-2xl font-black text-lg shadow-xl shadow-black/10 hover:bg-white hover:scale-[1.03] transition-all group">
              Daftar Sekarang <ArrowUpRight className="w-6 h-6 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>
        </div>
      </section>

      {/* --- CONTACT --- */}
      <section id="contact" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 space-y-4">
              <h2 className="text-3xl font-bold text-sawala-dark tracking-tight">Kontak Resmi Event</h2>
              <p className="text-sawala-muted text-sm">Hubungi saluran resmi kami untuk pertanyaan delegasi atau kolaborasi aksi kebencanaan di lapangan.</p>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-5">
              <a href="https://instagram.com/sawala.lembur" target="_blank" rel="noopener noreferrer" className="p-6 bg-sawala-bg rounded-2xl border border-gray-100 flex flex-col justify-between group hover:border-sawala-primary transition-all">
                <svg className="w-7 h-7 text-sawala-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                <div className="mt-8"><h4 className="font-bold text-sawala-dark text-sm">Instagram</h4><p className="text-xs text-sawala-muted">@sawala.lembur</p></div>
              </a>
              <a href="https://wa.me/6282310726660" target="_blank" rel="noopener noreferrer" className="p-6 bg-sawala-bg rounded-2xl border border-gray-100 flex flex-col justify-between group hover:border-sawala-primary transition-all">
                <Phone className="w-6 h-6 text-sawala-primary" />
                <div className="mt-8"><h4 className="font-bold text-sawala-dark text-sm">WhatsApp</h4><p className="text-xs text-sawala-muted">082310726660</p></div>
              </a>
              <a href="mailto:sawalalembur@gmail.com" className="p-6 bg-sawala-bg rounded-2xl border border-gray-100 flex flex-col justify-between group hover:border-sawala-primary transition-all">
                <Mail className="w-6 h-6 text-sawala-primary" />
                <div className="mt-8"><h4 className="font-bold text-sawala-dark text-sm">Email</h4><p className="text-xs text-sawala-muted break-all">sawalalembur@gmail.com</p></div>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-sawala-dark text-white/90 pt-16 pb-8 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-6 space-y-4">
              <img src={mainLogoWhite} alt="Sawala Lembur" className="h-14 w-auto object-contain mb-2" />
              <p className="text-xs text-white/60 max-w-sm">Masyarakat berdaya, tangguh bencana. Ruang diskusi kesiapsiagaan melalui kearifan lokal.</p>
            </div>
            <div className="md:col-span-6 flex flex-col md:items-end justify-between space-y-4 md:space-y-0">
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold text-white/70">
                <button onClick={() => scrollToSection('about')} className="hover:text-sawala-light">Tentang</button>
                <button onClick={() => scrollToSection('details')} className="hover:text-sawala-light">Jadwal</button>
                <button onClick={() => scrollToSection('programs')} className="hover:text-sawala-light">Program</button>
                <button onClick={() => scrollToSection('press')} className="hover:text-sawala-light">Rilis Pers</button>
                <button onClick={() => scrollToSection('contact')} className="hover:text-sawala-light">Kontak</button>
              </div>
              <span className="text-[11px] font-bold text-sawala-light tracking-widest uppercase">Kenali Alam & Siagakan Diri</span>
            </div>
          </div>
          <div className="pt-8 border-t border-white/5 text-center flex flex-col sm:flex-row justify-between items-center text-[11px] text-white/40">
            <span>&copy; 2026 Sawala Lembur. All Rights Reserved.</span>
            <span>Humanity Project — Lebak Selatan</span>
          </div>
        </div>
      </footer>

    </div>
  );
}