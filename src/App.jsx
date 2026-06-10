import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FileText, ShieldCheck, Zap, HeartHandshake, Phone, ArrowRight, Check,
  Clock, Sun, Moon, Sparkles, Award, ExternalLink,
  ChevronDown, CheckCircle, MapPin, Building, FileSpreadsheet, Scale, Menu, X
} from 'lucide-react';

const WA_LINK = 'https://wa.me/919823222542';

// Services categorized with professional styling
const SERVICES_DATA = [
  {
    category: "Document Services",
    icon: FileText,
    color: "from-blue-500/20 to-indigo-500/20 text-blue-500 dark:text-blue-400",
    items: [
      { name: "PAN Card Application", desc: "New PAN Card registration with hassle-free documentation." },
      { name: "PAN Correction", desc: "Update name, date of birth, photo or signatures in your PAN." },
      { name: "Aadhaar Assistance", desc: "Assistance for card updates, mobile linking & download." },
      { name: "Voter ID Services", desc: "New registration, corrections, address updates & digital download." },
      { name: "Passport Assistance", desc: "End-to-end guidance for fresh & renewal passport applications." }
    ]
  },
  {
    category: "Certificate Services",
    icon: Award,
    color: "from-purple-500/20 to-pink-500/20 text-purple-500 dark:text-purple-400",
    items: [
      { name: "Income Certificate", desc: "Authorized proof of annual income issued by state authorities." },
      { name: "Domicile Certificate", desc: "Official proof of permanent residence in your state." },
      { name: "Caste Certificate", desc: "Certificate verifying belonging to scheduled or backwards categories." },
      { name: "Birth Certificate", desc: "Official registration & certificate issuance of birth record." },
      { name: "Death Certificate", desc: "Official documentation & certificate support for death record." },
      { name: "Marriage Certificate", desc: "Legally recognize & register your marriage with government certificates." },
      { name: "Non-Creamy Layer Certificate", desc: "Validate income-based relaxation for reservation schemes." }
    ]
  },
  {
    category: "Vehicle Services",
    icon: ShieldCheck,
    color: "from-amber-500/20 to-orange-500/20 text-amber-500 dark:text-amber-400",
    items: [
      { name: "Learner License", desc: "Prepare & apply for legal vehicle learner permit online." },
      { name: "Driving License Renewal", desc: "Hassle-free extension of expired driving license." },
      { name: "RC Transfer", desc: "Seamless vehicle ownership name transfer assistance." },
      { name: "Vehicle NOC", desc: "No Objection Certificate processing for interstate transfers." },
      { name: "Insurance Assistance", desc: "Renew and purchase affordable 2-wheeler & 4-wheeler insurance." },
      { name: "Challan Payment", desc: "Track and clear pending traffic challan fines online." }
    ]
  },
  {
    category: "Government Schemes",
    icon: Building,
    color: "from-emerald-500/20 to-teal-500/20 text-emerald-500 dark:text-emerald-400",
    items: [
      { name: "PM Kisan", desc: "Apply for direct farmer financial support scheme of government." },
      { name: "Ayushman Bharat", desc: "Register for free comprehensive family medical health cover card." },
      { name: "Scholarship Applications", desc: "Submit application forms for minor and state student fellowships." },
      { name: "Pension Schemes", desc: "Old age, widow, and disabled pension assistance registration." },
      { name: "Government Form Assistance", desc: "Expert guidance for various state & national digital application forms." }
    ]
  },
  {
    category: "Business Services",
    icon: FileSpreadsheet,
    color: "from-rose-500/20 to-red-500/20 text-rose-500 dark:text-rose-400",
    items: [
      { name: "Udyam Registration", desc: "Official central register for MSME business identification." },
      { name: "GST Registration", desc: "Get legal tax identification number for business operations." },
      { name: "Shop Act License", desc: "Authorized local municipal license to start physical establishments." },
      { name: "MSME Registration", desc: "Avail multiple government business subsidies & benefits." }
    ]
  },
  {
    category: "Utility Services",
    icon: Scale,
    color: "from-sky-500/20 to-cyan-500/20 text-sky-500 dark:text-sky-400",
    items: [
      { name: "Electricity Bill Payment", desc: "Fast & reliable digital payment processing with quick receipts." },
      { name: "Water Bill Payment", desc: "Secure municipal and regional water utility clearings." },
      { name: "Mobile Recharge", desc: "Instant cellular plan credits for all telecom operators." },
      { name: "DTH Recharge", desc: "Quick entertainment and television plan extensions." },
      { name: "FASTag Services", desc: "Hassle-free vehicle national highway toll recharge & setup." }
    ]
  }
];

