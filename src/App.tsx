import { useState, useEffect } from 'react';
import { 
  Menu, X, Calendar, MapPin, Clock, BookOpen, 
  Gamepad2, Users, FileText, Mail, 
  Phone, ArrowUpRight, ChevronRight, Search, ArrowLeft, ChevronDown 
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
import img11 from './assets/galeri/11.jpeg';
import img12 from './assets/galeri/12.jpeg';
import img13 from './assets/galeri/13.jpeg';
import img14 from './assets/galeri/14.jpeg';
import img15 from './assets/galeri/15.jpeg';
import img16 from './assets/galeri/16.jpeg';
import img17 from './assets/galeri/17.jpeg';
import img18 from './assets/galeri/18.jpeg';

// --- IMPORT FOTO PEMBICARA ---
import sukanta from './assets/pembicara/sukanta.jpeg';

const GOOGLE_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSdVC8c85AkOGqqfP2FJnlen1fjkDgBlFtMJrRW57jbh1Ez6BA/viewform";

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [selectedImg, setSelectedImg] = useState<string | null>(null);
  const [activeArticle, setActiveArticle] = useState<'pra' | 'hari-h' | null>(null);
  const [showAllPhotos, setShowAllPhotos] = useState<boolean>(false);
  const [scrollPosition, setScrollPosition] = useState<number>(0);

  const galeriImages = [
    { src: img11, title: "Foto Dokumentasi Hari H Sawala Lembur" },
    { src: img12, title: "Foto Dokumentasi Hari H Sawala Lembur" },
    { src: img13, title: "Foto Bersama Peserta" },
    { src: img14, title: "Foto Bersama Kepala BPBD" },
    { src: img15, title: "Foto Bersama Tim Radio Panorama FM Kabupaten Lebak" },
    { src: img16, title: "Foto Sedang Jaga Pameran" },
    { src: img17, title: "Foto Bersama Peserta" },
    { src: img18, title: "Foto Bersama Guru SMA Negeri 1 Bayah" },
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

  const displayedPhotos = showAllPhotos ? galeriImages : galeriImages.slice(0, 4);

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
  }, [selectedImg]);

  const handleOpenArticle = (type: 'pra' | 'hari-h') => {
    setScrollPosition(window.scrollY);
    setActiveArticle(type);
    window.scrollTo(0, 0);
  };

  const handleCloseArticle = () => {
    setActiveArticle(null);
    setTimeout(() => {
      window.scrollTo({
        top: scrollPosition,
        behavior: 'auto'
      });
    }, 10);
  };

  const scrollToSection = (id: string): void => {
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // --- SUB-HALAMAN: PRESS RELEASE (ARTIKEL) ---
  if (activeArticle) {
    return (
      <div className="min-h-screen bg-sawala-bg text-sawala-text font-sans antialiased">
        <header className="bg-white border-b border-gray-100 fixed top-0 left-0 right-0 z-50 py-4 shadow-sm">
          <div className="max-w-4xl mx-auto px-6 flex justify-between items-center">
            <button 
              onClick={handleCloseArticle}
              className="flex items-center gap-2 text-sm font-bold text-sawala-dark hover:text-sawala-primary transition-colors group cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
              Kembali ke Beranda
            </button>
            <img src={secondaryLogo} alt="Sawala Lembur" className="h-8 w-auto object-contain" />
          </div>
        </header>

        <main className="max-w-3xl mx-auto px-6 pt-24 pb-24">
          {activeArticle === 'hari-h' ? (
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-xs font-bold text-sawala-light uppercase tracking-widest">
                <span>Rilis Pers Pasca-Event</span>
                <span>•</span>
                <span>10 Juni 2026</span>
              </div>
              
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-sawala-dark tracking-tight leading-tight">
                Sawala Lembur Perkuat Literasi Kebencanaan Pelajar di Bayah
              </h1>

              <div className="rounded-2xl overflow-hidden shadow-md my-8 border border-gray-100 bg-gray-50 aspect-[16/10]">
                <img src={img11} alt="Dokumentasi Hari H Sawala Lembur" className="w-full h-full object-cover" />
                <p className="text-[11px] text-sawala-muted italic p-3 text-center bg-gray-50 border-t border-gray-100">
                  Foto Dokumentasi Hari H Sawala Lembur
                </p>
              </div>

              <div className="prose text-sawala-text text-sm sm:text-base space-y-5 font-normal leading-relaxed text-justify">
                <p>
                  BAYAH – Program edukasi mitigasi bencana Sawala Lembur sukses diselenggarakan di SMAN 1 Bayah, Kabupaten Lebak, Banten, pada Rabu (10/6/2026). Kegiatan yang merupakan kolaborasi antara Gugus Mitigasi Lebak Selatan (GMLS) dan Universitas Multimedia Nusantara (UMN) ini bertujuan meningkatkan literasi kebencanaan sekaligus memperkenalkan nilai-nilai kearifan lokal kepada generasi muda.
                </p>
                <p>
                  Sebanyak 60 pelajar mengikuti rangkaian kegiatan yang dirancang untuk meningkatkan pemahaman mengenai risiko bencana serta membangun kesiapsiagaan sejak usia sekolah. Melalui pendekatan edukatif dan interaktif, Sawala Lembur menghadirkan pengalaman belajar yang menggabungkan pengetahuan kebencanaan dengan budaya lokal masyarakat pesisir selatan.
                </p>
                <p>
                  Manajer Proyek Sawala Lembur, Gina Fajriatien Nisa, mengatakan bahwa sekolah merupakan ruang strategis untuk menanamkan kesadaran mitigasi bencana kepada generasi muda.
                </p>
                <p>
                  “Mitigasi bencana tidak cukup dibangun ketika keadaan darurat terjadi. Kesadaran harus ditanamkan sejak dini melalui pendidikan yang dekat dengan kehidupan masyarakat dan pelajar,” ujarnya.
                </p>
                <p>
                  Menurutnya, pelajar memiliki potensi besar sebagai agen perubahan yang dapat menyebarluaskan pengetahuan mengenai mitigasi bencana kepada keluarga maupun lingkungan sekitarnya.
                </p>
                <p>
                  Salah satu agenda utama dalam kegiatan ini adalah gelar wicara (talkshow) bertajuk “Bahasa Laut sebagai Kearifan Lokal dalam Mitigasi Bencana.” Melalui sesi tersebut, peserta diajak memahami bagaimana masyarakat pesisir membaca tanda-tanda alam sebagai bentuk pengetahuan lokal yang telah diwariskan secara turun-temurun dan dapat menjadi bagian dari sistem peringatan dini.
                </p>
                <p>
                  Kepala Pelaksana Badan Penanggulangan Bencana Daerah (BPBD) Kabupaten Lebak, Sukanta, menjelaskan bahwa penggabungan ilmu pengetahuan modern dengan pengalaman masyarakat lokal menjadi langkah penting dalam membangun kesiapsiagaan yang lebih efektif.
                </p>
                <p>
                  Selain sesi diskusi, Sawala Lembur juga menjadi momentum peluncuran Buku Katalog Rambu Evakuasi Berbasis Kearifan Lokal. Buku tersebut dikembangkan sebagai media edukasi yang memudahkan masyarakat memahami jalur evakuasi dan prosedur keselamatan melalui pendekatan visual yang komunikatif.
                </p>
                <p>
                  Peserta turut mengikuti berbagai aktivitas interaktif, seperti permainan papan (board game) mitigasi bencana dan pameran media edukasi yang memperkenalkan konsep kesiapsiagaan secara menarik dan aplikatif.
                </p>
                <p>
                  Kepala SMAN 1 Bayah, Asep Darmamulya, mengapresiasi penyelenggaraan kegiatan tersebut karena memberikan pengalaman belajar yang relevan bagi para pelajar di wilayah yang memiliki potensi ancaman bencana.
                </p>
                <p>
                  «“Pengetahuan mitigasi bencana merupakan kebutuhan penting bagi masyarakat yang tinggal di wilayah dengan potensi ancaman bencana. Kami berharap kegiatan seperti ini dapat terus berkembang dan menjangkau lebih banyak pelajar,” katanya.»
                </p>
                <p>
                  Melalui Sawala Lembur, GMLS dan UMN berharap sinergi antara komunitas, institusi pendidikan, dan pemerintah semakin kuat dalam membangun masyarakat yang tangguh terhadap bencana. Program ini diharapkan menjadi langkah berkelanjutan dalam menumbuhkan budaya kesiapsiagaan di kalangan generasi muda dan masyarakat Lebak Selatan.
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-xs font-bold text-sawala-light uppercase tracking-widest">
                <span>Rilis Pers Pra-Event</span>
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
                  Untuk memperluas jangkauan informasi, kegiatan Sawala Lembur ini juga didukung oleh Dewan Pimpinan Daerah Komite Wartawan Reformasi Indonesia (DPD KWRI) Provinsi Banten dan radio Panorama FM. Melalui kolaborasi ini, diharapkan pameran "Sawala Lembur" mampu melahirkan generasi muda yang lebih mawas diri, tanggap darurat, and aktif membangun budaya siaga bencana di lingkungan keluarga maupun masyarakat luas.
                </p>
              </div>
            </div>
          )}

          <div className="pt-10 border-t border-gray-100 flex justify-center">
            <button 
              onClick={handleCloseArticle}
              className="bg-sawala-dark text-white px-8 py-3 rounded-xl font-bold text-sm hover:bg-sawala-primary transition-colors cursor-pointer flex items-center gap-2 shadow-sm"
            >
              <ArrowLeft className="w-4 h-4" /> Kembali ke Halaman Utama
            </button>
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
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || isMenuOpen ? 'bg-white shadow-md py-3' : 'bg-white/90 backdrop-blur-md md:bg-transparent py-4 md:py-5'
      }`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center cursor-pointer z-50" onClick={() => scrollToSection('hero')}>
            <img src={secondaryLogo} alt="Sawala Lembur" className="h-8 sm:h-10 w-auto object-contain" />
          </div>

          <div className="hidden md:flex items-center space-x-7 font-semibold">
            <button onClick={() => scrollToSection('about')} className="text-sawala-dark/80 hover:text-sawala-primary transition-colors text-sm cursor-pointer">Tentang</button>
            <button onClick={() => scrollToSection('details')} className="text-sawala-dark/80 hover:text-sawala-primary transition-colors text-sm cursor-pointer">Jadwal</button>
            <button onClick={() => scrollToSection('programs')} className="text-sawala-dark/80 hover:text-sawala-primary transition-colors text-sm cursor-pointer">Program</button>
            <button onClick={() => scrollToSection('press')} className="text-sawala-dark/80 hover:text-sawala-primary transition-colors text-sm cursor-pointer">Rilis Pers</button>
            <button onClick={() => scrollToSection('gallery')} className="text-sawala-dark/80 hover:text-sawala-primary transition-colors text-sm cursor-pointer">Galeri</button>
            <button onClick={() => scrollToSection('contact')} className="text-sawala-dark/80 hover:text-sawala-primary transition-colors text-sm cursor-pointer">Kontak</button>
            <a href={GOOGLE_FORM_URL} target="_blank" rel="noopener noreferrer" className="bg-sawala-dark text-white px-5 py-2.5 rounded-full text-xs font-bold hover:bg-sawala-primary hover:shadow-lg transition-all flex items-center gap-1 group">
              Daftar Sekarang <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>

          <button className="md:hidden text-sawala-dark p-1.5 z-50 hover:bg-gray-100 rounded-lg transition-colors" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-gray-100 shadow-xl px-6 py-6 flex flex-col space-y-4 font-semibold animate-fadeIn">
            <button onClick={() => scrollToSection('about')} className="text-left py-2 text-sawala-dark/90 border-b border-gray-50 text-sm cursor-pointer">Tentang</button>
            <button onClick={() => scrollToSection('details')} className="text-left py-2 text-sawala-dark/90 border-b border-gray-50 text-sm cursor-pointer">Jadwal</button>
            <button onClick={() => scrollToSection('programs')} className="text-left py-2 text-sawala-dark/90 border-b border-gray-50 text-sm cursor-pointer">Program</button>
            <button onClick={() => scrollToSection('press')} className="text-left py-2 text-sawala-dark/90 border-b border-gray-50 text-sm cursor-pointer">Rilis Pers</button>
            <button onClick={() => scrollToSection('gallery')} className="text-left py-2 text-sawala-dark/90 border-b border-gray-50 text-sm cursor-pointer">Galeri</button>
            <button onClick={() => scrollToSection('contact')} className="text-left py-2 text-sawala-dark/90 border-b border-gray-50 text-sm cursor-pointer">Kontak</button>
            <a href={GOOGLE_FORM_URL} target="_blank" rel="noopener noreferrer" className="bg-sawala-dark text-white py-3 rounded-xl text-center text-sm font-bold flex items-center justify-center gap-1">
              Daftar Sekarang <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        )}
      </nav>

      {/* --- HERO SECTION --- */}
      <section id="hero" className="pt-28 pb-16 md:pt-40 md:pb-28 bg-gradient-to-b from-sawala-light/10 via-sawala-bg to-sawala-bg relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#1b4322 2px, transparent 2px)', backgroundSize: '20px 20px' }}></div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10 grid grid-cols-12 gap-4 md:gap-12 items-center">
          <div className="col-span-7 md:col-span-7 space-y-4 md:space-y-6 text-left">
            <div className="inline-flex items-center gap-1.5 bg-sawala-primary/10 border border-sawala-primary/20 text-sawala-dark px-2.5 py-1 rounded-full text-[9px] md:text-xs font-bold uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-sawala-light animate-pulse"></span> Kenali Alam & Siagakan Diri
            </div>
            <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-sawala-dark tracking-tight leading-tight">
              Sawala <span className="text-sawala-primary underline decoration-sawala-light decoration-wavy decoration-2">Lembur</span>
            </h1>
            
            <div className="pb-1 md:pb-2">
              <p className="text-[11px] sm:text-base md:text-lg text-sawala-muted max-w-xl font-normal leading-relaxed text-justify sm:text-left">
                Membangun ruang kolaborasi inklusif untuk peningkatan literasi mitigasi kebencanaan melalui rajutan kearifan lokal demi keselamatan masa depan masyarakat pesisir.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 w-full sm:w-auto">
              <a href={GOOGLE_FORM_URL} target="_blank" rel="noopener noreferrer" className="bg-sawala-dark text-white px-4 py-2.5 md:px-8 md:py-4 rounded-lg md:rounded-xl font-bold shadow-md hover:bg-sawala-primary transition-all text-center flex items-center justify-center gap-1.5 text-xs md:text-base whitespace-nowrap w-full sm:w-auto">
                Daftar Sekarang <ArrowUpRight className="w-3.5 h-3.5 md:w-5 md:h-5" />
              </a>
              <button 
                onClick={() => scrollToSection('about')} 
                className="bg-white text-sawala-dark border border-gray-200 px-4 py-2.5 md:px-8 md:py-4 rounded-lg md:rounded-xl font-bold hover:bg-gray-50 hover:border-sawala-primary/30 transition-all text-center text-xs md:text-base w-full sm:w-auto cursor-pointer"
              >
                Pelajari Kegiatan
              </button>
            </div>
          </div>
          
          <div className="col-span-5 md:col-span-5 flex justify-center items-center">
            <div className="relative w-full aspect-square max-w-[140px] sm:max-w-[240px] md:max-w-[320px] lg:max-w-[380px] bg-white rounded-2xl md:rounded-3xl shadow-md md:shadow-xl p-2.5 md:p-6 flex items-center justify-center border border-gray-100/60 transition-transform duration-300 hover:scale-[1.02]">
              <img src={mainLogo} alt="Sawala Lembur" className="w-full h-full object-contain" />
            </div>
          </div>
        </div>
      </section>

      {/* --- ABOUT --- */}
      <section id="about" className="py-20 md:py-24 bg-white border-y border-gray-100">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-6 md:space-y-8">
          <div className="w-12 h-1 bg-sawala-light mx-auto rounded-full"></div>
          <h2 className="text-2xl md:text-4xl font-bold text-sawala-dark tracking-tight">Filosofi & Esensi Gerakan</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 text-left pt-2">
            <div className="bg-sawala-bg p-5 md:p-6 rounded-2xl border border-gray-100">
              <span className="text-[10px] font-bold uppercase tracking-wider text-sawala-light block mb-1">Etimologi Sunda</span>
              <h3 className="text-lg font-bold text-sawala-dark mb-2">Sawala & Lembur</h3>
              <p className="text-sawala-muted leading-relaxed text-xs md:text-sm">
                <strong className="text-sawala-dark">“Sawala”</strong> berarti diskusi atau pertukaran gagasan, sedangkan <strong className="text-sawala-dark">“Lembur”</strong> merepresentasikan masyarakat lokal. Nama ini mencerminkan tujuan kegiatan sebagai ruang berbagi pengetahuan mengenai kesiapsiagaan bencana.
              </p>
            </div>
            <div className="bg-sawala-bg p-5 md:p-6 rounded-2xl border border-gray-100">
              <span className="text-[10px] font-bold uppercase tracking-wider text-sawala-light block mb-1">Visi Aksi</span>
              <h3 className="text-lg font-bold text-sawala-dark mb-2">Misi Sosial Edukatif</h3>
              <p className="text-sawala-muted leading-relaxed text-xs md:text-sm">
                “Sawala Lembur” adalah kegiatan edukatif yang bertujuan meningkatkan literasi mitigasi bencana melalui pendekatan kearifan lokal dan pembelajaran interaktif bagi masyarakat dan pelajar.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- DETAILS --- */}
      <section id="details" className="py-20 md:py-24 bg-sawala-bg">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl md:text-4xl font-bold text-sawala-dark tracking-tight">Pelaksanaan Kegiatan</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center space-y-3">
              <MapPin className="w-5 h-5 md:w-6 md:h-6 text-sawala-primary" />
              <div>
                <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-0.5">Lokasi Utama</h3>
                <p className="text-base md:text-lg font-bold text-sawala-dark">SMA Negeri 1 Bayah</p>
              </div>
            </div>
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center space-y-3">
              <Calendar className="w-5 h-5 md:w-6 md:h-6 text-sawala-primary" />
              <div>
                <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-0.5">Hari & Tanggal</h3>
                <p className="text-base md:text-lg font-bold text-sawala-dark">Rabu, 10 Juni 2026</p>
              </div>
            </div>
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center space-y-3">
              <Clock className="w-5 h-5 md:w-6 md:h-6 text-sawala-primary" />
              <div>
                <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-0.5">Waktu / Durasi</h3>
                <p className="text-base md:text-lg font-bold text-sawala-dark">08.00 – 12.00 WIB</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- PROGRAMS --- */}
      <section id="programs" className="py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl md:text-4xl font-bold text-sawala-dark tracking-tight">Open Booth Exhibition</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl mx-auto">
            <div className="bg-sawala-bg p-5 md:p-6 rounded-2xl border border-gray-100 space-y-2">
              <BookOpen className="w-5 h-5 text-sawala-primary" />
              <h3 className="text-base md:text-lg font-bold text-sawala-dark">Katalog Rambu Evakuasi</h3>
              <p className="text-xs text-sawala-muted leading-relaxed">Pameran buku katalog rambu evakuasi berbasis kearifan lokal.</p>
            </div>
            <div className="bg-sawala-bg p-5 md:p-6 rounded-2xl border border-gray-100 space-y-2">
              <FileText className="w-5 h-5 text-sawala-primary" />
              <h3 className="text-base md:text-lg font-bold text-sawala-dark">Papan Infografis Mitigasi</h3>
              <p className="text-xs text-sawala-muted leading-relaxed">Papan infografis kebencanaan berbasis kearifan lokal.</p>
            </div>
            <div className="bg-sawala-bg p-5 md:p-6 rounded-2xl border border-gray-100 space-y-2">
              <Gamepad2 className="w-5 h-5 text-sawala-primary" />
              <h3 className="text-base md:text-lg font-bold text-sawala-dark">Boardgame Edukasi</h3>
              <p className="text-xs text-sawala-muted leading-relaxed">Simulasi kebencanaan interaktif lewat permainan papan mekanik.</p>
            </div>
            <div className="bg-sawala-bg p-5 md:p-6 rounded-2xl border border-gray-100 space-y-2">
              <Users className="w-5 h-5 text-sawala-primary" />
              <h3 className="text-base md:text-lg font-bold text-sawala-dark">Buku Saku Peer-to-Peer</h3>
              <p className="text-xs text-sawala-muted leading-relaxed">Panduan bagi OSIS menjadi agen komunikasi mitigasi bencana di sekolah.</p>
            </div>
            <div className="bg-sawala-bg p-5 md:p-6 rounded-2xl border border-gray-100 space-y-2">
              <Users className="w-5 h-5 text-sawala-primary" />
              <h3 className="text-base md:text-lg font-bold text-sawala-dark">Modul Wali Murid</h3>
              <p className="text-xs text-sawala-muted leading-relaxed">Panduan komunikasi krisis dan kesiapsiagaan bencana bagi orang tua.</p>
            </div>
            <div className="bg-sawala-bg p-5 md:p-6 rounded-2xl border border-gray-100 space-y-2">
              <Users className="w-5 h-5 text-sawala-primary" />
              <h3 className="text-base md:text-lg font-bold text-sawala-dark">Modul Guru</h3>
              <p className="text-xs text-sawala-muted leading-relaxed">Panduan kesiapsiagaan bencana bagi guru di lingkungan sekolah.</p>
            </div>
          </div>

          {/* --- TALKSHOW SECTION --- */}
          <div className="mt-20 md:mt-24">
            <div className="text-center max-w-2xl mx-auto mb-10 space-y-1">
              <span className="text-[10px] font-bold text-sawala-light uppercase tracking-widest block">Main Event</span>
              <h3 className="text-2xl md:text-3xl font-bold text-sawala-dark tracking-tight">Sesi Pembicara Talkshow</h3>
            </div>
            
            <div className="flex justify-center w-full px-4">
              <div className="w-[calc(50%-12px)] sm:w-64 flex flex-col space-y-3 items-center"> 
                <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden shadow-md border border-gray-100 bg-sawala-dark/5">
                  <img src={sukanta} alt="Pak H. Sukanta, S.Pd., M.Pd" className="w-full h-full object-cover transition-transform duration-300 hover:scale-102" />
                </div>
                <div className="text-center">
                  <h4 className="font-bold text-sm sm:text-base tracking-wide text-sawala-dark leading-snug">Pak H. Sukanta, S.Pd., M.Pd</h4>
                  <p className="text-[11px] sm:text-xs text-sawala-muted font-medium tracking-wide mt-0.5">
                    Kepala BPBD Kabupaten Lebak
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- PRESS RELEASE SECTION --- */}
      <section id="press" className="py-20 md:py-24 bg-sawala-bg">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <h2 className="text-2xl md:text-4xl font-bold text-sawala-dark tracking-tight">Rilis Pers Resmi</h2>
            <p className="text-sawala-muted text-xs md:text-sm">Ikuti linimasa rilis dokumentasi informasi berkala proyek Sawala Lembur.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto w-full">
            {/* Artikel 2: Pasca Event (Hari H) */}
            <article className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col justify-between group hover:shadow-md transition-shadow w-full">
              <div className="p-5 md:p-8 space-y-3">
                <div className="flex justify-between items-center text-[10px] md:text-xs">
                  <span className="bg-sawala-light/20 text-sawala-dark font-semibold px-2 py-0.5 rounded-md">Berita</span>
                  <span className="text-sawala-muted font-medium">10 Juni 2026</span>
                </div>
                <h3 className="text-lg md:text-xl font-bold text-sawala-dark group-hover:text-sawala-primary transition-colors line-clamp-2">
                  Sawala Lembur Perkuat Literasi Kebencanaan Pelajar di Bayah
                </h3>
                <p className="text-xs text-sawala-muted leading-relaxed line-clamp-3">
                  Program edukasi mitigasi bencana Sawala Lembur sukses diselenggarakan di SMAN 1 Bayah, Kabupaten Lebak, Banten, pada Rabu (10/6/2026). Kegiatan kolaborasi GMLS dan UMN...
                </p>
              </div>
              <div className="px-5 pb-5 md:px-8 md:pb-8 pt-1">
                <button 
                  onClick={() => handleOpenArticle('hari-h')}
                  className="text-xs md:text-sm font-bold text-sawala-primary flex items-center gap-1 hover:text-sawala-dark transition-colors group/btn cursor-pointer"
                >
                  Baca Selengkapnya <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </article>

            {/* Artikel 1: Pra Event */}
            <article className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col justify-between group hover:shadow-md transition-shadow w-full">
              <div className="p-5 md:p-8 space-y-3">
                <div className="flex justify-between items-center text-[10px] md:text-xs">
                  <span className="bg-sawala-light/20 text-sawala-dark font-semibold px-2 py-0.5 rounded-md">Berita</span>
                  <span className="text-sawala-muted font-medium">1 Juni 2026</span>
                </div>
                <h3 className="text-lg md:text-xl font-bold text-sawala-dark group-hover:text-sawala-primary transition-colors line-clamp-2">
                  Mahasiswa UMN Gelar Pameran Edukasi Mitigasi Bencana di SMAN 1 Bayah
                </h3>
                <p className="text-xs text-sawala-muted leading-relaxed line-clamp-3">
                  Sebanyak 70 siswa SMA Negeri 1 Bayah bersiap mengikuti kegiatan pameran edukasi mitigasi bencana bertajuk "Sawala Lembur" pada Rabu, 10 Juni 2026 mendatang...
                </p>
              </div>
              <div className="px-5 pb-5 md:px-8 md:pb-8 pt-1">
                <button 
                  onClick={() => handleOpenArticle('pra')}
                  className="text-xs md:text-sm font-bold text-sawala-primary flex items-center gap-1 hover:text-sawala-dark transition-colors group/btn cursor-pointer"
                >
                  Baca Selengkapnya <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* --- GALLERY --- */}
      <section id="gallery" className="py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl md:text-4xl font-bold text-sawala-dark tracking-tight">Galeri Kegiatan</h2>
          </div>
          
          <div className="flex flex-wrap justify-center gap-x-3 gap-y-6 md:gap-x-6 md:gap-y-10 max-w-5xl mx-auto">
            {displayedPhotos.map((image, index) => (
              <div key={index} className="w-[calc(50%-6px)] sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)] flex flex-col space-y-2 animate-fadeIn">
                <div className="group relative aspect-square bg-gray-50 rounded-xl md:rounded-3xl overflow-hidden cursor-pointer shadow-sm border border-gray-100" onClick={() => setSelectedImg(image.src)}>
                  <img src={image.src} alt="Galeri Sawala Lembur" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102" />
                  <div className="absolute inset-0 bg-sawala-dark/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Search className="w-4 h-4 text-white" />
                  </div>
                </div>
                <p className={`text-left text-sawala-text font-medium text-[11px] sm:text-xs leading-snug px-0.5 ${
                  image.src === img11 ? 'line-clamp-none' : 'line-clamp-2'
                }`}>
                  {image.title}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex justify-center">
            <button
              onClick={() => setShowAllPhotos(!showAllPhotos)}
              className="inline-flex items-center gap-2 border-2 border-sawala-dark text-sawala-dark font-bold px-6 py-3 rounded-xl text-xs md:text-sm hover:bg-sawala-dark hover:text-white transition-all cursor-pointer group"
            >
              {showAllPhotos ? 'Sembunyikan Foto' : 'Lihat Selengkapnya'}
              <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${showAllPhotos ? 'rotate-180' : 'group-hover:translate-y-0.5'}`} />
            </button>
          </div>
        </div>
      </section>

      {/* --- REGISTRATION CTA --- */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-sawala-dark to-sawala-primary text-white relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-5 relative z-10">
          <h2 className="text-2xl md:text-5xl font-extrabold tracking-tight">Kenali Alam & Siagakan Diri</h2>
          <p className="text-xs md:text-lg text-white/80 max-w-2xl mx-auto font-light leading-relaxed">
            Terima kasih banyak atas partisipasi aktif seluruh pelajar, guru SMA Negeri 1 Bayah, Gugus Mitigasi Lebak Selatan (GMLS), dan BPBD Kabupaten Lebak dalam mewujudkan budaya kesiapsiagaan kebencanaan yang berkelanjutan.
          </p>
        </div>
      </section>

      {/* --- CONTACT --- */}
      <section id="contact" className="py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 space-y-3">
              <h2 className="text-2xl font-bold text-sawala-dark tracking-tight">Kontak Resmi Event</h2>
              <p className="text-sawala-muted text-xs md:text-sm">Hubungi saluran resmi kami untuk pertanyaan delegasi atau kolaborasi aksi kebencanaan di lapangan.</p>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
              
              <a href="https://instagram.com/sawala.lembur" target="_blank" rel="noopener noreferrer" className="p-5 bg-sawala-bg rounded-xl border border-gray-100 flex flex-col justify-between group hover:border-sawala-primary transition-all duration-300">
                <div className="flex justify-between items-start w-full">
                  <svg className="w-6 h-6 text-sawala-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                  <ArrowUpRight className="w-4 h-4 text-sawala-muted/60 group-hover:text-sawala-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
                </div>
                <div className="mt-6"><h4 className="font-bold text-sawala-dark text-xs sm:text-sm">Instagram</h4><p className="text-[11px] text-sawala-muted">@sawala.lembur</p></div>
              </a>

              <a href="https://wa.me/6282310726660" target="_blank" rel="noopener noreferrer" className="p-5 bg-sawala-bg rounded-xl border border-gray-100 flex flex-col justify-between group hover:border-sawala-primary transition-all duration-300">
                <div className="flex justify-between items-start w-full">
                  <Phone className="w-5 h-5 text-sawala-primary" />
                  <ArrowUpRight className="w-4 h-4 text-sawala-muted/60 group-hover:text-sawala-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
                </div>
                <div className="mt-6"><h4 className="font-bold text-sawala-dark text-xs sm:text-sm">WhatsApp</h4><p className="text-[11px] text-sawala-muted">082310726660</p></div>
              </a>

              <a href="mailto:sawalalembur@gmail.com" className="p-5 bg-sawala-bg rounded-xl border border-gray-100 flex flex-col justify-between group hover:border-sawala-primary transition-all duration-300">
                <div className="flex justify-between items-start w-full">
                  <Mail className="w-5 h-5 text-sawala-primary" />
                  <ArrowUpRight className="w-4 h-4 text-sawala-muted/60 group-hover:text-sawala-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
                </div>
                <div className="mt-6"><h4 className="font-bold text-sawala-dark text-xs sm:text-sm">Email</h4><p className="text-[11px] text-sawala-muted break-all">sawalalembur@gmail.com</p></div>
              </a>

            </div>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-sawala-dark text-white/90 pt-12 pb-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-6 space-y-3">
              <img src={mainLogoWhite} alt="Sawala Lembur" className="h-14 w-auto object-contain mb-1" />
              <p className="text-[11px] text-white/60 max-w-sm">Masyarakat berdaya, tangguh bencana. Ruang diskusi kesiapsiagaan melalui kearifan lokal.</p>
            </div>
            <div className="md:col-span-6 flex flex-col md:items-end justify-between space-y-4 md:space-y-0">
              <div className="flex flex-wrap gap-x-6 gap-y-1.5 text-xs font-semibold text-white/70">
                <button onClick={() => scrollToSection('about')} className="hover:text-sawala-light cursor-pointer">Tentang</button>
                <button onClick={() => scrollToSection('details')} className="hover:text-sawala-light cursor-pointer">Jadwal</button>
                <button onClick={() => scrollToSection('programs')} className="hover:text-sawala-light cursor-pointer">Program</button>
                <button onClick={() => scrollToSection('press')} className="hover:text-sawala-light cursor-pointer">Rilis Pers</button>
                <button onClick={() => scrollToSection('gallery')} className="hover:text-sawala-light cursor-pointer">Galeri</button>
                <button onClick={() => scrollToSection('contact')} className="hover:text-sawala-light cursor-pointer">Kontak</button>
              </div>
              <span className="text-[10px] font-bold text-sawala-light tracking-widest uppercase">Kenali Alam & Siagakan Diri</span>
            </div>
          </div>
          <div className="pt-6 border-t border-white/5 text-center flex flex-col sm:flex-row justify-between items-center text-[10px] text-white/40 space-y-1.5 sm:space-y-0">
            <span>&copy; 2026 Sawala Lembur. All Rights Reserved.</span>
            <span>Humanity Project — Lebak Selatan</span>
          </div>
        </div>
      </footer>

    </div>
  );
}