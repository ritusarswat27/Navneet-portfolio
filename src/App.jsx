import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowUpRight,
  ArrowDown,
  ArrowUp,
  Menu,
  X,
  Mail,
  Copy,
  Check,
  Download,
  ExternalLink,
  Globe,
  SlidersHorizontal,
  Plus,
  Trash2,
  Upload,
  Award,
  BarChart3,
  Eye,
  Heart,
  Share2,
  Bookmark,
  Users,
  TrendingUp,
  Play,
  Sparkles,
  Layers,
  Search,
  Megaphone,
  PenTool,
  Target,
  FileSpreadsheet,
  Compass,
  Video,
  Wrench,
  PenLine,
  RotateCcw,
  FileCode2,
  Info,
  EyeOff
} from 'lucide-react';

import {
  FaInstagram as Instagram,
  FaLinkedin as Linkedin,
  FaTwitter as Twitter
} from "react-icons/fa";

import image from './assets/MY PROF image.png';
import Excel from './assets/excel.jpg';
import GoogleAds from './assets/Google Ads.jpg';
import SEO from './assets/SEO.jpg';
import Internship from './assets/Internship.jpeg';
import dataAnalytics from './assets/chat gpt with data anaytics.jpg'
import ChhathPuja from './assets/Chhath Puja 2026.jpeg'
import TrainTravelling from './assets/Train Travelling.jpeg'
import MadhubaniPaintaing from './assets/Madhubani Painting, Handpainted Decor.jpeg'
import CV from './assets/Navneet Raj CV.pdf'


/* ============================================================================
   CENTRAL CONFIGURATION: DEFAULT_PORTFOLIO_DATA
   All website content lives here, completely separated from layout components.
   Edit the information below directly, then save and refresh the page.
   ============================================================================ */
