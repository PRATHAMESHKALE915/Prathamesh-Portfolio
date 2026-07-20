import { AnimatedSection } from './AnimatedSection';
import { motion, AnimatePresence } from 'motion/react';
import React, { useState, useEffect, useRef } from 'react';
import ReactDOM from 'react-dom';
import { X, ChevronLeft, ChevronRight, ExternalLink, ShieldCheck, FileText } from 'lucide-react';

const certs = [
  { 
    id: "01", 
    title: "MS-CIT", 
    issuer: "Maharashtra State Board of Technical Education",
    reflection: "My first real introduction to the digital world. It sparked a curiosity that eventually led me to explore design and development.",
    skills: ["Office Productivity", "IT Systems & Infrastructure", "Collaborative Workflows"],
    file: "/MSCIT_Certificate.pdf", 
    image: "/MSCIT_Certificate.png",
    status: "Completed",
    verificationId: "MSBTE-A013232967",
    date: "July 2025"
  },
  { 
    id: "02", 
    title: "Advanced Excel & Tally Prime", 
    issuer: "CMIT Computer Centre",
    reflection: "Learning the hidden power of spreadsheets and accounting software. It taught me how to organize and manipulate complex data.",
    skills: ["Advanced Excel", "Tally Prime with GST", "Windows 10/11 & MS Office 2016"],
    file: "/Adv Excel & Tally Prime Certificate.png", 
    image: "/Adv Excel & Tally Prime Certificate.png",
    status: "Completed",
    verificationId: "CMIT-14107",
    date: "December 2025"
  },
  { 
    id: "03", 
    title: "Brand Identity & Logo Design", 
    issuer: "Chandrabhan Sharma College & MKCL",
    reflection: "Where I discovered my passion for visual communication. This course changed how I look at brands, typography, and color.",
    skills: ["Brand Identity", "Logo Design", "Vector Illustration", "Visual Layout"],
    file: "/Logo_Poster_Certificate.pdf", 
    image: "/Logo_Poster_Certificate.png",
    status: "Completed",
    verificationId: "MH2512040164",
    date: "May 2026"
  },
  { 
    id: "04", 
    title: "AI Master Class", 
    issuer: "Maharashtra Knowledge Corporation Limited (MKCL)",
    reflection: "Exploring the frontier of generative AI. It opened my eyes to how artificial intelligence can augment human creativity.",
    skills: ["Generative AI", "AI Prompting", "Context Framing"],
    file: "/AI_Masterclass_Certificate.pdf", 
    image: "/AI_Masterclass_Certificate.png",
    status: "Completed",
    verificationId: "AIMH052818",
    date: "August 2026"
  }
];

interface EvidenceInspectorProps {
  isOpen: boolean;
  onClose: () => void;
  currentIndex: number;
  onPrev: () => void;
  onNext: () => void;
}

