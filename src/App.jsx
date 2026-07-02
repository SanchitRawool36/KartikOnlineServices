import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FileText, ShieldCheck, Zap, HeartHandshake, Phone, ArrowRight, Check,
  Clock, Sun, Moon, Sparkles, Award, ExternalLink,
  ChevronDown, CheckCircle, MapPin, Building, FileSpreadsheet, Scale, Menu, X, Mail
} from 'lucide-react';

const WA_LINK = 'https://wa.me/919823222542';

// Categorized Services Data - Structured for 3-column layout
const SERVICES_DATA = {
  document: {
    title: "Document Services",
    titleMarathi: "डॉक्युमेंट सेवा",
    icon: FileText,
    color: "from-blue-500/20 to-indigo-500/20 text-blue-500 dark:text-blue-400",
    items: [
      { name: "Xerox (Photocopy)", nameMarathi: "झेरॉक्स", desc: "High-quality photocopy services." },
      { name: "Lamination", nameMarathi: "लॅमिनेशन", desc: "Protective lamination for documents." },
      { name: "Color Print", nameMarathi: "कलर प्रिंट", desc: "Vibrant color printing solutions." },
      { name: "All types of Photo Printing", nameMarathi: "सर्व प्रकारचे फोटो प्रिंट", desc: "All types of digital photo prints." },
      { name: "Biodata / Resume Creation", nameMarathi: "बायोडेटा", desc: "Professional biodata and resume creation." },
      { name: "Gazette Notification", nameMarathi: "गॅझेट", desc: "Name change and official gazette support." }
    ]
  },
  online: {
    title: "Online Services",
    titleMarathi: "ऑनलाईन सेवा",
    icon: Building,
    color: "from-emerald-500/20 to-teal-500/20 text-emerald-500 dark:text-emerald-400",
    items: [
      { name: "All PF related works", nameMarathi: "PF ची सर्व कामे", desc: "Provident Fund withdrawals and updates." },
      { name: "Voter ID Card", nameMarathi: "मतदान कार्ड", desc: "New registration and corrections." },
      { name: "e-Shram Card", nameMarathi: "ई-श्रम कार्ड", desc: "Labor card registration for workers." },
      { name: "Ayushman Card", nameMarathi: "आयुष्मान कार्ड", desc: "Health insurance card assistance." },
      { name: "Pan Card / Passport", nameMarathi: "पॅनकार्ड / पासपोर्ट", desc: "New applications and corrections." },
      { name: "Police Verification", nameMarathi: "पोलिस व्हेरिफिकेशन", desc: "Official character and background checks." },
      { name: "ITR Filing", nameMarathi: "ITR फाईल", desc: "Income Tax Return filing services." },
      { name: "GST Registration", nameMarathi: "GST रजिस्ट्रेशन", desc: "Tax identification for businesses." },
      { name: "Udyog Aadhaar", nameMarathi: "उद्योग आधार", desc: "MSME business registration." },
      { name: "Income Certificate", nameMarathi: "उत्पन्नाचा दाखला", desc: "Official proof of annual income." },
      { name: "Age, Nationality & Domicile", nameMarathi: "वय अधिवास दाखला", desc: "Nationality and residence proof." },
      { name: "7/12 & 8A (Land Records)", nameMarathi: "७/१२, ८ अ", desc: "Land records and extracts." },
      { name: "Marathi & English Typing", nameMarathi: "मराठी, इंग्रजी टायपिंग", desc: "Marathi and English document typing." },
      { name: "Driving License", nameMarathi: "ड्रायव्हिंग लायसन्स", desc: "Application support for licenses." },
      { name: "Food License (FSSAI)", nameMarathi: "फूड लायसन्स", desc: "FSSAI registration and license." },
      { name: "FASTag Recharge", nameMarathi: "फास्टॅग रिचार्ज", desc: "Instant vehicle toll recharges." }
    ]
  },
  rto: {
    title: "Authorised RTO Services",
    titleMarathi: "Authorised RTO सेवा",
    icon: ShieldCheck,
    color: "from-amber-500/20 to-orange-500/20 text-amber-500 dark:text-amber-400",
    items: [
      { name: "Duplicate RC", nameMarathi: "डुप्लिकेट RC", desc: "Registration certificate replacement." },
      { name: "Change of Address in RC", nameMarathi: "चेंज ऑफ ॲड्रेस इन RC", desc: "Update address in vehicle registration." },
      { name: "All Vehicle Insurance and Fitness", nameMarathi: "ऑल व्हेहीकल इन्शुरन्स ॲन्ड फिटनेस", desc: "Vehicle insurance and fitness renewal." },
      { name: "Duplicate License / DL Renewal", nameMarathi: "डुप्लिकेट लायसन्स DL रिनिवल", desc: "DL replacement and renewal." },
      { name: "DL Extract", nameMarathi: "DL एक्स्ट्रॅक्ट", desc: "Official driving license history." },
      { name: "Learning License", nameMarathi: "लर्निंग लायसन्स", desc: "Fresh learner license applications." },
      { name: "Two & Four Wheeler License", nameMarathi: "टू ॲन्ड फोरव्हिलर लायसन्स", desc: "Permanent license for motor vehicles." },
      { name: "Heavy & Batch License", nameMarathi: "हेव्ही ॲन्ड बॅच लायसन्स", desc: "Commercial vehicle license support." },
      { name: "First Aid & Conductor License", nameMarathi: "फर्स्ट एड ॲन्ड कंडक्टर लायसन्स", desc: "Conductor and first aid certificates." },
      { name: "Change of Name & Address in DL", nameMarathi: "चेंज ऑफ नेम ॲन्ड ॲड्रेस इन DL", desc: "Update details in driving license." },
      { name: "Vehicle Ownership Transfer", nameMarathi: "व्हेहीकल ओनरशिप ट्रान्सफर", desc: "Vehicle name transfer assistance." }
    ]
  }
};