// Reusable scroll animation card wrapper
function ScrollReveal({ children, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('kos_theme');
      if (stored) return stored === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  const [activeCategory, setActiveCategory] = useState("All");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState(null);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('kos_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('kos_theme', 'light');
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 dark:bg-[#060813] dark:text-slate-200 transition-colors duration-300 relative selection:bg-primary/20 selection:text-primary">
      
      {/* Background Decorative Aura */}
      <div className="absolute top-0 left-0 right-0 h-[1000px] overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-5%] w-[50vw] h-[50vw] rounded-full bg-gradient-to-tr from-primary/10 to-orange-400/5 blur-[120px]" />
        <div className="absolute top-[25%] right-[-5%] w-[45vw] h-[45vw] rounded-full bg-gradient-to-bl from-indigo-500/10 to-purple-500/5 blur-[120px]" />
      </div>

      {/* TOP HEADER ADVERTISEMENT BAR */}
      <div className="bg-slate-950 text-slate-300 text-[11px] sm:text-xs py-2 px-4 md:sticky top-0 z-50 border-b border-white/5 backdrop-blur-md bg-slate-950/90 h-[36px] flex items-center">
        <div className="max-w-7xl mx-auto w-full flex justify-between items-center">
          <div className="flex items-center gap-4 font-semibold">
            <span className="flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-primary" />
              WhatsApp Support Available
            </span>
            <span className="hidden sm:inline text-slate-700">|</span>
            <span className="hidden sm:flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-primary" />
              Mon–Sat: 9:00 AM – 7:00 PM
            </span>
          </div>
          <div className="flex items-center gap-3 font-semibold">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-primary/20 text-primary text-[10px] font-bold tracking-wider uppercase">
              <Sparkles className="w-2.5 h-2.5" /> Fast Service
            </span>
            <span className="hidden md:inline text-slate-400">✓ Fully Verified Assistance</span>
          </div>
        </div>
      </div>

      {/* STICKY MAIN NAVIGATION */}
      <nav className="sticky top-0 md:top-[36px] z-40 bg-white/80 dark:bg-[#060813]/80 backdrop-blur-xl border-b border-slate-200/50 dark:border-slate-900/50 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex justify-between items-center">
          {/* Logo with modern branding badge style */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-primary to-orange-600 flex items-center justify-center font-extrabold text-white text-xl shadow-lg shadow-orange-500/20 group-hover:scale-105 transition-transform duration-300">
              K
            </div>
            <div className="leading-tight">
              <span className="block font-extrabold text-lg tracking-tight text-slate-950 dark:text-white group-hover:text-primary transition-colors">
                Kartik <span className="text-primary font-medium">Services</span>
              </span>
              <span className="block text-slate-400 text-[11px] font-bold uppercase tracking-wider">
                Digital Assistance Center
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-1">
            <a href="#" className="px-4 py-2 rounded-lg font-bold text-sm hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-300 transition-all">Home</a>
            <a href="#services" className="px-4 py-2 rounded-lg font-bold text-sm hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-300 transition-all">Services</a>
            <a href="#why" className="px-4 py-2 rounded-lg font-bold text-sm hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-300 transition-all">Why Choose Us</a>
            <a href="#how" className="px-4 py-2 rounded-lg font-bold text-sm hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-300 transition-all">How It Works</a>
            <a href="#contact" className="px-4 py-2 rounded-lg font-bold text-sm hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-300 transition-all">Contact</a>
          </div>

          {/* Action buttons + Dark mode toggler */}
          <div className="hidden md:flex items-center gap-4">
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 transition-all cursor-pointer overflow-hidden flex items-center justify-center"
              aria-label="Toggle Dark Mode"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={darkMode ? 'dark' : 'light'}
                  initial={{ y: -15, opacity: 0, rotate: -45 }}
                  animate={{ y: 0, opacity: 1, rotate: 0 }}
                  exit={{ y: 15, opacity: 0, rotate: 45 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center justify-center"
                >
                  {darkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-slate-700" />}
                </motion.div>
              </AnimatePresence>
            </button>

            <a 
              href={WA_LINK} 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-xl bg-success hover:bg-success-dark font-bold text-white text-sm flex items-center gap-2 shadow-lg shadow-success/15 hover:shadow-success/30 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <Phone className="w-4 h-4 fill-white" />
              Chat on WhatsApp
            </a>
          </div>

          {/* Mobile Navigation Toggler & Moon button */}
          <div className="flex items-center gap-2 md:hidden">
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 overflow-hidden flex items-center justify-center"
              aria-label="Toggle Dark Mode"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={darkMode ? 'dark' : 'light'}
                  initial={{ y: -15, opacity: 0, rotate: -45 }}
                  animate={{ y: 0, opacity: 1, rotate: 0 }}
                  exit={{ y: 15, opacity: 0, rotate: 45 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center justify-center"
                >
                  {darkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-slate-700" />}
                </motion.div>
              </AnimatePresence>
            </button>
            
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-slate-100 dark:border-slate-900 bg-white dark:bg-[#060813] px-6 py-4 space-y-3"
            >
              <a href="#" onClick={() => setIsMobileMenuOpen(false)} className="block py-2 font-semibold text-slate-700 dark:text-slate-300 hover:text-primary">Home</a>
              <a href="#services" onClick={() => setIsMobileMenuOpen(false)} className="block py-2 font-semibold text-slate-700 dark:text-slate-300 hover:text-primary">Services</a>
              <a href="#why" onClick={() => setIsMobileMenuOpen(false)} className="block py-2 font-semibold text-slate-700 dark:text-slate-300 hover:text-primary">Why Choose Us</a>
              <a href="#how" onClick={() => setIsMobileMenuOpen(false)} className="block py-2 font-semibold text-slate-700 dark:text-slate-300 hover:text-primary">How It Works</a>
              <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="block py-2 font-semibold text-slate-700 dark:text-slate-300 hover:text-primary">Contact</a>
              <div className="pt-2">
                <a 
                  href={WA_LINK} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full py-3 rounded-xl bg-success hover:bg-success-dark font-bold text-white text-center flex items-center justify-center gap-2 shadow-lg shadow-success/10"
                >
                  <Phone className="w-4 h-4 fill-white" />
                  Chat on WhatsApp
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* HERO SECTION WITH GLASSMORPHISM AND MODERN UI */}
      <header className="pt-16 pb-20 lg:pt-24 lg:pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Headline copy, bullet features & trust CTA */}
          <div className="lg:col-span-7 space-y-8 text-left">
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-light dark:glass-dark text-primary dark:text-primary font-bold text-xs uppercase tracking-wider"
            >
              <Sparkles className="w-4 h-4 animate-pulse" />
              Professional & Secure digital hub
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-4"
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-950 dark:text-white leading-tight sm:leading-[1.15]">
                Kartik <span className="bg-gradient-to-r from-primary to-orange-500 bg-clip-text text-transparent">Online Services</span>
              </h1>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-600 dark:text-slate-400">
                Your Trusted Digital Service Partner
              </h2>
              <p className="text-base sm:text-lg text-slate-500 dark:text-slate-400 max-w-2xl leading-relaxed">
                Fast, reliable, and affordable assistance for government documents, vehicle services, certificates, registrations, and online applications. Avoid queue lines and experience 100% stress-free processes from your home.
              </p>
            </motion.div>

            {/* Premium feature chips with smooth icons */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-w-xl"
            >
              {[
                "Government Certificates Assistance",
                "PAN Card Applications & Updates",
                "Vehicle Driving License Renewals",
                "Udyam & Business Registrations",
                "National & Regional Scheme Forms",
                "Instant Utility Payments Online"
              ].map((bullet, i) => (
                <div key={i} className="flex items-center gap-3 py-0.5">
                  <div className="w-5 h-5 rounded-full bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </div>
                  <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">{bullet}</span>
                </div>
              ))}
            </motion.div>

            {/* Primary & secondary premium actions */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 pt-2"
            >
              <a 
                href={WA_LINK} 
                target="_blank" 
                rel="noopener noreferrer"
                className="group px-8 py-4 rounded-2xl bg-success hover:bg-success-dark font-extrabold text-white text-base flex items-center justify-center gap-3 shadow-xl shadow-success/20 hover:shadow-success/40 hover:scale-[1.03] active:scale-[0.97] transition-all"
              >
                <Phone className="w-5 h-5 fill-white group-hover:scale-110 transition-transform" />
                Chat on WhatsApp
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="#services" 
                className="px-8 py-4 rounded-2xl bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 border-2 border-slate-200 dark:border-slate-800 hover:border-primary dark:hover:border-primary font-bold text-slate-700 dark:text-slate-300 text-base text-center transition-all"
              >
                Explore Services
              </a>
            </motion.div>

            {/* Quick trust badges */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="pt-4 flex items-center gap-6 text-slate-400 text-xs font-semibold"
            >
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-primary" />
                <span>100% Safe Handling</span>
              </div>
              <div className="w-px h-4 bg-slate-200 dark:bg-slate-800" />
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-primary" />
                <span>Verified Direct Support</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Clean Premium Mockup Portal Illustration without profile duplicates */}
          <div className="lg:col-span-5 flex justify-center relative">
            <div className="absolute w-72 h-72 rounded-full bg-gradient-to-tr from-primary/20 to-orange-500/10 blur-[60px] top-[10%] left-[10%] z-0" />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="w-full max-w-[420px] relative z-10 glass-card-light dark:glass-card-dark rounded-3xl p-6 sm:p-8 border border-white/20 dark:border-white/5"
            >
              {/* Fake browser decoration */}
              <div className="flex items-center justify-between pb-6 mb-6 border-b border-slate-200/50 dark:border-slate-800/40">
                <div className="flex gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                </div>
                <div className="text-[10px] font-bold tracking-widest text-slate-400 uppercase flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Gov Digital Hub
                </div>
              </div>

              {/* Digital stamps mock representing official work preparation */}
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-orange-500/5 dark:bg-orange-500/10 border border-orange-500/10 flex items-center gap-3">
                  <FileText className="w-5 h-5 text-primary flex-shrink-0" />
                  <div className="text-left">
                    <span className="block text-xs font-bold text-slate-800 dark:text-slate-100">Document Validation</span>
                    <span className="block text-[10px] text-slate-400 font-medium">Thorough data review before upload</span>
                  </div>
                  <span className="ml-auto w-2 h-2 rounded-full bg-primary" />
                </div>

                <div className="p-4 rounded-xl bg-indigo-500/5 dark:bg-indigo-500/10 border border-indigo-500/10 flex items-center gap-3">
                  <ShieldCheck className="w-5 h-5 text-indigo-500 flex-shrink-0" />
                  <div className="text-left">
                    <span className="block text-xs font-bold text-slate-800 dark:text-slate-100">CORS & Data Safety</span>
                    <span className="block text-[10px] text-slate-400 font-medium">Safe application transmissions</span>
                  </div>
                  <span className="ml-auto w-2 h-2 rounded-full bg-indigo-500" />
                </div>

                <div className="p-4 rounded-xl bg-emerald-500/5 dark:bg-emerald-500/10 border border-emerald-500/10 flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                  <div className="text-left">
                    <span className="block text-xs font-bold text-slate-800 dark:text-slate-100">Success Verification</span>
                    <span className="block text-[10px] text-slate-400 font-medium">High rate of application approvals</span>
                  </div>
                  <span className="ml-auto w-2 h-2 rounded-full bg-emerald-500" />
                </div>
              </div>

              {/* Instant support indicators */}
              <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="p-4 rounded-xl bg-slate-100/50 dark:bg-slate-900/30 border border-slate-200/40 dark:border-slate-800/30">
                  <span className="block text-primary text-xl font-extrabold">100%</span>
                  <span className="block text-slate-400 text-xs font-semibold">Stress-Free</span>
                </div>
                <div className="p-4 rounded-xl bg-slate-100/50 dark:bg-slate-900/30 border border-slate-200/40 dark:border-slate-800/30">
                  <span className="block text-primary text-xl font-extrabold">Direct</span>
                  <span className="block text-slate-400 text-xs font-semibold">Fast Processing</span>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </header>

      {/* DYNAMIC STATISTICS BAR WITH NEW 500+ CLIENTS REQUIREMENT */}
      <section className="py-12 bg-white dark:bg-[#090d16] border-y border-slate-200/50 dark:border-slate-900 relative z-10 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { num: "500+", lbl: "Happy Customers Served", desc: "Trusted digital assistance center", icon: HeartHandshake },
              { num: "50+", lbl: "Services Available", desc: "Complete online solutions suite", icon: FileText },
              { num: "Fast", lbl: "Processing Speed", desc: "No wasted offline queue time", icon: Zap },
              { num: "Secure", lbl: "Document Assistance", desc: "Expert checks on application files", icon: ShieldCheck }
            ].map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div key={idx} className="flex flex-col md:flex-row items-center md:items-start gap-4 text-center md:text-left">
                  <div className="w-12 h-12 rounded-xl bg-orange-500/10 text-primary flex items-center justify-center flex-shrink-0">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-3xl font-extrabold text-slate-950 dark:text-white">{stat.num}</h3>
                    <p className="text-sm font-bold text-slate-800 dark:text-slate-300">{stat.lbl}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{stat.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SERVICES SECTION WITH SCROLL REVEALS */}
      <section id="services" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center space-y-4 mb-16">
          <span className="text-primary dark:text-primary text-xs font-extrabold tracking-widest uppercase py-1 px-3.5 rounded-full bg-primary/10 inline-block">
            Our Digital Catalog
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-950 dark:text-white">
            Available Online Services
          </h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto text-base sm:text-lg">
            Avoid offices, red tape, and documents confusion. Click a service below to get instant help over WhatsApp.
          </p>

          {/* Category Filters */}
          <div className="pt-6 flex overflow-x-auto gap-2 px-4 pb-3 scrollbar-hidden max-w-4xl mx-auto justify-start md:justify-center -mx-4 md:mx-auto flex-nowrap">
            <button 
              onClick={() => setActiveCategory("All")}
              className={`whitespace-nowrap px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex-shrink-0 ${
                activeCategory === "All" 
                  ? "bg-primary text-white shadow-lg shadow-orange-500/20" 
                  : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-primary"
              }`}
            >
              All Services
            </button>
            {SERVICES_DATA.map((cat, idx) => (
              <button
                key={idx}
                onClick={() => setActiveCategory(cat.category)}
                className={`whitespace-nowrap px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex-shrink-0 ${
                  activeCategory === cat.category 
                    ? "bg-primary text-white shadow-lg shadow-orange-500/20" 
                    : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-primary"
                }`}
              >
                {cat.category}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Responsive Services Layout with scrolling upcome reveal */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-10">
          {SERVICES_DATA
            .filter(cat => activeCategory === "All" || cat.category === activeCategory)
            .map((cat, idx) => {
              const IconComp = cat.icon;
              return (
                <ScrollReveal key={idx} delay={idx % 2 * 0.1}>
                  <div className="bg-white dark:bg-[#121824] rounded-3xl p-6 sm:p-8 border border-slate-200/60 dark:border-slate-800/40 hover:border-primary/30 dark:hover:border-primary/20 shadow-lg shadow-slate-100/50 dark:shadow-none hover:shadow-xl transition-all group flex flex-col justify-between h-full">
                    <div>
                      {/* Header */}
                      <div className="flex items-center gap-4 pb-6 mb-6 border-b border-slate-100 dark:border-slate-800/50">
                        <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${cat.color} flex items-center justify-center flex-shrink-0`}>
                          <IconComp className="w-6 h-6 text-current" />
                        </div>
                        <div>
                          <h3 className="text-xl font-extrabold text-slate-950 dark:text-white group-hover:text-primary transition-colors">
                            {cat.category}
                          </h3>
                          <p className="text-xs text-slate-400 font-semibold">{cat.items.length} services ready to process</p>
                        </div>
                      </div>

                      {/* Service list items inside category */}
                      <div className="space-y-3.5">
                        {cat.items.map((item, itemIdx) => (
                          <a 
                            key={itemIdx}
                            href={`${WA_LINK}?text=${encodeURIComponent(`Hello, I want assistance with: ${item.name}`)}`}
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="block p-3 rounded-2xl bg-slate-50 dark:bg-slate-900/40 hover:bg-orange-500/5 dark:hover:bg-primary/5 border border-transparent hover:border-primary/20 dark:hover:border-primary/10 transition-all group/item cursor-pointer"
                          >
                            <div className="flex justify-between items-start gap-4">
                              <div>
                                <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100 group-hover/item:text-primary transition-colors">
                                  {item.name}
                                </h4>
                                <p className="text-xs text-slate-400 mt-0.5 font-medium leading-relaxed">
                                  {item.desc}
                                </p>
                              </div>
                              <div className="w-6 h-6 rounded-lg bg-slate-100 dark:bg-slate-800 group-hover/item:bg-primary group-hover/item:text-white flex items-center justify-center text-slate-400 transition-colors flex-shrink-0 mt-0.5">
                                <ArrowRight className="w-3.5 h-3.5" />
                              </div>
                            </div>
                          </a>
                        ))}
                      </div>
                    </div>

                    {/* WhatsApp Quick CTA per category */}
                    <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800/50 flex justify-end">
                      <a 
                        href={`${WA_LINK}?text=${encodeURIComponent(`Hello, I need services in the "${cat.category}" category.`)}`}
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-xs font-extrabold uppercase tracking-wider text-primary hover:text-primary-dark flex items-center gap-1.5 hover:underline"
                      >
                        Process on WhatsApp
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
        </div>
      </section>

      {/* WHY CHOOSE US SECTION */}
      <section id="why" className="py-24 bg-white dark:bg-[#090d16] transition-colors duration-300 border-y border-slate-100 dark:border-slate-900 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <span className="text-primary text-xs font-extrabold tracking-widest uppercase py-1 px-3.5 rounded-full bg-primary/10 inline-block">
              Trusted Service Standards
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white">
              Why Choose Kartik Online Services?
            </h2>
            <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto text-base sm:text-lg">
              We focus on delivering high-end support for digital and government files with maximum responsiveness and transparency.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Fast Processing",
                desc: "Your files are prepared, analyzed & submitted immediately. No bureaucratic waiting loops.",
                icon: Zap,
                badge: "Express Speed"
              },
              {
                title: "Trusted Service",
                desc: "Expert assistance guiding you end-to-end with thorough document pre-checks before final uploads.",
                icon: ShieldCheck,
                badge: "100% Secure"
              },
              {
                title: "Affordable Charges",
                desc: "Premium assistance at standard, highly transparent fees. Absolute clarity with zero hidden expenses.",
                icon: FileText,
                badge: "Standard Rates"
              },
              {
                title: "Customer Support",
                desc: "Skip long support lines. Initiate instant chat sessions and get regular approvals update directly.",
                icon: HeartHandshake,
                badge: "Help Available"
              },
              {
                title: "Accurate Documentation",
                desc: "Minimize form rejection rates. Thorough checks of names, spellings and uploads before sending.",
                icon: CheckCircle,
                badge: "High Approvals"
              },
              {
                title: "Reliable Assistance",
                desc: "We help you select correct schemes, fill official templates, and verify physical outcomes.",
                icon: Award,
                badge: "Full Support"
              }
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <ScrollReveal key={idx} delay={idx % 3 * 0.1}>
                  <div className="bg-slate-50 dark:bg-[#121824] rounded-2xl p-6 sm:p-8 border border-slate-200/60 dark:border-slate-800/40 hover:border-primary/20 dark:hover:border-primary/20 shadow-md hover:shadow-lg transition-all flex flex-col justify-between h-full">
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                          <Icon className="w-6 h-6" />
                        </div>
                        <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 bg-slate-200/30 dark:bg-slate-800/60 px-2.5 py-1 rounded-full">
                          {item.badge}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-slate-950 dark:text-white">{item.title}</h3>
                      <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS SECTION */}
      <section id="how" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center space-y-4 mb-16">
          <span className="text-primary text-xs font-extrabold tracking-widest uppercase py-1 px-3.5 rounded-full bg-primary/10 inline-block">
            Seamless Workflow
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white">
            How It Works in 4 Steps
          </h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto text-base">
            No complex signups or backend logins. Get your work done directly and securely over simple chats.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          <div className="hidden lg:block absolute top-[44px] left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-orange-100 via-primary/30 to-orange-100 dark:from-slate-900 dark:via-primary/20 dark:to-slate-900 z-0" />

          {[
            {
              step: "01",
              title: "Choose Your Service",
              desc: "Browse our exhaustive service catalog and choose what file you need to prepare."
            },
            {
              step: "02",
              title: "Contact on WhatsApp",
              desc: "Tap our quick-chat buttons to instantly initiate a secure session with us."
            },
            {
              step: "03",
              title: "Submit Documents",
              desc: "Securely send photocopies or digital forms over WhatsApp for expert validation."
            },
            {
              step: "04",
              title: "Get Your Work Done",
              desc: "Relax. We submit, track, process, and send official digital documents directly to you."
            }
          ].map((item, idx) => (
            <ScrollReveal key={idx} delay={idx * 0.1}>
              <div className="relative z-10 bg-white dark:bg-[#121824] rounded-2xl p-6 border border-slate-200/60 dark:border-slate-800/40 text-center space-y-4 shadow-sm h-full">
                <div className="w-14 h-14 rounded-full bg-primary/10 text-primary font-extrabold text-lg flex items-center justify-center mx-auto border-2 border-white dark:border-[#060813] shadow-md">
                  {item.step}
                </div>
                <h3 className="font-bold text-slate-950 dark:text-white text-base">{item.title}</h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-medium">{item.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* CONTACT & GET IN TOUCH SECTION */}
      <section id="contact" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto space-y-12">
          
          <div className="text-center space-y-4">
            <span className="text-primary text-xs font-extrabold tracking-widest uppercase py-1 px-3.5 rounded-full bg-primary/10 inline-block">
              Immediate Response
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white">
              Get in Touch
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-base max-w-lg mx-auto">
              Ready to skip queue lines? Initiate a secure digital document assistance session right now.
            </p>
          </div>

          {/* Quick Contact Box - Clean and focused solely on Owner Sagar Govekar */}
          <ScrollReveal>
            <div className="bg-white dark:bg-[#121824] rounded-3xl p-6 sm:p-10 border border-slate-200/60 dark:border-slate-800/40 space-y-8 shadow-xl">
              <h3 className="font-extrabold text-xl text-slate-950 dark:text-white pb-4 border-b border-slate-100 dark:border-slate-800/50 text-center">
                Contact & Office Details
              </h3>

              <div className="grid sm:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div className="flex gap-4 items-start">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-slate-400 text-[10px] font-bold uppercase tracking-wider">Contact Person</span>
                      <strong className="text-base text-slate-900 dark:text-white">Sagar Govekar</strong>
                      <span className="block text-xs text-slate-400">Owner & Administrator</span>
                    </div>
                  </div>

                  <div className="flex gap-4 items-start">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-slate-400 text-[10px] font-bold uppercase tracking-wider">Phone & WhatsApp</span>
                      <strong className="text-base text-slate-900 dark:text-white">
                        <a href="tel:+919823222542" className="hover:text-primary transition-colors">+91 98232 22542</a>
                      </strong>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <a 
                    href="https://maps.app.goo.gl/ePjXM3G7u2ErqwQU9"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex gap-4 items-start group/loc hover:text-primary transition-colors"
                  >
                    <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center flex-shrink-0 group-hover/loc:bg-primary group-hover/loc:text-white transition-all">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-slate-400 text-[10px] font-bold uppercase tracking-wider">Location Support</span>
                      <strong className="text-base text-slate-900 dark:text-white group-hover/loc:text-primary transition-colors flex items-center gap-1">
                        Sawantwadi, Sindhudurg
                        <ExternalLink className="w-3.5 h-3.5" />
                      </strong>
                      <span className="block text-xs text-slate-400">Click to view on Google Maps</span>
                    </div>
                  </a>

                  <div className="flex gap-4 items-start">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-slate-400 text-[10px] font-bold uppercase tracking-wider">Working Hours</span>
                      <strong className="text-base text-slate-900 dark:text-white">Monday – Saturday</strong>
                      <span className="block text-xs text-slate-400">9:00 AM – 7:00 PM IST</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row gap-4">
                <a 
                  href={WA_LINK} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex-1 py-4 rounded-2xl bg-success hover:bg-success-dark font-extrabold text-white flex items-center justify-center gap-2.5 shadow-xl shadow-success/15 hover:shadow-success/30 hover:scale-[1.01] transition-all"
                >
                  <Phone className="w-5 h-5 fill-white" />
                  Chat on WhatsApp Now
                </a>
              </div>
            </div>
          </ScrollReveal>

          {/* Simple FAQ Dropdown inside Contact Area */}
          <div className="max-w-2xl mx-auto space-y-3 pt-6 border-t border-slate-200/50 dark:border-slate-800/50">
            <span className="block text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-2 text-center">Frequently Asked Questions</span>
            {[
              { q: "Is a physical center visit required?", a: "No, most documents and applications are processed 100% online through WhatsApp safely and securely." },
              { q: "What is the fee structure?", a: "Extremely nominal fees tailored to the specific service. Standard flat upfront pricing with absolutely zero hidden costs." }
            ].map((faq, i) => (
              <div key={i} className="border border-slate-200/50 dark:border-slate-800/50 rounded-xl overflow-hidden bg-white dark:bg-[#121824]">
                <button 
                  onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                  className="w-full text-left p-4 flex justify-between items-center text-sm font-bold text-slate-800 dark:text-slate-200 hover:text-primary transition-colors cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${activeFaq === i ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {activeFaq === i && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="p-4 bg-slate-50 dark:bg-slate-900/10 text-xs text-slate-400 font-semibold border-t border-slate-100 dark:border-slate-800/20 leading-relaxed"
                    >
                      {faq.a}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* FOOTER SECTION */}
      <footer className="bg-slate-950 text-slate-400 py-16 px-4 sm:px-6 lg:px-8 border-t border-white/5 transition-colors duration-300 relative z-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
          
          {/* Col 1 Brand column */}
          <div className="md:col-span-2 space-y-4">
            <a href="#" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary to-orange-600 flex items-center justify-center font-extrabold text-white text-lg shadow-md shadow-orange-500/10">
                K
              </div>
              <span className="font-extrabold text-white text-lg tracking-tight">
                Kartik <span className="text-primary font-medium">Services</span>
              </span>
            </a>
            <p className="text-sm max-w-sm leading-relaxed text-slate-500 font-medium">
              Stunning modern digital services consultant center. We help you securely apply for state and national registrations, certificates, and online applications with zero queues.
            </p>
          </div>

          {/* Col 2 Quick Links */}
          <div className="space-y-4">
            <h4 className="text-white text-xs font-bold uppercase tracking-widest text-primary">Quick Navigation</h4>
            <ul className="space-y-2.5 text-sm font-semibold">
              <li><a href="#" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
              <li><a href="#why" className="hover:text-white transition-colors">Why Choose Us</a></li>
              <li><a href="#how" className="hover:text-white transition-colors">How It Works</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Col 3 Info Contacts */}
          <div className="space-y-4">
            <h4 className="text-white text-xs font-bold uppercase tracking-widest text-primary">Contact & Location</h4>
            <p className="text-sm font-medium">
              Sagar Govekar<br />
              Phone & WA: +91 98232 22542<br />
              <a 
                href="https://maps.app.goo.gl/ePjXM3G7u2ErqwQU9" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="hover:text-primary transition-colors flex items-center gap-1 mt-1"
              >
                Sawantwadi, Sindhudurg
                <ExternalLink className="w-3.5 h-3.5 inline" />
              </a>
            </p>
          </div>
        </div>

        {/* Footer bottom divider and copy status */}
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-bold text-slate-600">
          <p>&copy; {new Date().getFullYear()} Kartik Online Services. All rights reserved.</p>
          <div className="flex items-center gap-2 text-primary">
            <CheckCircle className="w-4 h-4" />
            <span>Premium Government Digital Service Gateway</span>
          </div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP BUTTON */}
      <motion.a 
        href={WA_LINK} 
        target="_blank" 
        rel="noopener noreferrer"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 z-50 px-5 py-3.5 rounded-full bg-success text-white font-extrabold text-sm flex items-center gap-2.5 shadow-2xl shadow-success/40 hover:bg-success-dark transition-all duration-300"
      >
        <Phone className="w-4.5 h-4.5 fill-white" />
        <span>Chat on WhatsApp</span>
      </motion.a>
    </div>
  );
}