// ─────────────────────────────────────────────────────
//  MOBILE EVIDENCE VIEWER  — Portal-based, fullscreen
//  Completely independent from the desktop layout.
//  Renders into document.body via React Portal.
// ─────────────────────────────────────────────────────
function MobileEvidenceViewer({ isOpen, onClose, currentIndex, onPrev, onNext }: EvidenceInspectorProps) {
  const cert = certs[currentIndex];
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Reset image state when switching certs
  useEffect(() => {
    setImgLoaded(false);
    setImgError(false);
  }, [currentIndex]);

  // Scroll to top when switching certs
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [currentIndex]);

  // Body scroll lock / unlock
  useEffect(() => {
    if (isOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      document.body.style.position = 'fixed';
      document.body.style.width = '100%';
      // Stop Lenis if present
      if ((window as any).lenis) (window as any).lenis.stop();
      document.documentElement.classList.add('lenis-stopped');
      return () => {
        document.body.style.overflow = prev;
        document.body.style.position = '';
        document.body.style.width = '';
        if ((window as any).lenis) (window as any).lenis.start();
        document.documentElement.classList.remove('lenis-stopped');
      };
    }
  }, [isOpen]);

  // Keyboard: Escape = close, arrows = navigate
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose, onPrev, onNext]);

  if (!isOpen || !cert) return null;

  const viewer = (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 99999,
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: '#070707',
        paddingTop: 'env(safe-area-inset-top)',
        paddingBottom: 'env(safe-area-inset-bottom)',
        fontFamily: 'sans-serif',
        WebkitOverflowScrolling: 'touch',
      }}
    >
      {/* ── HEADER (sticky, never scrolls) ── */}
      <div
        style={{
          flexShrink: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '12px 16px',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
          backgroundColor: '#070707',
          zIndex: 10,
          minHeight: '52px',
        }}
      >
        {/* Back */}
        <button
          onClick={(e) => { e.preventDefault(); e.stopPropagation(); onClose(); }}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            background: 'none',
            border: 'none',
            color: 'rgba(255,255,255,0.8)',
            cursor: 'pointer',
            padding: '12px 16px',
            margin: '-12px -16px',
            flexShrink: 0,
          }}
          aria-label="Close viewer"
        >
          <ChevronLeft style={{ width: 20, height: 20, color: 'var(--color-sage, #8a9a7a)' }} />
          <span style={{ fontFamily: 'sans-serif', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'rgba(255,255,255,0.8)' }}>
            Back
          </span>
        </button>

        {/* Title */}
        <div style={{ flex: 1, textAlign: 'center', overflow: 'hidden', padding: '0 8px' }}>
          <p style={{ fontFamily: 'serif', fontSize: '13px', fontWeight: 300, color: 'white', margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {cert.title}
          </p>
        </div>

        {/* Download */}
        {cert.file ? (
          <a
            href={cert.file}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 36,
              height: 36,
              borderRadius: '50%',
              border: '1px solid rgba(255,255,255,0.1)',
              backgroundColor: 'rgba(255,255,255,0.04)',
              flexShrink: 0,
            }}
            aria-label="Download certificate"
          >
            <ExternalLink style={{ width: 14, height: 14, color: 'var(--color-sage, #8a9a7a)' }} />
          </a>
        ) : (
          <div style={{ width: 36, flexShrink: 0 }} />
        )}
      </div>

      {/* ── SCROLLABLE BODY: image + metadata in ONE container ── */}
      <div
        ref={scrollRef}
        style={{
          flex: 1,
          overflowY: 'auto',
          overflowX: 'hidden',
          WebkitOverflowScrolling: 'touch',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          padding: '20px 16px',
          gap: '20px',
          boxSizing: 'border-box',
        }}
      >
        {/* Certificate image */}
        <div
          style={{
            width: '100%',
            maxWidth: '360px',
            margin: '0 auto',
            backgroundColor: '#faf8f4',
            borderRadius: '8px',
            border: '1px solid #e3ded2',
            overflow: 'hidden',
            flexShrink: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '200px',
          }}
        >
          {!imgLoaded && !imgError && (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px', padding: '40px 20px', color: '#5c564b' }}>
              <div style={{
                width: 20, height: 20, borderRadius: '50%',
                border: '2px solid #d1cbbd', borderTopColor: '#5c564b',
                animation: 'spin 0.8s linear infinite'
              }} />
              <span style={{ fontFamily: 'sans-serif', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Loading</span>
            </div>
          )}

          {imgError && (
            <div style={{ padding: '24px', textAlign: 'center', color: '#3b362d' }}>
              <p style={{ fontFamily: 'serif', fontSize: '14px', fontWeight: 300, marginBottom: '4px' }}>{cert.title}</p>
              <p style={{ fontFamily: 'sans-serif', fontSize: '9px', textTransform: 'uppercase', color: '#8c826d', letterSpacing: '0.1em' }}>{cert.issuer}</p>
            </div>
          )}

          <img
            key={cert.id}
            src={cert.image}
            alt={cert.title}
            referrerPolicy="no-referrer"
            style={{
              display: imgLoaded ? 'block' : 'none',
              width: '100%',
              height: 'auto',
              maxHeight: '55vh',
              objectFit: 'contain',
            }}
            onLoad={() => setImgLoaded(true)}
            onError={() => setImgError(true)}
          />
        </div>

        {/* Certificate metadata */}
        <div
          style={{
            width: '100%',
            maxWidth: '360px',
            margin: '0 auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
          }}
        >
          {/* Verified badge */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ fontFamily: 'sans-serif', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--color-sage, #8a9a7a)', fontWeight: 500 }}>Completed</span>
          </div>

          {/* Title + issuer */}
          <div>
            <p style={{ fontFamily: 'serif', fontSize: '20px', fontWeight: 300, color: 'white', margin: '0 0 6px 0', lineHeight: 1.2 }}>{cert.title}</p>
            <p style={{ fontFamily: 'sans-serif', fontSize: '11px', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.1em', margin: 0 }}>{cert.issuer}</p>
          </div>

          {/* Skills */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '4px' }}>
            {cert.skills.map((skill, i) => (
              <span key={i} style={{
                fontFamily: 'sans-serif', fontSize: '10px', textTransform: 'capitalize', letterSpacing: '0.02em',
                padding: '6px 12px', borderRadius: '999px',
                backgroundColor: 'rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.7)',
                border: '1px solid rgba(255,255,255,0.1)',
              }}>{skill}</span>
            ))}
          </div>

          {/* ID + date */}
          <p style={{ fontFamily: 'sans-serif', fontSize: '9px', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', letterSpacing: '0.1em', margin: '8px 0 0 0' }}>
            {cert.date} · ID: {cert.verificationId}
          </p>
        </div>
      </div>

      {/* ── FOOTER: Prev / counter / Next ── */}
      <div
        style={{
          flexShrink: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          padding: '12px 16px',
          borderTop: '1px solid rgba(255,255,255,0.08)',
          backgroundColor: '#070707',
        }}
      >
        <button
          onClick={onPrev}
          style={{
            flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
            padding: '12px 0', borderRadius: '10px',
            backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
            color: 'rgba(255,255,255,0.75)', cursor: 'pointer',
          }}
        >
          <ChevronLeft style={{ width: 16, height: 16, color: 'var(--color-sage, #8a9a7a)' }} />
          <span style={{ fontFamily: 'sans-serif', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 500 }}>Prev</span>
        </button>

        <div style={{ textAlign: 'center', flexShrink: 0 }}>
          <p style={{ fontFamily: 'sans-serif', fontSize: '13px', color: 'rgba(255,255,255,0.8)', margin: 0, fontWeight: 500 }}>
            {cert.id}
          </p>
          <p style={{ fontFamily: 'sans-serif', fontSize: '9px', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', letterSpacing: '0.1em', margin: 0 }}>
            of {String(certs.length).padStart(2, '0')}
          </p>
        </div>

        <button
          onClick={onNext}
          style={{
            flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
            padding: '12px 0', borderRadius: '10px',
            backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
            color: 'rgba(255,255,255,0.75)', cursor: 'pointer',
          }}
        >
          <span style={{ fontFamily: 'sans-serif', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 500 }}>Next</span>
          <ChevronRight style={{ width: 16, height: 16, color: 'var(--color-sage, #8a9a7a)' }} />
        </button>
      </div>

      {/* Spin keyframe */}
      <style>{'`@keyframes spin { to { transform: rotate(360deg); } }`'}</style>
    </div>
  );

  return ReactDOM.createPortal(viewer, document.body);
}


// ─────────────────────────────────────────────────────
//  DESKTOP EVIDENCE VIEWER — Cinematic 3D folder
//  Completely unchanged from original.
// ─────────────────────────────────────────────────────
function DesktopEvidenceViewer({ isOpen, onClose, currentIndex, onPrev, onNext }: EvidenceInspectorProps) {
  const currentCert = certs[currentIndex];
  const [imgStatus, setImgStatus] = useState<'loading' | 'loaded' | 'error'>('loading');

  useEffect(() => {
    if (isOpen) setImgStatus('loading');
  }, [currentIndex, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft') onPrev();
      else if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onPrev, onNext, onClose]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      document.documentElement.classList.add('lenis-stopped');
      if ((window as any).lenis) (window as any).lenis.stop();
    } else {
      document.body.style.overflow = '';
      document.documentElement.classList.remove('lenis-stopped');
      if ((window as any).lenis) (window as any).lenis.start();
    }
    return () => {
      document.body.style.overflow = '';
      document.documentElement.classList.remove('lenis-stopped');
      if ((window as any).lenis) (window as any).lenis.start();
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && currentCert && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 bg-[#070707]/98 backdrop-blur-lg z-[2000] flex flex-col justify-between p-8 select-none overflow-hidden"
          onClick={onClose}
        >
          {/* Soft radial spotlight table illumination */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(56,52,45,0.18)_0%,rgba(0,0,0,0)_75%)] pointer-events-none" />

          {/* Top Editorial Bar for Desktop */}
          <div 
            className="w-full flex justify-between items-center z-50 text-white max-w-7xl mx-auto relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-sage font-medium">
                  Personal Learning Archive
                </span>
              </div>
              <span className="font-sans text-[11px] font-light tracking-wider text-white/40">
                Milestone {currentCert.id} of {certs.length.toString().padStart(2, '0')}
              </span>
            </div>
            
            <button
              onClick={onClose}
              className="flex items-center gap-2 py-2 px-4 rounded-full bg-white/5 hover:bg-white/10 text-white/60 hover:text-white transition-all duration-300 border border-white/5 cursor-pointer font-sans text-[10px] uppercase tracking-widest font-medium"
              aria-label="Close archive"
            >
              <span>Back to Archive</span>
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Cinematic Archival Folder & Sliding Certificate Paper */}
          <div className="flex-1 flex items-center justify-center relative w-full max-w-5xl mx-auto my-6 z-10">
            
            {/* Navigation Controls (Desktop side buttons) */}
            <button
              onClick={(e) => { e.stopPropagation(); onPrev(); }}
              className="absolute -left-16 p-3 rounded-full bg-white/5 hover:bg-white/15 text-white/50 hover:text-white transition-all duration-300 z-50 border border-white/5 cursor-pointer flex"
              aria-label="Previous record"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              onClick={(e) => { e.stopPropagation(); onNext(); }}
              className="absolute -right-16 p-3 rounded-full bg-white/5 hover:bg-white/15 text-white/50 hover:text-white transition-all duration-300 z-50 border border-white/5 cursor-pointer flex"
              aria-label="Next record"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Folder & Document Simulation */}
            <div 
              className="relative w-full max-w-4xl h-auto aspect-[1.5/1] flex items-center justify-center"
              style={{ perspective: '2000px', transformStyle: 'preserve-3d' }}
              onClick={(e) => e.stopPropagation()}
            >
              
              {/* Archival Folder Base (Back Cover) */}
              <motion.div
                initial={{ scale: 0.92, y: 15, opacity: 0 }}
                animate={{ scale: 1, y: 0, opacity: 1 }}
                exit={{ scale: 0.92, y: 15, opacity: 0 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 bg-[#161513] border border-[#2b2925] rounded-2xl shadow-3xl overflow-hidden flex flex-col justify-between p-8 z-10"
              >
                <div className="absolute left-0 inset-y-0 w-3 bg-[#11100f] border-r border-[#22201d]/60" />
                <div className="flex justify-between items-start pl-4">
                  <div className="space-y-1">
                    <span className="font-sans text-[9px] text-[#857d70] uppercase tracking-[0.15em] block">Author</span>
                    <div className="h-[1px] w-8 bg-[#3d3a33]" />
                    <span className="font-serif text-[13px] text-[#a1998c] italic block">Prathamesh Kale</span>
                  </div>
                  <div className="font-sans text-[9px] text-[#857d70] text-right tracking-widest">
                    <span>COLLECTION // {new Date().getFullYear()}</span>
                  </div>
                </div>
                <div className="absolute top-1/2 left-1/3 -translate-y-1/2 -translate-x-1/2 w-48 h-48 rounded-full border border-[#22211f]/30 flex items-center justify-center pointer-events-none">
                  <div className="w-40 h-40 rounded-full border border-dashed border-[#22211f]/20" />
                </div>
                <div className="flex justify-between items-end pl-4 font-sans text-[9px] text-[#5e584f] uppercase tracking-widest mt-auto z-10">
                  <span>Learning Journey</span>
                  <span>Personal Collection</span>
                </div>
              </motion.div>

              {/* Archival Folder Cover (Front Flap) */}
              <motion.div
                initial={{ rotateY: 0 }}
                animate={{ rotateY: -115 }}
                exit={{ rotateY: 0 }}
                transition={{ duration: 0.85, ease: [0.25, 1, 0.5, 1], delay: 0.1 }}
                className="absolute inset-y-0 left-0 w-[49%] h-full origin-left bg-[#1d1b19] border border-[#302d28] rounded-l-2xl z-30 shadow-2xl flex flex-col justify-between p-8 overflow-hidden pointer-events-none select-none"
                style={{ transformStyle: 'preserve-3d', backfaceVisibility: 'hidden' }}
              >
                <div className="flex flex-col h-full justify-between relative z-10">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-sm bg-[#312e29] flex items-center justify-center">
                        <FileText className="w-3 h-3 text-[#d1cbbd]" />
                      </div>
                      <span className="font-sans text-[9px] tracking-[0.2em] text-[#8c8272] uppercase font-medium">JOURNAL</span>
                    </div>
                    <div className="space-y-1 pt-6">
                      <span className="font-sans text-[9px] text-[#a39785] tracking-widest uppercase">Learning Milestone</span>
                      <h3 className="font-serif text-xl text-[#d4cdbd] font-light tracking-wide leading-tight">Educational Certificates & Achievements</h3>
                    </div>
                  </div>
                  <div className="p-4 bg-[#141312] border border-[#262421] rounded-lg flex flex-col gap-1.5">
                    <span className="font-sans text-[8px] tracking-widest text-[#666055] uppercase">Certificate ID</span>
                    <span className="font-sans text-[10px] font-light text-[#a39785] break-all">{currentCert.verificationId}</span>
                  </div>
                  <div className="flex justify-between items-center text-[8px] font-sans text-[#666055] uppercase tracking-[0.15em]">
                    <span>Chapter Index</span>
                    <span>Curated</span>
                  </div>
                </div>
                <div className="absolute right-0 top-12 w-2 h-16 bg-sage/35 border-l border-[#312e29]" />
              </motion.div>

              {/* Certificate Paper Document */}
              <motion.div
                key={currentCert.id}
                variants={{
                  closed: { x: 0, y: 0, rotate: 0, scale: 0.96, boxShadow: "0 10px 30px rgba(0,0,0,0.5)" },
                  open: { x: "46%", y: "-2%", rotate: "-2deg", scale: 1.05, boxShadow: "15px 25px 60px -15px rgba(0,0,0,0.85)" }
                }}
                initial="closed"
                animate="open"
                exit="closed"
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                className="absolute bg-[#faf8f4] text-[#1c1b19] border border-[#e3ded2] p-8 rounded-sm z-[25] flex flex-col justify-between overflow-hidden select-none w-[48%] h-[92%]"
              >
                <div className="absolute inset-2 border border-[#d6cfbe] pointer-events-none" />
                <div className="absolute inset-2.5 border-2 border-double border-[#bfb7a2] pointer-events-none" />
                <div className="absolute inset-0 bg-[radial-gradient(#000000_1px,transparent_1px)] [background-size:16px_16px] opacity-[0.015] pointer-events-none" />

                {imgStatus === 'loaded' && (
                  <>
                    <div className="absolute top-5 left-5 w-4 h-4 border-t-2 border-l-2 border-[#8c826d] pointer-events-none" />
                    <div className="absolute top-5 right-5 w-4 h-4 border-t-2 border-r-2 border-[#8c826d] pointer-events-none" />
                    <div className="absolute bottom-5 left-5 w-4 h-4 border-b-2 border-l-2 border-[#8c826d] pointer-events-none" />
                    <div className="absolute bottom-5 right-5 w-4 h-4 border-b-2 border-r-2 border-[#8c826d] pointer-events-none" />
                  </>
                )}

                {imgStatus === 'loading' && (
                  <div className="absolute inset-0 bg-[#faf8f4] z-40 flex flex-col items-center justify-center text-[#5c564b] font-sans font-medium text-[10px] uppercase tracking-widest gap-3">
                    <div className="w-5 h-5 border-2 border-[#d1cbbd] border-t-[#5c564b] rounded-full animate-spin" />
                    <span>Loading Document</span>
                  </div>
                )}

                <img
                  src={currentCert.image}
                  alt={currentCert.title}
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-contain max-h-[75vh] transition-all duration-500 rounded-sm ${imgStatus === 'loaded' ? 'opacity-100 scale-100' : 'opacity-0 scale-95 absolute pointer-events-none'}`}
                  onLoad={() => setImgStatus('loaded')}
                  onError={() => setImgStatus('error')}
                />

                {imgStatus === 'error' && (
                  <div className="w-full h-full flex flex-col justify-between py-2 px-1 relative z-10 text-[#21201e]">
                    <div className="text-center space-y-1">
                      <span className="font-sans text-[8px] uppercase tracking-[0.2em] text-[#8c826d] block font-medium">Educational Record</span>
                      <h4 className="font-serif text-[11px] uppercase tracking-widest text-[#4d473c] font-semibold">Certification Collection</h4>
                      <div className="h-[1px] w-24 bg-[#cfc7b4] mx-auto mt-1" />
                    </div>
                    <div className="text-center my-auto space-y-4">
                      <span className="font-serif text-xs text-[#8c826d] tracking-wider italic block">Proudly achieved by</span>
                      <h3 className="font-sans text-xl text-[#171615] font-light tracking-[0.2em] text-center uppercase block border-b border-[#e6decb] pb-2 max-w-[200px] mx-auto">Prathamesh Kale</h3>
                      <h2 className="font-serif text-2xl text-[#3b362d] font-normal tracking-tight uppercase leading-none">{currentCert.title}</h2>
                    </div>
                    <div className="flex justify-between items-end pt-3 mt-auto border-t border-[#e6decb] relative">
                      <div className="space-y-0.5 text-left">
                        <span className="font-serif text-[8px] italic text-[#4a453b] block">P. G. Kale</span>
                        <div className="h-[1px] w-12 bg-[#bfb7a2]" />
                        <span className="font-sans text-[6px] text-[#8c826d] uppercase tracking-widest block font-medium">Student Signature</span>
                      </div>
                      <div className="space-y-0.5 text-right">
                        <span className="font-sans text-[6.5px] text-[#171615] font-medium uppercase block tracking-wider">{currentCert.issuer}</span>
                        <div className="h-[1px] w-18 bg-[#bfb7a2] ml-auto" />
                        <span className="font-sans text-[6px] text-[#8c826d] uppercase tracking-widest block font-medium">Issuing Authority</span>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            </div>
          </div>

          {/* Bottom Editorial Bar */}
          <div 
            className="w-full flex justify-between items-center text-white/40 max-w-7xl mx-auto z-50 text-[9px] font-sans uppercase tracking-[0.15em] border-t border-white/5 pt-4"
            onClick={(e) => e.stopPropagation()}
          >
            <span>STATUS: COMPLETED</span>
            <span>USE LEFT / RIGHT ARROW KEYS TO EXPLORE</span>
            {currentCert.file && (
              <a 
                href={currentCert.file}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 py-1 px-3 rounded bg-white/5 hover:bg-white/10 text-white/80 hover:text-white transition-colors duration-300 border border-white/5 pointer-events-auto"
              >
                <span>View Full PDF</span>
                <ExternalLink className="w-2.5 h-2.5" />
              </a>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}


// ─────────────────────────────────────────────────────
//  EvidenceInspector — routes to mobile or desktop
// ─────────────────────────────────────────────────────
export function EvidenceInspector(props: EvidenceInspectorProps) {
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 768);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  if (isMobile) {
    return <MobileEvidenceViewer {...props} />;
  }
  return <DesktopEvidenceViewer {...props} />;
}


// ─────────────────────────────────────────────────────
//  Certifications section — unchanged list view
// ─────────────────────────────────────────────────────
export function Certifications() {
  const [selectedCertIndex, setSelectedCertIndex] = useState<number | null>(null);

  const handlePrev = () => {
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(8);
    }
    setSelectedCertIndex((prev) => (prev !== null ? (prev - 1 + certs.length) % certs.length : null));
  };

  const handleNext = () => {
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(8);
    }
    setSelectedCertIndex((prev) => (prev !== null ? (prev + 1) % certs.length : null));
  };

  const handleClose = () => {
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(8);
    }
    setSelectedCertIndex(null);
  };

  return (
    <AnimatedSection id="evidence" className="px-6 md:px-12 py-16 md:py-28 border-t border-hairline relative bg-transparent">
      
      {/* Editorial Title & Overview */}
      <div className="max-w-7xl mx-auto w-full mb-12 md:mb-16">
        <div className="mb-6 md:mb-8">
          <span className="font-sans text-[15px] md:text-[17px] font-medium tracking-wide text-ink/85 border-b border-hairline/30 pb-3 inline-block">
            Learning Archive
          </span>
        </div>
        <div className="grid md:grid-cols-12 gap-8 items-end">
          <div className="md:col-span-8">
            <h2 className="font-serif text-3xl md:text-5xl lg:text-[4rem] leading-[1.1] tracking-tight font-light text-ink/90">
              Curiosity & <br/>
              <span className="italic text-dim font-serif font-light">Continuous Growth.</span>
            </h2>
          </div>
          <div className="md:col-span-4 flex justify-start md:justify-end">
             <p className="font-serif text-sm text-ink/70 leading-relaxed font-normal max-w-xs italic text-left md:text-right">
              A curated collection of my learning journey. Every milestone here represents something I was curious enough to explore.
            </p>
          </div>
        </div>
      </div>
      
      {/* Archival Ledger List Layout */}
      <div className="max-w-7xl mx-auto w-full flex flex-col border-b border-hairline/60">
        {certs.map((cert, index) => (
          <motion.div
            key={cert.id}
            onClick={() => {
              if (typeof navigator !== 'undefined' && navigator.vibrate) {
                navigator.vibrate(8);
              }
              setSelectedCertIndex(index);
            }}
            className="group relative border-t border-hairline/60 py-8 md:py-12 flex flex-col md:grid md:grid-cols-12 gap-6 items-start hover:bg-black/[0.015] transition-colors duration-500 cursor-pointer"
            whileHover={{ x: 6, y: -1, scale: 1.005 }}
            whileTap={{ scale: 0.99 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
          >
            {/* Record ID */}
            <div className="md:col-span-1 font-sans text-[11px] uppercase tracking-widest text-dim group-hover:text-ink transition-colors duration-500 pt-1.5">
              No. {cert.id}
            </div>

            {/* Title, Reflection & Issuer */}
            <div className="md:col-span-5 flex flex-col gap-3">
              <div>
                <h3 className="font-serif text-2xl md:text-3xl font-light leading-tight tracking-tight text-ink/90 group-hover:text-ink transition-colors duration-500 mb-1">
                  {cert.title}
                </h3>
                <span className="font-sans text-[12px] text-dim group-hover:text-ink/60 transition-colors duration-500 font-light tracking-wide">
                  {cert.issuer}
                </span>
              </div>
              <p className="font-sans text-sm text-ink/60 leading-relaxed font-light max-w-md">
                {cert.reflection}
              </p>
            </div>

            {/* Skills Acquired */}
            <div className="md:col-span-4 flex flex-wrap gap-2 pt-1.5">
              {cert.skills.map((skill, idx) => (
                <span 
                  key={idx} 
                  className="font-sans text-[11px] px-3 py-1 rounded-full border border-white/10 bg-white/5 text-ink/70 transition-colors duration-500 font-light backdrop-blur-md"
                >
                  {skill}
                </span>
              ))}
            </div>

            {/* Open Action */}
            <div className="md:col-span-2 flex md:justify-end items-start pt-1.5 w-full">
              <div className="flex items-center gap-2 text-ink/50 group-hover:text-ink transition-colors duration-500 font-sans text-[11px] uppercase tracking-[0.15em] font-medium">
                <span>View Certificate</span>
                <ChevronRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform duration-500" />
              </div>
            </div>

          </motion.div>
        ))}
      </div>

      {/* Evidence Inspector Modal */}
      <EvidenceInspector 
        isOpen={selectedCertIndex !== null}
        onClose={handleClose}
        currentIndex={selectedCertIndex ?? 0}
        onPrev={handlePrev}
        onNext={handleNext}
      />

    </AnimatedSection>
  );
}