const ADDITIONAL_SERVICES = [
  { 
    title: "Vehicle Insurance", 
    titleMarathi: "इन्शुरन्स", 
    desc: "Insurance policies for all types of vehicles can be issued here.",
    descMarathi: "सर्व प्रकारच्या गाड्यांचे इन्शुरन्स काढून मिळतील.",
    icon: ShieldCheck
  },
  { 
    title: "Travel Booking", 
    titleMarathi: "ट्रॅव्हल बुकिंग", 
    desc: "Flight, Bus, and Train Ticket Booking.",
    descMarathi: "विमान, बस, ट्रेन तिकीट बुकिंग",
    icon: MapPin
  },
  { 
    title: "Car Rental", 
    titleMarathi: "कार रेंट", 
    desc: "Four-wheeler vehicles (cars) are available for rent with a driver.",
    descMarathi: "फोर व्हिलर गाड्या ड्रायव्हर सहित भाड्याने मिळतील.",
    icon: Building
  }
];

const PARTNERS = ["Digipay", "IRCTC", "Digital India", "CSC"];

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

// Service Item Component
function ServiceItem({ item, color }) {
  const colorClasses = {
    blue: "hover:bg-blue-500/5 hover:border-blue-500/20 dark:hover:bg-blue-500/10",
    emerald: "hover:bg-emerald-500/5 hover:border-emerald-500/20 dark:hover:bg-emerald-500/10",
    amber: "hover:bg-amber-500/5 hover:border-amber-500/20 dark:hover:bg-amber-500/10"
  };

  const textColors = {
    blue: "group-hover:text-blue-600 dark:group-hover:text-blue-400",
    emerald: "group-hover:text-emerald-600 dark:group-hover:text-emerald-400",
    amber: "group-hover:text-amber-600 dark:group-hover:text-amber-400"
  };

  return (
    <a 
      href={`${WA_LINK}?text=${encodeURIComponent(`Hello, I want assistance with: ${item.name}`)}`}
      target="_blank" 
      rel="noopener noreferrer"
      className={`block p-4 rounded-2xl bg-white dark:bg-slate-900/40 border border-slate-200/60 dark:border-slate-800/40 transition-all group cursor-pointer shadow-sm hover:shadow-md ${colorClasses[color]}`}
    >
      <div className="flex justify-between items-center gap-4">
        <div className="flex-1">
          <h4 className={`font-bold text-sm text-slate-900 dark:text-slate-100 transition-colors ${textColors[color]}`}>
            {item.name}
          </h4>
          <p className="text-[10px] text-slate-400 font-bold uppercase mt-0.5 tracking-tight">{item.nameMarathi}</p>
        </div>
        <div className="w-6 h-6 rounded-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-300 group-hover:bg-primary group-hover:text-white transition-all">
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </div>
      </div>
    </a>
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
              <span className="block text-slate-400 text-[10px] font-bold uppercase tracking-wider">
                कार्तिक ऑनलाईन सर्व्हिसेस
              </span>
            </div>
          </a>

          {/* Partner Logos Strip - Desktop */}
          <div className="hidden lg:flex items-center gap-6 px-6 border-l border-slate-200 dark:border-slate-800 ml-6">
            <div className="flex items-center gap-4 opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500">
              {PARTNERS.map((p, i) => (
                <div key={i} className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-tighter">
                  {p}
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3 ml-auto">
            {/* Desktop Navigation Links */}
            <div className="hidden xl:flex items-center gap-1 mr-4">
              <a href="#" className="px-4 py-2 rounded-lg font-bold text-sm hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-300 transition-all">Home</a>
              <a href="#services" className="px-4 py-2 rounded-lg font-bold text-sm hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-300 transition-all">Services</a>
              <a href="#why" className="px-4 py-2 rounded-lg font-bold text-sm hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-300 transition-all">Why Choose Us</a>
              <a href="#contact" className="px-4 py-2 rounded-lg font-bold text-sm hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-300 transition-all">Contact</a>
            </div>

            {/* Aaple Sarkar Badge */}
            <div className="hidden sm:block">
              <div className="h-10 px-3 rounded-xl bg-orange-500/5 dark:bg-orange-500/10 border border-orange-500/20 flex flex-col items-center justify-center text-[10px] font-bold text-primary text-center leading-tight">
                <span>आपले सरकार</span>
                <span className="opacity-70 text-[8px]">Online Services</span>
              </div>
            </div>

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
              className="hidden md:flex px-5 py-2.5 rounded-xl bg-success hover:bg-success-dark font-bold text-white text-sm items-center gap-2 shadow-lg shadow-success/15 hover:shadow-success/30 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <Phone className="w-4 h-4 fill-white" />
              Chat Now
            </a>

            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="xl:hidden p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300"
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

      {/* HERO SECTION */}
      <header className="pt-16 pb-20 lg:pt-24 lg:pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          <div className="lg:col-span-7 space-y-8 text-left">
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex flex-wrap gap-3"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-light dark:glass-dark text-primary dark:text-primary font-bold text-xs uppercase tracking-wider">
                <Zap className="w-4 h-4" /> वेगवान सेवा (Fast Service)
              </div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-light dark:glass-dark text-primary dark:text-primary font-bold text-xs uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4" /> विश्वासार्ह सेवा (Trustworthy Service)
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-4"
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-950 dark:text-white leading-tight sm:leading-[1.15]">
                कार्तिक ऑनलाईन <span className="bg-gradient-to-r from-primary to-orange-500 bg-clip-text text-transparent">सर्व्हिसेस</span>
              </h1>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-600 dark:text-slate-400">
                Kartik Online Services
              </h2>
              <p className="text-base sm:text-lg text-slate-500 dark:text-slate-400 max-w-2xl leading-relaxed italic">
                "ग्राहक समाधान हिच आमची ओळख" <br/>
                <span className="not-italic text-sm opacity-80">(Customer satisfaction is our true identity)</span>
              </p>
              <p className="text-base sm:text-lg text-slate-500 dark:text-slate-400 max-w-2xl leading-relaxed">
                Expert assistance for all government documents, RTO services, registrations, and travel bookings. Experience stress-free digital services from the comfort of your home.
              </p>
            </motion.div>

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

          {/* Right Column: Portal Illustration */}
          <div className="lg:col-span-5 flex justify-center relative">
            <div className="absolute w-72 h-72 rounded-full bg-gradient-to-tr from-primary/20 to-orange-500/10 blur-[60px] top-[10%] left-[10%] z-0" />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="w-full max-w-[420px] relative z-10 glass-card-light dark:glass-card-dark rounded-3xl p-6 sm:p-8 border border-white/20 dark:border-white/5 shadow-2xl"
            >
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

              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-orange-500/5 dark:bg-orange-500/10 border border-orange-500/10 flex items-center gap-3">
                  <FileText className="w-5 h-5 text-primary flex-shrink-0" />
                  <div className="text-left">
                    <span className="block text-xs font-bold text-slate-800 dark:text-slate-100">Document Validation</span>
                    <span className="block text-[10px] text-slate-400 font-medium">Thorough data review</span>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-indigo-500/5 dark:bg-indigo-500/10 border border-indigo-500/10 flex items-center gap-3">
                  <ShieldCheck className="w-5 h-5 text-indigo-500 flex-shrink-0" />
                  <div className="text-left">
                    <span className="block text-xs font-bold text-slate-800 dark:text-slate-100">CORS & Data Safety</span>
                    <span className="block text-[10px] text-slate-400 font-medium">Secure transmissions</span>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-emerald-500/5 dark:bg-emerald-500/10 border border-emerald-500/10 flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                  <div className="text-left">
                    <span className="block text-xs font-bold text-slate-800 dark:text-slate-100">Direct Process</span>
                    <span className="block text-[10px] text-slate-400 font-medium">No middle-man delays</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="p-4 rounded-xl bg-slate-100/50 dark:bg-slate-900/30 border border-slate-200/40 dark:border-slate-800/30">
                  <span className="block text-primary text-xl font-extrabold">100%</span>
                  <span className="block text-slate-400 text-[10px] font-bold uppercase tracking-tight">Trustworthy</span>
                </div>
                <div className="p-4 rounded-xl bg-slate-100/50 dark:bg-slate-900/30 border border-slate-200/40 dark:border-slate-800/30">
                  <span className="block text-primary text-xl font-extrabold">Fast</span>
                  <span className="block text-slate-400 text-[10px] font-bold uppercase tracking-tight">Processing</span>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </header>

      {/* STATISTICS BAR */}
      <section className="py-12 bg-white dark:bg-[#090d16] border-y border-slate-200/50 dark:border-slate-900 relative z-10 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { num: "500+", lbl: "Happy Customers Served", desc: "Trusted assistance center", icon: HeartHandshake },
              { num: "50+", lbl: "Services Available", desc: "Complete online solutions", icon: FileText },
              { num: "Fast", lbl: "Processing Speed", desc: "No wasted offline queue time", icon: Zap },
              { num: "Secure", lbl: "Document Assistance", desc: "Expert checks on files", icon: ShieldCheck }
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

      {/* SERVICES SECTION - NEW 3 COLUMN LAYOUT */}
      <section id="services" className="py-24 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center space-y-4 mb-16">
          <span className="text-primary dark:text-primary text-xs font-extrabold tracking-widest uppercase py-1 px-3.5 rounded-full bg-primary/10 inline-block">
            Our Digital Solutions
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-950 dark:text-white">
            Available Online Services
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Left Column: Document Services */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-6 p-5 rounded-2xl bg-blue-500/5 border border-blue-500/10">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-xl text-slate-900 dark:text-white">{SERVICES_DATA.document.title}</h3>
                <p className="text-[10px] text-blue-500 font-bold uppercase tracking-widest leading-none mt-1">{SERVICES_DATA.document.titleMarathi}</p>
              </div>
            </div>
            <div className="grid gap-3">
              {SERVICES_DATA.document.items.map((item, i) => (
                <ServiceItem key={i} item={item} color="blue" />
              ))}
            </div>
          </div>

          {/* Center Column: Online Services (Highlighted) */}
          <div className="space-y-6 md:scale-105 z-20">
            <div className="flex items-center gap-3 mb-6 p-5 rounded-2xl bg-emerald-500/10 border-2 border-emerald-500/20 shadow-xl shadow-emerald-500/5">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
                <Building className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-xl text-slate-900 dark:text-white">{SERVICES_DATA.online.title}</h3>
                <p className="text-[10px] text-emerald-500 font-bold uppercase tracking-widest leading-none mt-1">{SERVICES_DATA.online.titleMarathi}</p>
              </div>
            </div>
            <div className="grid gap-3 max-h-[1100px] overflow-y-auto pr-1 scrollbar-hidden">
              {SERVICES_DATA.online.items.map((item, i) => (
                <ServiceItem key={i} item={item} color="emerald" />
              ))}
            </div>
          </div>

          {/* Right Column: Authorised RTO Services */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-6 p-5 rounded-2xl bg-amber-500/5 border border-amber-500/10">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-xl text-slate-900 dark:text-white">{SERVICES_DATA.rto.title}</h3>
                <p className="text-[10px] text-amber-500 font-bold uppercase tracking-widest leading-none mt-1">{SERVICES_DATA.rto.titleMarathi}</p>
              </div>
            </div>
            <div className="grid gap-3">
              {SERVICES_DATA.rto.items.map((item, i) => (
                <ServiceItem key={i} item={item} color="amber" />
              ))}
            </div>
          </div>

        </div>

        {/* Bottom Strips for Additional Services */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6">
          {ADDITIONAL_SERVICES.map((service, idx) => {
            const Icon = service.icon;
            return (
              <motion.div 
                key={idx}
                whileHover={{ y: -5 }}
                className="bg-white dark:bg-slate-900/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-start gap-4 shadow-sm hover:shadow-lg transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-extrabold text-lg text-slate-900 dark:text-white leading-tight">{service.title}</h4>
                  <p className="text-[10px] text-primary font-bold uppercase mb-2 leading-none mt-1">{service.titleMarathi}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-snug">{service.desc}</p>
                  <p className="text-[10px] text-slate-400 mt-1 italic font-medium">{service.descMarathi}</p>
                </div>
              </motion.div>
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
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Fast Service",
                titleMarathi: "वेगवान सेवा",
                desc: "Your files are prepared and submitted immediately without bureaucratic loops.",
                icon: Zap,
                badge: "Express Speed"
              },
              {
                title: "Trustworthy Service",
                titleMarathi: "विश्वासार्ह सेवा",
                desc: "Expert assistance guiding you end-to-end with thorough document pre-checks.",
                icon: ShieldCheck,
                badge: "100% Secure"
              },
              {
                title: "Customer Satisfaction",
                titleMarathi: "ग्राहक समाधान",
                desc: "Our true identity lies in your satisfaction and successful documentation.",
                icon: HeartHandshake,
                badge: "High Support"
              }
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <ScrollReveal key={idx} delay={idx * 0.1}>
                  <div className="bg-slate-50 dark:bg-[#121824] rounded-2xl p-8 border border-slate-200/60 dark:border-slate-800/40 hover:border-primary/20 dark:hover:border-primary/20 shadow-md hover:shadow-lg transition-all flex flex-col justify-between h-full">
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                          <Icon className="w-6 h-6" />
                        </div>
                        <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 bg-slate-200/30 dark:bg-slate-800/60 px-2.5 py-1 rounded-full">
                          {item.badge}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-slate-950 dark:text-white">
                        {item.title} <br/>
                        <span className="text-sm opacity-60">{item.titleMarathi}</span>
                      </h3>
                      <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <span className="text-primary text-xs font-extrabold tracking-widest uppercase py-1 px-3.5 rounded-full bg-primary/10 inline-block mb-4">
          Seamless Workflow
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white mb-16">
          How It Works in 4 Steps
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { step: "01", title: "Select Service", desc: "Choose what you need from our catalog." },
            { step: "02", title: "WhatsApp Us", desc: "Tap the button to start a secure chat." },
            { step: "03", title: "Send Docs", desc: "Securely send photocopies over WhatsApp." },
            { step: "04", title: "Relax", desc: "We track and process everything for you." }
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

      {/* CONTACT SECTION */}
      <section id="contact" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-5xl mx-auto space-y-12">
          
          <div className="text-center space-y-4">
            <span className="text-primary text-xs font-extrabold tracking-widest uppercase py-1 px-3.5 rounded-full bg-primary/10 inline-block">
              Immediate Response
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white">
              Get in Touch
            </h2>
          </div>

          <ScrollReveal>
            <div className="bg-white dark:bg-[#121824] rounded-3xl p-6 sm:p-10 border border-slate-200/60 dark:border-slate-800/40 space-y-10 shadow-xl">
              <h3 className="font-extrabold text-xl text-slate-950 dark:text-white pb-4 border-b border-slate-100 dark:border-slate-800/50 text-center">
                Contact & Office Details
              </h3>

              <div className="grid md:grid-cols-2 gap-10">
                <div className="space-y-8">
                  <div className="flex gap-5 items-start">
                    <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center flex-shrink-0 border border-primary/10">
                      <CheckCircle className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="block text-slate-400 text-[10px] font-bold uppercase tracking-wider">Proprietor / Owner</span>
                      <strong className="text-lg text-slate-900 dark:text-white font-extrabold">Sagar Govekar</strong>
                      <p className="text-xs text-slate-400 font-bold mt-0.5 italic">सागर गोवेकर</p>
                    </div>
                  </div>

                  <div className="flex gap-5 items-start">
                    <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center flex-shrink-0 border border-primary/10">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="block text-slate-400 text-[10px] font-bold uppercase tracking-wider">Phone & WhatsApp</span>
                      <div className="space-y-1 mt-1">
                        <a href="tel:+919823222542" className="block text-base text-slate-900 dark:text-white font-extrabold hover:text-primary transition-colors">+91 98232 22542</a>
                        <a href="tel:+917588758885" className="block text-base text-slate-900 dark:text-white font-extrabold hover:text-primary transition-colors">+91 75887 58885</a>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-8">
                  <div className="flex gap-5 items-start">
                    <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center flex-shrink-0 border border-primary/10">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="block text-slate-400 text-[10px] font-bold uppercase tracking-wider">Address / Location</span>
                      <strong className="text-lg text-slate-900 dark:text-white font-extrabold">Kolgaon, Bhomwadi</strong>
                      <p className="text-xs text-slate-400 font-bold mt-0.5 italic">कोलगाव, भोमवाडी</p>
                    </div>
                  </div>

                  <div className="flex gap-5 items-start">
                    <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center flex-shrink-0 border border-primary/10">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="block text-slate-400 text-[10px] font-bold uppercase tracking-wider">Email Address</span>
                      <a href="mailto:kartikonlineservices1@gmail.com" className="text-base text-slate-900 dark:text-white font-extrabold hover:text-primary transition-colors break-all">
                        kartikonlineservices1@gmail.com
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-6">
                <a 
                  href={WA_LINK} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full py-4 rounded-2xl bg-success hover:bg-success-dark font-extrabold text-white flex items-center justify-center gap-3 shadow-xl shadow-success/15 hover:shadow-success/30 hover:scale-[1.01] transition-all"
                >
                  <Phone className="w-6 h-6 fill-white" />
                  Initiate Secure Service Chat
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-950 text-slate-400 py-16 px-4 sm:px-6 lg:px-8 border-t border-white/5 transition-colors duration-300 relative z-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          
          <div className="md:col-span-2 space-y-6">
            <a href="#" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary to-orange-600 flex items-center justify-center font-extrabold text-white text-lg">K</div>
              <span className="font-extrabold text-white text-lg tracking-tight">Kartik <span className="text-primary font-medium">Services</span></span>
            </a>
            <p className="text-sm max-w-sm leading-relaxed text-slate-500 font-medium">
              A premier digital assistance hub in Kolgaon. Expert consulting for government files, RTO registrations, and online schemes with guaranteed customer satisfaction.
            </p>
            <div className="flex flex-wrap gap-2">
              {PARTNERS.map((p, i) => (
                <span key={i} className="px-2.5 py-0.5 rounded-full bg-white/5 text-[9px] font-bold uppercase tracking-widest text-slate-500">{p}</span>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-white text-xs font-bold uppercase tracking-widest text-primary">Nav</h4>
            <ul className="space-y-2.5 text-sm font-semibold">
              <li><a href="#" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-white text-xs font-bold uppercase tracking-widest text-primary">Owner</h4>
            <p className="text-sm font-medium text-slate-300">
              Sagar Govekar (Proprietor)<br />
              <span className="text-xs text-slate-500 italic">सागर गोवेकर</span><br />
              <span className="block mt-2">Kolgaon, Bhomwadi</span>
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-bold text-slate-600">
          <p>&copy; {new Date().getFullYear()} Kartik Online Services. All rights reserved.</p>
          <div className="flex items-center gap-2 text-primary">
            <CheckCircle className="w-4 h-4" />
            <span>Digital India Authorized Partner</span>
          </div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP */}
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
        <span>Chat Now</span>
      </motion.a>
    </div>
  );
}