const DEFAULT_PORTFOLIO_DATA = {
  profile: {
    name: 'Navneet Raj',
    monogram: 'YN',
    title: 'Content Creator & Digital Marketer',
    heroGreeting: "Hey, I'm",
    heroIntro:
      '"Hands-on with short-form video creation, social media management, and foundational digital marketing—focused on learning fast and delivering clean work."',
    location: 'Patna , Bihar, India',
    availability: 'Open to opportunities & collaborations',
    profilePhoto: image,
    cvUrl: CV, // Add your CV/Resume link to show the Download CV button
    about: {
      whoIAm:
        'I’m Navneet Raj, a mathematics graduate from Bihar combining analytical problem-solving with data handling, MIS support, SEO, social media management, and short-form video creation to support smooth operations and organic growth.',
      education:
        'B.Sc. Mathematics (BRABU, 2023–2026) and Intermediate (Chandrasheel Vidyapeeth, 2021–2023), backed by a 120-hour SocialTree internship and certifications in Excel, data analytics, SEO, Google Ads, digital marketing, and AI across Coursera, Simplilearn SkillUp, Google Digital Academy, and HP LIFE.',
      whatIDo:
        ' Editing and content creation are where I feel most in my element—taking scattered clips or rough thoughts and putting them together until they click. Growing up watching Cristiano Ronaldo, his "keep grinding and keep hustling" attitude stuck with me: progress comes from quiet repetition every single day. That same mindset carries into how I organize data or tackle daily tasks—staying patient, putting in the reps, and making rough work look clean.',
      motivation:
        'For me, motivation comes down to one phrase I live by from Cristiano Ronaldo: "keep grinding and keep hustling." I love the process of editing and content creation—turning raw footage, trend ideas, and everyday notes into something people actually want to watch and read. Whether I’m polishing a video cut or sorting through data, I get a real kick out of building momentum one small step at a time',
      strengths: [
        'Creative Direction',
        'Audience Research',
        'Analytical Thinking',
        'Content Editing',
        'Consistent Execution'
      ]
    }
  },

  // Set enabled: true/false to show or hide each skill
  expertise: [
    {
      id: 'exp-1',
      title: 'Search Engine Optimization (SEO)',
      description:
        'Basic keyword research, on-page SEO fundamentals, meta tags, and search-friendly blog formatting.',
      icon: 'search',
      enabled: true
    },
    {
      id: 'exp-2',
      title: 'Digital Marketing',
      description:
        'Digital marketing fundamentals, organic content sharing, basic audience research, and Excel tracking.',
      icon: 'megaphone',
      enabled: true
    },
    {
      id: 'exp-3',
      title: 'Social Media Management',
      description:
        'Post scheduling, basic content calendars, and community engagement across Instagram, X, and Reddit.',
      icon: 'users',
      enabled: true
    },
    {
      id: 'exp-4',
      title: 'Content Creation',
      description:
        'Short-form Reels editing, clean poster design, basic copywriting, and visual storytelling.',
      icon: 'pen',
      enabled: true
    },
    {
      id: 'exp-5',
      title: 'Basic Google Ads / PPC',
      description:
        'Foundational understanding of search ads, keyword matching, ad copywriting, and basic campaign metrics.',
      icon: 'target',
      enabled: true
    },
    {
      id: 'exp-6',
      title: 'Content Research',
      description:
        'Topic ideation, basic trend and competitor checks, audience research, and simple blog outlines.',
      icon: 'compass',
      enabled: true
    },
    {
      id: 'exp-7',
      title: 'Creative Strategy',
      description:
        'Visual concept planning, hook ideas for short videos, clean layouts, and consistent post aesthetics.',
      icon: 'sparkles',
      enabled: true
    },
    {
      id: 'exp-8',
      title: 'Basic Excel & Reporting',
      description:
        'Data cleaning, essential Excel formulas, content tracking sheets, and simple performance summaries.',
      icon: 'sheet',
      enabled: true
    }
  ],

  projects: [
    {
      id: 'proj-1',
      title: '[Placeholder] Brand Reels Growth Campaign',
      category: 'Social Media',
      platform: 'Instagram',
      shortDescription:
        'A short-form video series designed to improve organic discovery, watch time, and audience saves.',
      fullDetails:
        '[Placeholder Case Study] Replace this with your actual project overview, creative approach, execution steps, and key takeaways from this campaign.',
      url: 'https://www.instagram.com/navneettt07/',
      thumbnail: '',
      metrics: '[Placeholder] Replace with actual reach / views'
    }  
  ],

  performance: {
    showPlaceholderNotice: true, // Keep ON until you enter your real numbers
    summaryMetrics: [
      { id: 'm1', label: 'Total Views', value: '2M+', icon: 'eye' },
      { id: 'm2', label: 'Total Reach', value: '77.22%', icon: 'trending' },
      { id: 'm3', label: 'Likes', value: '7K+', icon: 'heart' },
      { id: 'm4', label: 'Shares', value: '2K+', icon: 'share' },
      { id: 'm5', label: 'Saves', value: '500+', icon: 'bookmark' },
      { id: 'm6', label: 'Engagement Rate', value: '4.32%', icon: 'bar' },
      { id: 'm7', label: 'Followers Gained', value: '+200', icon: 'users' }
    ],
    monthlyChart: [
      { month: 'Month 1', views: 6000, reach: 4800 },
      { month: 'Month 2', views: 8000, reach: 6000 },
      { month: 'Month 3', views: 10000, reach: 8200 },
      { month: 'Month 4', views: 12000, reach: 8900 },
      { month: 'Month 5', views: 14000, reach: 11300 },
      { month: 'Month 6', views: 15000, reach: 11700 }
    ],
    reels: [
      {
        id: 'reel-1',
        title: 'Train Travelling Reel',
        url: 'https://www.instagram.com/reel/DTx5qJjDw61/',
        thumbnail: TrainTravelling,
        views: '113K+',
        reach: '45.54%',
        likes: '972+',
        shares: '248',
        comments: '38',
        date: '2026-01-21'
      },
      {
        id: 'reel-2',
        title: 'Chhath Puja Reel',
        url: 'https://www.instagram.com/reel/DfkPSR_v_VF/?avpt=MTV4NjRqemR5ZzIxZA==',
        thumbnail: ChhathPuja,
        views: '144K+',
        reach: '2.96%',
        likes: '155+',
        shares: '269+',
        comments: '34+',
        date: '2026-11-10'
      },
      {
        id: 'reel-3',
        title: 'Madhubani Painting, Handpainted Decor Reel',
        url: 'https://www.instagram.com/reel/DfHEC0TppSJ/',
        thumbnail: MadhubaniPaintaing,
        views: '195K+',
        reach: '1.22%',
        likes: '369+',
        shares: '19+',
        comments: '36+',
        date: '2026-10-30'
      }
    ]
  },

  certifications: [
    {
      id: 'cert-1',
      name: 'Search Engine Optimization (SEO) with SquareSpace',
      issuer: 'coursera',
      date: 'April 2026',
      certificateNo: 'LPIFGD7MW572',
      verificationUrl: 'https://coursera.org/verify/LPIFGD7MW572',
      image: SEO
    },
    {
      id: 'cert-2',
      name: 'Google Ads for Beginners',
      issuer: 'coursera',
      date: 'April 2026',
      certificateNo: 'S4FPD4VCK3I9',
      verificationUrl: 'https://coursera.org/verify/S4FPD4VCK3I9',
      image: GoogleAds
    },
    {
      id: 'cert-3',
      name: 'ChatGPT for Data Analytics',
      issuer: 'simplilearn skillup',
      date: 'November 2026',
      certificateNo: '11089419',
      image: dataAnalytics
    },
    {
      id: 'cert-4',
      name: 'Applied Science & Everyday Applications',
      issuer: 'SocialTree',
      date: 'July 2026',
      certificateNo: 'ST2026-AD0423',
      image: Internship
    },
    {
      id: 'cert-5',
      name: 'Getting Started with Microsoft Excel',
      issuer: 'coursera',
      date: 'April 2026',
      certificateNo: 'UQSTB2EG9POR',
      verificationUrl: 'https://coursera.org/verify/UQSTB2EG9POR',
      image: Excel
    }
  ],

  tools: [
    { id: 't1', name: 'Canva', category: 'Design & Visuals', icon: 'pen' },
    { id: 't2', name: 'Basic Google Ads', category: 'Paid Acquisition', icon: 'target' },
    { id: 't3', name: 'BasicGoogle Analytics', category: 'Analytics & Insights', icon: 'bar' },
    { id: 't4', name: 'Basic Microsoft Excel', category: 'Data & Reporting', icon: 'sheet' },
    { id: 't5', name: 'Basic SEO Tools', category: 'Search & Audits', icon: 'search' },
    { id: 't6', name: 'Content Writing', category: 'Content Creation', icon: 'PenLine' },
    { id: 't7', name: 'Video Editing Tools', category: 'Reels & Motion', icon: 'video' }
  ],

  contact: {
    ctaHeadline: "Have a project, opportunity or an interesting idea? Let's connect.",
    email: 'singhnavneet7020@gmail.com',
    socials: [
      { id: 'soc-1', platform: 'Instagram', handle: '@navneettt07', url: 'https://www.instagram.com/navneettt07/' },
      { id: 'soc-2', platform: 'LinkedIn', handle: 'navneettt07', url: 'https://www.linkedin.com/in/navneettt07/' },
      { id: 'soc-3', platform: 'X', handle: '@navneettt07', url: 'https://x.com/navneettt07' }
    ]
  }
};

/* ============================================================================
   UTILITY HOOKS & ICON RESOLVERS
   ============================================================================ */
function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return [ref, visible];
}

function RevealSection({ children, className = '' }) {
  const [ref, visible] = useReveal();
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
      } ${className}`}
    >
      {children}
    </div>
  );
}

function renderCategoryIcon(key, className = 'w-5 h-5') {
  switch (key) {
    case 'search':
      return <Search className={className} />;
    case 'megaphone':
      return <Megaphone className={className} />;
    case 'users':
      return <Users className={className} />;
    case 'pen':
      return <PenTool className={className} />;
    case 'target':
      return <Target className={className} />;
    case 'compass':
      return <Compass className={className} />;
    case 'sparkles':
      return <Sparkles className={className} />;
    case 'sheet':
      return <FileSpreadsheet className={className} />;
    case 'bar':
      return <BarChart3 className={className} />;
    case 'globe':
      return <Globe className={className} />;
    case 'video':
      return <Video className={className} />;
    case 'eye':
      return <Eye className={className} />;
    case 'trending':
      return <TrendingUp className={className} />;
    case 'heart':
      return <Heart className={className} />;
    case 'share':
      return <Share2 className={className} />;
    case 'bookmark':
      return <Bookmark className={className} />;
    default:
      return <Wrench className={className} />;
  }
}

function renderSocialIcon(platform, className = 'w-4 h-4') {
  const p = (platform || '').toLowerCase();
  if (p.includes('instagram')) return <Instagram className={className} />;
  if (p.includes('linkedin')) return <Linkedin className={className} />;
  if (p === 'x' || p.includes('twitter')) return <Twitter className={className} />;
  return <Globe className={className} />;
}

/* ============================================================================
   CUSTOM SVG ANALYTICS CHART (SAGE GREEN & BURNT ORANGE)
   ============================================================================ */
function PerformanceChart({ data }) {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const maxVal = Math.max(
    100,
    ...data.map((d) => Math.max(Number(d.views) || 0, Number(d.reach) || 0))
  );

  return (
    <div className="border border-[#F4F1E8]/15 bg-[#1D2120] p-6 sm:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A4B49A] mb-1">
            Growth Overview
          </p>
          <h3 className="font-serif text-2xl sm:text-3xl text-[#F4F1E8]">
            Average Monthly Views &amp; Reach
          </h3>
        </div>
        <div className="flex items-center gap-6 font-mono text-xs text-[#A6ABA8]">
          <span className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 bg-[#D98262] inline-block" />
            Views
          </span>
          <span className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 bg-[#A4B49A] inline-block" />
            Reach
          </span>
        </div>
      </div>

      <div className="relative w-full overflow-x-auto">
        <svg
          viewBox="0 0 640 240"
          className="w-full min-w-[460px] h-auto overflow-visible"
          role="img"
          aria-label="Monthly Views and Reach Bar Chart"
        >
          {/* Horizontal hairlines */}
          {[0, 0.25, 0.5, 0.75, 1].map((ratio, i) => {
            const y = 195 - ratio * 165;
            return (
              <g key={i}>
                <line
                  x1="44"
                  y1={y}
                  x2="625"
                  y2={y}
                  stroke="#F4F1E8"
                  strokeOpacity="0.08"
                  strokeWidth="1"
                />
                <text
                  x="36"
                  y={y + 4}
                  textAnchor="end"
                  fill="#A6ABA8"
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {Math.round(maxVal * ratio)}
                </text>
              </g>
            );
          })}

          {/* Bar Groups */}
          {data.map((item, idx) => {
            const slotW = (625 - 56) / Math.max(data.length, 1);
            const groupX = 56 + idx * slotW + slotW / 2;
            const barW = Math.min(22, slotW * 0.28);
            const viewsH = ((Number(item.views) || 0) / maxVal) * 165;
            const reachH = ((Number(item.reach) || 0) / maxVal) * 165;
            const isHovered = hoveredIdx === idx;

            return (
              <g
                key={idx}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className="cursor-pointer"
              >
                {/* Invisible hit area */}
                <rect
                  x={groupX - slotW / 2}
                  y="20"
                  width={slotW}
                  height="185"
                  fill={isHovered ? '#F4F1E8' : 'transparent'}
                  fillOpacity={isHovered ? '0.03' : '0'}
                />
                {/* Views Bar */}
                <rect
                  x={groupX - barW - 3}
                  y={195 - viewsH}
                  width={barW}
                  height={Math.max(2, viewsH)}
                  fill="#D98262"
                  fillOpacity={isHovered ? '1' : '0.88'}
                  className="transition-all duration-300"
                />
                {/* Reach Bar */}
                <rect
                  x={groupX + 3}
                  y={195 - reachH}
                  width={barW}
                  height={Math.max(2, reachH)}
                  fill="#A4B49A"
                  fillOpacity={isHovered ? '1' : '0.85'}
                  className="transition-all duration-300"
                />
                {/* Month Label */}
                <text
                  x={groupX}
                  y="218"
                  textAnchor="middle"
                  fill={isHovered ? '#F4F1E8' : '#A6ABA8'}
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {item.month}
                </text>

                {/* Tooltip */}
                {isHovered && (
                  <g transform={`translate(${Math.min(Math.max(groupX - 58, 46), 500)}, 4)`}>
                    <rect
                      width="116"
                      height="42"
                      fill="#171A19"
                      stroke="#A4B49A"
                      strokeWidth="1"
                    />
                    <text
                      x="8"
                      y="17"
                      fill="#D98262"
                      fontSize="10"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      Views: {Number(item.views).toLocaleString()}
                    </text>
                    <text
                      x="8"
                      y="33"
                      fill="#A4B49A"
                      fontSize="10"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      Reach: {Number(item.reach).toLocaleString()}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

/* ============================================================================
   LIVE CONTENT STUDIO DRAWER (6 TABS — NO CODE REQUIRED)
   ============================================================================ */
/* ============================================================================
   MAIN APPLICATION
   ============================================================================ */
export default function App() {
  // All portfolio content is managed in DEFAULT_PORTFOLIO_DATA above.
  // Update that object, save this file, and refresh localhost to see changes.
  const data = DEFAULT_PORTFOLIO_DATA;

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedCert, setSelectedCert] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [toast, setToast] = useState('');

  // Email Composer State (mailto-powered, zero fake submission)
  const [draftName, setDraftName] = useState('');
  const [draftSubject, setDraftSubject] = useState('');
  const [draftMessage, setDraftMessage] = useState('');

  // Close modals/drawer with Escape key
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
        setSelectedCert(null);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2800);
  };

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(data.contact.email);
    setCopiedEmail(true);
    notify('Email address copied');
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleDraftEmailSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      draftSubject || `Portfolio Inquiry from ${draftName || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `${draftMessage}\n\n— ${draftName || 'Sent via Personal Portfolio'}`
    );
    window.location.href = `mailto:${data.contact.email}?subject=${subject}&body=${body}`;
  };

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Expertise', href: '#expertise' },
    { label: 'Work', href: '#work' },
    { label: 'Results', href: '#results' },
    { label: 'Certificates', href: '#certifications' },
    { label: 'Tools', href: '#tools' },
    { label: 'Contact', href: '#contact' }
  ];

  // const categories = ['All'];
  const filteredProjects =
    activeCategory === 'All'
      ? data.projects
      : data.projects.filter((p) => p.category === activeCategory);

  const enabledExpertise = data.expertise.filter((item) => item.enabled);

  return (
    <div className="min-h-screen bg-[#171A19] text-[#F4F1E8] selection:bg-[#D98262] selection:text-[#171A19]">
      {/* Editorial Typography & Subtle Motion Styles */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

        html {
          scroll-behavior: smooth;
          font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
        }
        .font-serif {
          font-family: 'Cormorant Garamond', Georgia, serif;
        }
        .font-mono {
          font-family: 'JetBrains Mono', monospace;
        }
        @keyframes slowDrift {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(12px, -10px, 0); }
        }
        .ambient-grid {
          background-image:
            linear-gradient(to right, rgba(244, 241, 232, 0.045) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(244, 241, 232, 0.045) 1px, transparent 1px);
          background-size: 64px 64px;
          animation: slowDrift 22s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          html { scroll-behavior: auto; }
          .ambient-grid { animation: none; }
        }
      `}</style>

      {/* ====================================================================
          STICKY MINIMALIST NAVBAR
          ==================================================================== */}
      <header className="sticky top-0 z-40 bg-[#171A19]/92 backdrop-blur-md border-b border-[#F4F1E8]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 sm:h-20 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-3 group">
            <span className="w-9 h-9 border border-[#F4F1E8]/25 flex items-center justify-center font-serif italic text-lg text-[#F4F1E8] group-hover:border-[#D98262] group-hover:text-[#D98262] transition-colors">
              {data.profile.monogram}
            </span>
            <span className="font-medium tracking-tight text-sm sm:text-base text-[#F4F1E8]">
              {data.profile.name}
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Main Navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs uppercase tracking-[0.14em] text-[#A6ABA8] hover:text-[#F4F1E8] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden p-2.5 border border-[#F4F1E8]/20 text-[#F4F1E8]"
            aria-label="Open Navigation Menu"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Full-Screen Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-[#171A19] text-[#F4F1E8] flex flex-col p-6">
          <div className="flex items-center justify-between pb-6 border-b border-[#F4F1E8]/10">
            <span className="font-serif italic text-2xl">{data.profile.name}</span>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 border border-[#F4F1E8]/20"
              aria-label="Close Navigation Menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <nav className="flex-1 flex flex-col justify-center gap-5">
            {navLinks.map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-baseline gap-4 group"
              >
                <span className="font-mono text-xs text-[#A4B49A]">0{idx + 1}</span>
                <span className="font-serif text-4xl text-[#F4F1E8] group-hover:text-[#D98262] transition-colors">
                  {link.label}
                </span>
              </a>
            ))}
          </nav>
        </div>
      )}

      {/* ====================================================================
          A. HERO SECTION (#home — Deep Charcoal #171A19)
          ==================================================================== */}
      <section id="home" className="relative overflow-hidden bg-[#171A19] border-b border-[#F4F1E8]/10">
        <div className="absolute inset-0 ambient-grid pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 pt-16 pb-20 sm:pt-24 sm:pb-28 lg:pt-28 lg:pb-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Editorial Column */}
            <div className="lg:col-span-7 space-y-7">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 border border-[#A4B49A]/35 bg-[#A4B49A]/10">
                <span className="w-2 h-2 rounded-full bg-[#A4B49A]" />
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A4B49A]">
                  {data.profile.availability}
                </span>
              </div>

              <div className="space-y-3">
                <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.2em] text-[#D98262]">
                  {data.profile.title}
                </p>
                <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl leading-[1.04] tracking-tight text-[#F4F1E8]">
                  {data.profile.heroGreeting}{' '}
                  <span className="italic text-[#F4F1E8] underline decoration-[#D98262]/60 decoration-1 underline-offset-8">
                    {data.profile.name}
                  </span>
                  .
                </h1>
              </div>

              <p className="text-base sm:text-lg lg:text-xl text-[#A6ABA8] max-w-2xl leading-relaxed font-normal">
                {data.profile.heroIntro}
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-4 pt-2">


                {data.profile.cvUrl && (
              <a
                href={data.profile.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#D98262] text-[#171A19] font-medium text-sm hover:bg-[#e59273] transition-colors"
              >
                <Download className="w-3.5 h-3.5" /> Download CV
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 border border-[#F4F1E8]/25 text-[#F4F1E8] text-sm hover:border-[#A4B49A] hover:text-[#A4B49A] transition-colors"
                >
                  Contact Me
                </a>
              </div>

              {/* Social Icons */}
              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#F4F1E8]/10">
                <span className="font-mono text-[11px] uppercase tracking-widest text-[#A6ABA8] mr-2">
                  Connect
                </span>
                {data.contact.socials.map((soc) => (
                  <a
                    key={soc.id}
                    href={soc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-2 border border-[#F4F1E8]/15 text-xs text-[#A6ABA8] hover:text-[#F4F1E8] hover:border-[#D98262] transition-colors"
                    aria-label={soc.platform}
                  >
                    {renderSocialIcon(soc.platform, 'w-3.5 h-3.5')}
                    <span className="hidden sm:inline">{soc.platform}</span>
                  </a>
                ))}
                <a
                  href={`mailto:${data.contact.email}`}
                  className="inline-flex items-center gap-2 px-3 py-2 border border-[#F4F1E8]/15 text-xs text-[#A6ABA8] hover:text-[#F4F1E8] hover:border-[#D98262] transition-colors"
                  aria-label="Email"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Email</span>
                </a>
              </div>
            </div>

            {/* Right Asymmetric Editorial Frame */}
            <div className="lg:col-span-5">
              <div className="relative border border-[#F4F1E8]/15 bg-[#1D2120] p-4 sm:p-5">
                <div className="aspect-[4/5] w-full overflow-hidden bg-[#171A19] border border-[#F4F1E8]/10 relative flex items-center justify-center">
                  {data.profile.profilePhoto ? (
                    <img
                      src={data.profile.profilePhoto}
                      alt={data.profile.name}
                      className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700"
                    />
                  ) : (
                    <div className="text-center p-8 space-y-4">
                      <div className="w-24 h-24 mx-auto border border-[#A4B49A]/40 flex items-center justify-center font-serif italic text-4xl text-[#A4B49A]">
                        {data.profile.monogram}
                      </div>
                      <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A6ABA8]">
                        Editorial Portrait Frame
                      </p>
                      <p className="font-mono text-[11px] text-[#A6ABA8]">
                        Add your photo in DEFAULT_PORTFOLIO_DATA
                      </p>
                    </div>
                  )}
                </div>
                <div className="mt-4 flex items-center justify-between font-mono text-[11px] text-[#A6ABA8]">
                  <span>{data.profile.location}</span>
                  <span className="text-[#A4B49A]">PORTFOLIO / {new Date().getFullYear()}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Subtle Scroll Indicator */}
          <div className="mt-14 sm:mt-16 flex items-center justify-between border-t border-[#F4F1E8]/10 pt-6">
            <a
              href="#about"
              className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-[#A6ABA8] hover:text-[#D98262] transition-colors"
            >
              <ArrowDown className="w-3.5 h-3.5 text-[#D98262]" />
              Scroll to explore
            </a>
            <span className="font-mono text-[11px] text-[#A6ABA8] hidden sm:inline">
              Creative · Strategy · Execution
            </span>
          </div>
        </div>
      </section>

      {/* ====================================================================
          B. ABOUT ME (#about — Warm Off-White #F4F1E8)
          ==================================================================== */}
      <section id="about" className="bg-[#F4F1E8] text-[#171A19] py-20 sm:py-28 border-b border-[#171A19]/10">
        <RevealSection className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex items-baseline justify-between border-b border-[#171A19]/15 pb-5 mb-12">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#555A57]">
                01 / About Me
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl mt-1">
                The person behind the <span className="italic">craft</span>.
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Portrait / Quick Facts */}
            <div className="lg:col-span-4 space-y-6">
              <div className="border border-[#171A19]/15 p-3 bg-[#ECE8DC]">
                <div className="aspect-[4/4] overflow-hidden bg-[#171A19]/5 flex items-center justify-center">
                  {data.profile.profilePhoto ? (
                    <img
                      src={data.profile.profilePhoto}
                      alt={data.profile.name}
                      className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700"
                    />
                  ) : (
                    <div className="text-center p-6 space-y-2">
                      <span className="font-serif italic text-3xl text-[#171A19]/50">
                        {data.profile.monogram}
                      </span>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[#555A57]">
                        Profile Photo Placeholder
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="border border-[#171A19]/15 p-5 space-y-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#555A57]">
                  Core Strengths
                </p>
                <div className="flex flex-wrap gap-2">
                  {data.profile.about.strengths.map((str, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 border border-[#171A19]/15 bg-[#ECE8DC] text-xs font-medium text-[#171A19]"
                    >
                      {str}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Authentic Narrative Blocks */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { label: 'Who I Am', text: data.profile.about.whoIAm },
                { label: 'Educational Background', text: data.profile.about.education },
                { label: 'What I Do', text: data.profile.about.whatIDo },
                { label: 'What Motivates Me', text: data.profile.about.motivation }
              ].map((block, idx) => (
                <div
                  key={idx}
                  className="p-6 sm:p-7 border border-[#171A19]/15 bg-[#F4F1E8] hover:border-[#D98262] transition-colors space-y-3"
                >
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#D98262]">
                    0{idx + 1} · {block.label}
                  </p>
                  <p className="text-sm sm:text-base leading-relaxed text-[#555A57]">{block.text}</p>
                </div>
              ))}
            </div>
          </div>
        </RevealSection>
      </section>

      {/* ====================================================================
          C. WHAT I DO / MY EXPERTISE (#expertise — Warm Off-White #F4F1E8)
          ==================================================================== */}
      <section
        id="expertise"
        className="bg-[#F4F1E8] text-[#171A19] py-20 sm:py-28 border-b border-[#171A19]/10"
      >
        <RevealSection className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#171A19]/15 pb-5 mb-12">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#555A57]">
                02 / What I Do
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl mt-1">
                Areas of <span className="italic">Expertise</span>
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {enabledExpertise.map((item, idx) => (
              <div
                key={item.id}
                className="group p-6 border border-[#171A19]/15 bg-[#F4F1E8] hover:border-[#D98262] hover:bg-[#ECE8DC]/60 transition-all duration-300 flex flex-col justify-between min-h-[210px]"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-10 h-10 border border-[#171A19]/15 flex items-center justify-center text-[#171A19] group-hover:border-[#D98262] group-hover:text-[#D98262] transition-colors">
                    {renderCategoryIcon(item.icon, 'w-4 h-4')}
                  </div>
                  <span className="font-mono text-xs text-[#555A57]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
                <div>
                  <h3 className="font-serif text-2xl text-[#171A19] mb-2 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#555A57] leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </RevealSection>
      </section>

      {/* ====================================================================
          D. MY WORK / FEATURED PROJECTS (#work — Warm Off-White #F4F1E8)
          ==================================================================== */}
      <section
        id="work"
        className="bg-[#F4F1E8] text-[#171A19] py-20 sm:py-28 border-b border-[#171A19]/10"
      >
        <RevealSection className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#171A19]/15 pb-6 mb-10">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#555A57]">
                03 / Selected Work
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl mt-1">
                Featured <span className="italic">Projects</span>
              </h2>
            </div>

            {/* Category Filter Bar */}
            {/* <div className="flex flex-wrap gap-2" role="tablist" aria-label="Project Categories">
              {categories.map((cat) => (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={activeCategory === cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-2 font-mono text-xs border transition-colors ${
                    activeCategory === cat
                      ? 'bg-[#171A19] text-[#F4F1E8] border-[#171A19]'
                      : 'bg-transparent text-[#555A57] border-[#171A19]/20 hover:border-[#D98262] hover:text-[#171A19]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div> */}
          </div>

          {filteredProjects.length === 0 ? (
            <div className="p-12 border border-[#171A19]/15 text-center text-[#555A57] font-mono text-sm">
              No projects in &ldquo;{activeCategory}&rdquo; yet. Add one in DEFAULT_PORTFOLIO_DATA.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredProjects.map((project, idx) => (
                <article
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  className="group cursor-pointer border border-[#171A19]/15 bg-[#F4F1E8] hover:border-[#D98262] transition-all duration-300 flex flex-col"
                >
                  {/* Project Cover */}
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#171A19] relative border-b border-[#171A19]/15">
                    {project.thumbnail ? (
                      <img
                        src={project.thumbnail}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                      />
                    ) : (
                      <div className="w-full h-full p-8 flex flex-col justify-between bg-[#171A19] text-[#F4F1E8]">
                        <div className="flex justify-between items-center font-mono text-[11px] text-[#A4B49A]">
                          <span>{project.platform}</span>
                          <span>CASE {String(idx + 1).padStart(2, '0')}</span>
                        </div>
                        <p className="font-serif italic text-3xl text-[#F4F1E8]/85 group-hover:text-[#D98262] transition-colors">
                          {project.title}
                        </p>
                        <span className="font-mono text-[10px] uppercase tracking-widest text-[#A6ABA8]">
                          Click to inspect details
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="px-2.5 py-1 bg-[#A4B49A]/25 text-[#171A19] font-mono text-[11px] uppercase tracking-wider">
                          {project.category}
                        </span>
                        <span className="font-mono text-xs text-[#555A57]">{project.platform}</span>
                      </div>
                      <h3 className="font-serif text-2xl sm:text-3xl text-[#171A19] group-hover:text-[#D98262] transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-sm text-[#555A57] leading-relaxed">
                        {project.shortDescription}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#171A19]/10 flex items-center justify-between gap-3">
                      <span className="font-mono text-xs text-[#171A19] truncate">
                        {project.metrics}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-xs text-[#D98262] shrink-0">
                        View <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </RevealSection>
      </section>

      {/* ====================================================================
          E. CONTENT PERFORMANCE & REELS (#results — Deep Charcoal #171A19)
          ==================================================================== */}
      <section
        id="results"
        className="bg-[#171A19] text-[#F4F1E8] py-20 sm:py-28 border-b border-[#F4F1E8]/10"
      >
        <RevealSection className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#F4F1E8]/15 pb-6">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#A4B49A]">
                04 / Content Performance
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl mt-1">
                Social Media <span className="italic">Results</span>
              </h2>
            </div>
          </div>

          {/* 7 Metric Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-4">
            {data.performance.summaryMetrics.map((metric) => (
              <div
                key={metric.id}
                className="p-5 border border-[#F4F1E8]/15 bg-[#1D2120] hover:border-[#D98262] transition-colors flex flex-col justify-between gap-4"
              >
                <div className="flex items-center justify-between text-[#A4B49A]">
                  {renderCategoryIcon(metric.icon, 'w-4 h-4')}
                </div>
                <div>
                  <p className="font-mono text-xl sm:text-2xl text-[#F4F1E8] font-medium">
                    {metric.value}
                  </p>
                  <p className="text-xs text-[#A6ABA8] mt-1">{metric.label}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Interactive SVG Chart */}
          <PerformanceChart data={data.performance.monthlyChart} />

          {/* Instagram Reels Showcase */}
          <div className="space-y-6 pt-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A4B49A]">
                  Short-Form Video
                </p>
                <h3 className="font-serif text-3xl text-[#F4F1E8]">Instagram Reels Showcase</h3>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {data.performance.reels.map((reel) => (
                <a
                  key={reel.id}
                  href={reel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group border border-[#F4F1E8]/15 bg-[#1D2120] hover:border-[#D98262] transition-colors flex flex-col overflow-hidden"
                >
                  {/* 9:16-inspired vertical preview */}
                  <div className="aspect-[9/12] w-full bg-[#141716] relative overflow-hidden border-b border-[#F4F1E8]/10">
                    {reel.thumbnail ? (
                      <img
                        src={reel.thumbnail}
                        alt={reel.title}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center gap-3">
                        <div className="w-12 h-12 rounded-full border border-[#D98262]/60 flex items-center justify-center text-[#D98262] group-hover:bg-[#D98262] group-hover:text-[#171A19] transition-colors">
                          <Play className="w-5 h-5 ml-0.5" />
                        </div>
                        <span className="font-mono text-[11px] uppercase tracking-widest text-[#A6ABA8]">
                          Instagram Reel
                        </span>
                      </div>
                    )}
                    <span className="absolute top-3 right-3 px-2.5 py-1 bg-[#171A19]/85 border border-[#F4F1E8]/15 font-mono text-[10px] text-[#A4B49A]">
                      {reel.date}
                    </span>
                  </div>

                  <div className="p-5 space-y-4">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-serif text-xl text-[#F4F1E8] group-hover:text-[#D98262] transition-colors">
                        {reel.title}
                      </h4>
                      <ExternalLink className="w-4 h-4 text-[#A6ABA8] shrink-0 mt-1" />
                    </div>

                    <div className="grid grid-cols-3 gap-2 pt-3 border-t border-[#F4F1E8]/10 font-mono text-[11px]">
                      <div>
                        <span className="text-[#A6ABA8] block">Views</span>
                        <span className="text-[#F4F1E8]">{reel.views}</span>
                      </div>
                      <div>
                        <span className="text-[#A6ABA8] block">Reach</span>
                        <span className="text-[#F4F1E8]">{reel.reach}</span>
                      </div>
                      <div>
                        <span className="text-[#A6ABA8] block">Likes</span>
                        <span className="text-[#D98262]">{reel.likes}</span>
                      </div>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </RevealSection>
      </section>

      {/* ====================================================================
          F. CERTIFICATIONS & ACHIEVEMENTS (#certifications — Warm Off-White)
          ==================================================================== */}
      <section
        id="certifications"
        className="bg-[#F4F1E8] text-[#171A19] py-20 sm:py-28 border-b border-[#171A19]/10"
      >
        <RevealSection className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="border-b border-[#171A19]/15 pb-5 mb-12">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#555A57]">
              05 / Credentials
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl mt-1">
              Certifications &amp; <span className="italic">Achievements</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {data.certifications.map((cert) => (
              <div
                key={cert.id}
                onClick={() => setSelectedCert(cert)}
                className="group cursor-pointer border border-[#171A19]/15 bg-[#F4F1E8] hover:border-[#D98262] transition-all flex flex-col"
              >
                <div className="aspect-[16/10] bg-[#ECE8DC] border-b border-[#171A19]/10 overflow-hidden flex items-center justify-center">
                  {cert.image ? (
                    <img
                      src={cert.image}
                      alt={cert.name}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                    />
                  ) : (
                    <div className="text-center p-6 space-y-2">
                      <Award className="w-8 h-8 mx-auto text-[#D98262]" />
                      <p className="font-mono text-[10px] uppercase tracking-widest text-[#555A57]">
                        Verified Credential Preview
                      </p>
                    </div>
                  )}
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <p className="font-mono text-[11px] text-[#555A57] uppercase tracking-wider">
                      {cert.issuer}
                    </p>
                    <h3 className="font-serif text-2xl text-[#171A19] mt-1 group-hover:text-[#D98262] transition-colors">
                      {cert.name}
                    </h3>
                  </div>
                  <div className="pt-3 border-t border-[#171A19]/10 flex items-center justify-between font-mono text-xs text-[#555A57]">
                    <span>{cert.date}</span>
                    <span className="text-[#D98262] inline-flex items-center gap-1">
                      Inspect <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </RevealSection>
      </section>

      {/* ====================================================================
          G. SKILLS & TOOLS (#tools — Warm Off-White #F4F1E8)
          ==================================================================== */}
      <section id="tools" className="bg-[#F4F1E8] text-[#171A19] py-20 sm:py-28">
        <RevealSection className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="border-b border-[#171A19]/15 pb-5 mb-12">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#555A57]">
              06 / Stack
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl mt-1">
              Skills &amp; <span className="italic">Tools</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {data.tools.map((tool) => (
              <div
                key={tool.id}
                className="p-5 border border-[#171A19]/15 bg-[#F4F1E8] hover:border-[#D98262] hover:bg-[#ECE8DC]/60 transition-colors flex items-center gap-4"
              >
                <div className="w-10 h-10 border border-[#171A19]/15 flex items-center justify-center text-[#171A19] shrink-0">
                  {renderCategoryIcon(tool.icon, 'w-4 h-4')}
                </div>
                <div className="min-w-0">
                  <h3 className="font-medium text-sm sm:text-base text-[#171A19] truncate">
                    {tool.name}
                  </h3>
                  <p className="font-mono text-[11px] text-[#555A57] truncate">{tool.category}</p>
                </div>
              </div>
            ))}
          </div>
        </RevealSection>
      </section>

      {/* ====================================================================
          H. CONTACT / LET'S CONNECT (#contact — Deep Charcoal #171A19)
          ==================================================================== */}
      <section
        id="contact"
        className="bg-[#171A19] text-[#F4F1E8] py-20 sm:py-28 border-t border-[#F4F1E8]/10"
      >
        <RevealSection className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Left Editorial CTA & Direct Links */}
            <div className="lg:col-span-6 space-y-8">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#A4B49A]">
                  07 / Let&apos;s Connect
                </span>
                <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.08] mt-3">
                  {data.contact.ctaHeadline}
                </h2>
              </div>

              {/* Direct Email Card */}
              <div className="p-6 border border-[#F4F1E8]/15 bg-[#1D2120] space-y-4">
                <p className="font-mono text-[11px] uppercase tracking-widest text-[#A4B49A]">
                  Direct Email
                </p>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`mailto:${data.contact.email}`}
                    className="font-serif text-2xl sm:text-3xl text-[#F4F1E8] hover:text-[#D98262] transition-colors break-all"
                  >
                    {data.contact.email}
                  </a>
                  <button
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-2 px-3.5 py-2 border border-[#F4F1E8]/20 hover:border-[#D98262] font-mono text-xs text-[#F4F1E8] transition-colors"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#A4B49A]" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" /> Copy
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Social Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {data.contact.socials.map((soc) => (
                  <a
                    key={soc.id}
                    href={soc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 border border-[#F4F1E8]/15 hover:border-[#D98262] bg-[#1D2120]/60 transition-colors flex flex-col justify-between gap-3"
                  >
                    <div className="flex items-center justify-between text-[#A4B49A]">
                      {renderSocialIcon(soc.platform, 'w-4 h-4')}
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-[#F4F1E8]">{soc.platform}</p>
                      <p className="font-mono text-[11px] text-[#A6ABA8] truncate">{soc.handle}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Right Interactive Email Composer (mailto-backed, honest) */}
            <div className="lg:col-span-6">
              <form
                onSubmit={handleDraftEmailSubmit}
                className="p-6 sm:p-8 border border-[#F4F1E8]/15 bg-[#1D2120] space-y-5"
              >
                <div>
                  <h3 className="font-serif text-3xl text-[#F4F1E8]">Draft a Quick Email</h3>
                  <p className="text-xs text-[#A6ABA8] mt-1">
                    Opens directly in your default email app—no backend required. (To receive
                    in-page submissions later, connect Formspree or EmailJS.)
                  </p>
                </div>

                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-[#A4B49A] mb-1.5">
                    Your Name
                  </label>
                  <input
                    required
                    value={draftName}
                    onChange={(e) => setDraftName(e.target.value)}
                    placeholder="Alex Rivera"
                    className="w-full bg-[#171A19] border border-[#F4F1E8]/20 px-4 py-3 text-sm text-[#F4F1E8] focus:outline-none focus:border-[#D98262]"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-[#A4B49A] mb-1.5">
                    Subject
                  </label>
                  <input
                    required
                    value={draftSubject}
                    onChange={(e) => setDraftSubject(e.target.value)}
                    placeholder="Project collaboration / Opportunity"
                    className="w-full bg-[#171A19] border border-[#F4F1E8]/20 px-4 py-3 text-sm text-[#F4F1E8] focus:outline-none focus:border-[#D98262]"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-[#A4B49A] mb-1.5">
                    Message
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={draftMessage}
                    onChange={(e) => setDraftMessage(e.target.value)}
                    placeholder="Tell me about your idea, timeline, or opportunity..."
                    className="w-full bg-[#171A19] border border-[#F4F1E8]/20 px-4 py-3 text-sm text-[#F4F1E8] focus:outline-none focus:border-[#D98262]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#D98262] text-[#171A19] font-medium text-sm hover:bg-[#e59273] transition-colors"
                >
                  <Mail className="w-4 h-4" /> Open in Email App
                </button>
              </form>
            </div>
          </div>
        </RevealSection>
      </section>

      {/* ====================================================================
          I. FOOTER (Deep Charcoal #171A19)
          ==================================================================== */}
      <footer className="bg-[#171A19] text-[#A6ABA8] border-t border-[#F4F1E8]/10 py-12">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 border border-[#F4F1E8]/20 flex items-center justify-center font-serif italic text-base text-[#F4F1E8]">
              {data.profile.monogram}
            </span>
            <span className="text-sm text-[#F4F1E8]">{data.profile.name}</span>
          </div>

          <div className="flex flex-wrap justify-center gap-5 font-mono text-xs">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className="hover:text-[#F4F1E8] transition-colors">
                {l.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <span className="font-mono text-xs">
              © {new Date().getFullYear()} {data.profile.name}
            </span>
            <a
              href="#home"
              className="p-2.5 border border-[#F4F1E8]/20 text-[#F4F1E8] hover:border-[#D98262] hover:text-[#D98262] transition-colors"
              aria-label="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </a>
          </div>
        </div>
      </footer>

      {/* ====================================================================
          PROJECT DETAIL MODAL
          ==================================================================== */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="w-full max-w-2xl bg-[#F4F1E8] text-[#171A19] border border-[#171A19]/20 overflow-hidden max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#171A19]/15">
              <span className="font-mono text-xs uppercase tracking-widest text-[#555A57]">
                {selectedProject.category} · {selectedProject.platform}
              </span>
              <button
                onClick={() => setSelectedProject(null)}
                className="p-1.5 border border-[#171A19]/20 hover:border-[#D98262]"
                aria-label="Close Project Modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="overflow-y-auto p-6 sm:p-8 space-y-6">
              {selectedProject.thumbnail && (
                <img
                  src={selectedProject.thumbnail}
                  alt={selectedProject.title}
                  className="w-full aspect-[16/9] object-cover border border-[#171A19]/10"
                />
              )}
              <h3 className="font-serif text-3xl sm:text-4xl">{selectedProject.title}</h3>
              {selectedProject.metrics && (
                <div className="inline-block px-3.5 py-1.5 bg-[#A4B49A]/30 font-mono text-xs text-[#171A19]">
                  {selectedProject.metrics}
                </div>
              )}
              <p className="text-base text-[#555A57] leading-relaxed">
                {selectedProject.fullDetails || selectedProject.shortDescription}
              </p>
              {selectedProject.url && (
                <a
                  href={selectedProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#171A19] text-[#F4F1E8] hover:bg-[#D98262] hover:text-[#171A19] font-mono text-xs transition-colors"
                >
                  Open Live Project <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          CERTIFICATE LIGHTBOX MODAL
          ==================================================================== */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedCert(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="w-full max-w-xl bg-[#F4F1E8] text-[#171A19] border border-[#171A19]/20 overflow-hidden max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#171A19]/15">
              <span className="font-mono text-xs uppercase tracking-widest text-[#555A57]">
                Credential Details
              </span>
              <button
                onClick={() => setSelectedCert(null)}
                className="p-1.5 border border-[#171A19]/20 hover:border-[#D98262]"
                aria-label="Close Certificate Modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="overflow-y-auto p-6 sm:p-8 space-y-5">
              {selectedCert.image ? (
                <img
                  src={selectedCert.image}
                  alt={selectedCert.name}
                  className="w-full h-auto border border-[#171A19]/15"
                />
              ) : (
                <div className="p-10 bg-[#ECE8DC] border border-[#171A19]/15 text-center space-y-2">
                  <Award className="w-10 h-10 mx-auto text-[#D98262]" />
                  <p className="font-mono text-xs text-[#555A57]">
                    Add the certificate image in DEFAULT_PORTFOLIO_DATA
                  </p>
                </div>
              )}
              <div>
                <p className="font-mono text-xs uppercase text-[#555A57]">{selectedCert.issuer}</p>
                <h3 className="font-serif text-3xl mt-1">{selectedCert.name}</h3>
              </div>
              <div className="grid grid-cols-2 gap-4 pt-3 border-t border-[#171A19]/10 font-mono text-xs">
                <div>
                  <span className="text-[#555A57] block">Completed</span>
                  <span>{selectedCert.date}</span>
                </div>
                {selectedCert.certificateNo && (
                  <div>
                    <span className="text-[#555A57] block">Certificate No.</span>
                    <span className="break-all">{selectedCert.certificateNo}</span>
                  </div>
                )}
              </div>
              {selectedCert.verificationUrl && (
                <a
                  href={selectedCert.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#171A19] text-[#F4F1E8] hover:bg-[#D98262] hover:text-[#171A19] font-mono text-xs transition-colors"
                >
                  Verify Credential <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Subtle Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 px-4 py-3 bg-[#F4F1E8] text-[#171A19] border border-[#171A19]/20 font-mono text-xs shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
}