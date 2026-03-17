/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, useInView } from 'motion/react';
import { 
  Dumbbell, 
  Waves, 
  Users, 
  Wind, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  ChevronRight, 
  ChevronLeft,
  Menu, 
  X, 
  Star, 
  ShieldCheck, 
  Award,
  ArrowRight
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Palestra', href: '#gym' },
    { name: 'Boxe', href: '#boxing' },
    { name: 'Piscine', href: '#pools' },
    { name: 'Corsi', href: '#classes' },
    { name: 'Wellness', href: '#wellness' },
    { name: 'Contatti', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-white/95 backdrop-blur-lg border-b border-charcoal/10 py-4' : 'bg-transparent py-8'}`}>
      <div className={`w-full text-center py-1 px-4 ${isScrolled ? 'bg-gold/10 border-b border-gold/20' : 'bg-black/40'}`}>
        <p className="text-gold text-[10px] uppercase tracking-widest">⚠ Sito web fittizio — creato a scopo dimostrativo. Tutti i contenuti sono immaginari.</p>
      </div>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.a
          href="#"
          className="text-2xl font-serif font-bold tracking-tighter flex items-center gap-2"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <span className="text-gold">ELITE</span>
          <span className={`hidden sm:inline transition-colors duration-500 ${isScrolled ? 'text-charcoal' : 'text-white'}`}>FITNESS</span>
        </motion.a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              className={`text-sm uppercase tracking-widest hover:text-gold transition-colors duration-500 ${isScrolled ? 'text-charcoal' : 'text-white'}`}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              {link.name}
            </motion.a>
          ))}
          <motion.button
            className="px-6 py-2 border border-gold text-gold text-sm uppercase tracking-widest hover:bg-gold hover:text-white transition-all duration-300"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 }}
          >
            Prenota
          </motion.button>
        </div>

        {/* Mobile Toggle */}
        <button className={`md:hidden transition-colors duration-500 ${isScrolled ? 'text-charcoal' : 'text-white'}`} onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white/95 border-t border-charcoal/10 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-lg font-serif text-charcoal hover:text-gold transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const SectionHeading = ({ title, subtitle, light = false }) => {
  return (
    <div className="mb-16 text-center">
      <motion.span 
        className="text-gold uppercase tracking-[0.3em] text-xs font-semibold mb-4 block"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        {subtitle}
      </motion.span>
      <motion.h2
        className={`text-4xl md:text-6xl font-serif ${light ? 'text-white' : 'text-charcoal'}`}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
      >
        {title}
      </motion.h2>
      <motion.div 
        className="h-1 w-24 bg-gold mx-auto mt-6"
        initial={{ width: 0 }}
        whileInView={{ width: 96 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4, duration: 0.8 }}
      />
    </div>
  );
};

const FeatureCard = ({ icon: Icon, title, description, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay }}
    className="p-8 bg-white border border-charcoal/10 shadow-sm hover:border-gold/50 hover:shadow-md transition-all duration-500 group"
  >
    <div className="w-12 h-12 rounded-full border border-gold/40 flex items-center justify-center mb-6 group-hover:bg-gold group-hover:text-white transition-all duration-500">
      <Icon size={24} />
    </div>
    <h3 className="text-xl font-serif mb-4 text-charcoal">{title}</h3>
    <p className="text-charcoal/60 text-sm leading-relaxed">{description}</p>
  </motion.div>
);

const glitterParticles = [
  { x: 8,  y: 25, size: 12, delay: 0,    dur: 1.6 },
  { x: 15, y: 48, size: 8,  delay: 0.4,  dur: 2.1 },
  { x: 22, y: 15, size: 14, delay: 0.8,  dur: 1.8 },
  { x: 30, y: 72, size: 6,  delay: 1.2,  dur: 2.4 },
  { x: 45, y: 82, size: 7,  delay: 1.6,  dur: 2.0 },
  { x: 50, y: 8,  size: 13, delay: 0.7,  dur: 1.9 },
  { x: 62, y: 22, size: 9,  delay: 1.0,  dur: 1.7 },
  { x: 78, y: 38, size: 6,  delay: 1.4,  dur: 1.6 },
  { x: 85, y: 78, size: 8,  delay: 0.9,  dur: 2.2 },
  { x: 92, y: 18, size: 13, delay: 0.2,  dur: 1.8 },
  { x: 18, y: 88, size: 5,  delay: 1.8,  dur: 2.0 },
  { x: 73, y: 92, size: 7,  delay: 1.1,  dur: 2.4 },
  { x: 5,  y: 62, size: 10, delay: 1.5,  dur: 1.7 },
  { x: 95, y: 52, size: 9,  delay: 0.3,  dur: 2.0 },
  { x: 12, y: 5,  size: 8,  delay: 1.3,  dur: 1.6 },
  { x: 88, y: 35, size: 10, delay: 0.6,  dur: 2.3 },
  { x: 42, y: 95, size: 6,  delay: 1.7,  dur: 1.8 },
  { x: 25, y: 35, size: 9,  delay: 0.9,  dur: 2.0 },
  { x: 67, y: 12, size: 7,  delay: 1.4,  dur: 1.7 },
];

const Glitters = () => (
  <div className="absolute inset-0 z-20 pointer-events-none overflow-hidden">
    {glitterParticles.map((p, i) => (
      <span
        key={i}
        className="glitter-particle"
        style={{
          left: `${p.x}%`,
          top: `${p.y}%`,
          fontSize: `${p.size}px`,
          animationDelay: `${p.delay}s`,
          animationDuration: `${p.dur}s`,
        }}
      >
        ✦
      </span>
    ))}
  </div>
);

// --- Sections ---

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background with Parallax */}
      <motion.div 
        style={{ y: y1 }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-luxury-black z-10" />
        <div className="absolute inset-0 z-10" style={{ background: 'radial-gradient(ellipse 60% 55% at 50% 50%, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 50%, transparent 100%)' }} />
        <img 
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1920" 
          alt="Luxury Gym"
          className="w-full h-full object-cover scale-110"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="relative z-20 text-center px-6"
      >
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="pearlescent-text uppercase tracking-[0.5em] text-sm font-semibold mb-6 block"
        >
          Palermo • Lusso • Performance
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="text-6xl md:text-9xl font-serif mb-8 tracking-tighter text-white"
        >
          ELITE <span className="italic" style={{ color: '#FFD700' }}>FITNESS</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="max-w-2xl mx-auto text-lg md:text-xl text-white/80 font-light mb-12 leading-relaxed"
        >
          Oltre il semplice allenamento. Un santuario dedicato alla tua evoluzione fisica e mentale nel cuore di Palermo.
        </motion.p>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5 }}
          className="flex flex-col sm:flex-row gap-6 justify-center"
        >
          <a href="#gym" className="px-10 py-4 bg-gold text-black uppercase tracking-widest font-extrabold hover:bg-gold-light transition-all duration-300">
            Scopri il centro
          </a>
          <a href="#contact" className="px-10 py-4 glass uppercase tracking-widest font-bold hover:bg-white/10 transition-all duration-300">
            Prenota una visita
          </a>
        </motion.div>
      </motion.div>

      <Glitters />

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-widest text-white/40">Scorri</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-gold to-transparent" />
      </motion.div>
    </section>
  );
};

const Carousel = ({ images, labels }: { images: string[], labels?: string[] }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % images.length);
  const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [currentIndex]);

  return (
    <div className="relative w-full aspect-square overflow-hidden group">
      <AnimatePresence mode="wait">
        <motion.img
          key={currentIndex}
          src={images[currentIndex]}
          alt={`View ${currentIndex + 1}`}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full object-cover"
        />
      </AnimatePresence>

      <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-700" />

      {labels?.[currentIndex] && (
        <div className="absolute bottom-14 left-1/2 -translate-x-1/2 z-20 px-5 py-2 bg-black/50 border border-gold/40 backdrop-blur-sm">
          <span className="text-gold uppercase tracking-widest text-xs font-semibold">{labels[currentIndex]}</span>
        </div>
      )}

      <div className="absolute inset-0 flex items-center justify-between px-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-30">
        <button onClick={prevSlide} className="w-12 h-12 bg-white/80 backdrop-blur-sm border border-charcoal/10 rounded-full flex items-center justify-center text-charcoal hover:bg-gold hover:text-white transition-all">
          <ChevronLeft size={24} />
        </button>
        <button onClick={nextSlide} className="w-12 h-12 bg-white/80 backdrop-blur-sm border border-charcoal/10 rounded-full flex items-center justify-center text-charcoal hover:bg-gold hover:text-white transition-all">
          <ChevronRight size={24} />
        </button>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-20">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentIndex(i)}
            className={`h-1 transition-all duration-500 ${currentIndex === i ? 'w-8 bg-gold' : 'w-4 bg-white/30'}`}
          />
        ))}
      </div>
    </div>
  );
};

const GymCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const images = [
    "/Technogym_X_Sluis_Gym-169.jpg",
    "/breqcewvdpyn8hjusf8r.webp",
    "/Sluis_Gym_facilities_9.jpg",
    "/Sluisgym-250324-067.jpg",
    "/Sluis-Gym-H-100925-049.jpg",
    "/Sportschool_Cam01.jpeg",
    "/5-Free-Weights-Dumbbells-1-1024x684.jpeg",
    "/wbhnttas9bobjk9rwuat.webp",
  ];

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [currentIndex]); // Reset timer on manual change

  return <Carousel images={images} />;
};

const GymSection = () => (
  <section id="gym" className="section-padding bg-cream">
    <div className="max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <SectionHeading title="L'Area Fitness" subtitle="Tecnologia e Design" />
          <p className="text-charcoal/70 text-lg mb-8 leading-relaxed">
            La nostra sala pesi non è solo uno spazio di allenamento, ma un capolavoro di ingegneria e design. Dotata delle ultime attrezzature Technogym e Life Fitness, offre un ambiente stimolante per ogni obiettivo.
          </p>
          <div className="space-y-6">
            {[
              "Attrezzature di ultima generazione",
              "Personal Trainer certificati",
              "Programmi di allenamento personalizzati",
              "Monitoraggio biometrico avanzato"
            ].map((item, i) => (
              <motion.div
                key={i}
                className="flex items-center gap-4"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="w-6 h-6 rounded-full bg-gold/20 flex items-center justify-center text-gold">
                  <ChevronRight size={14} />
                </div>
                <span className="text-charcoal/90">{item}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
        
        <motion.div 
          className="relative"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="absolute -top-4 -left-4 w-full h-full border border-gold/20 z-0" />
          <div className="relative z-10">
            <GymCarousel />
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

const BoxingSection = () => (
  <section id="boxing" className="section-padding bg-light-grey relative overflow-hidden">
    <div className="max-w-7xl mx-auto relative z-10">
      <SectionHeading title="Boxing Arena" subtitle="Disciplina e Forza" />
      <div className="grid md:grid-cols-3 gap-8">
        <FeatureCard 
          icon={ShieldCheck} 
          title="Ring Professionale" 
          description="Un'area dedicata al combattimento con ring regolamentare e sacchi di alta qualità."
          delay={0.1}
        />
        <FeatureCard 
          icon={Users} 
          title="Coach Esperti" 
          description="Impara dai migliori. I nostri istruttori hanno background agonistici internazionali."
          delay={0.2}
        />
        <FeatureCard 
          icon={Award} 
          title="Tutti i Livelli" 
          description="Dalle basi per principianti alle sessioni di sparring avanzate per atleti."
          delay={0.3}
        />
      </div>
      
      <motion.div
        className="mt-16 max-w-2xl mx-auto"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <Carousel images={[
          "/Boxing 6.jpg",
          "/boxing 2.jpg",
          "/boxing 3.jpg",
          "/boxing 4.jpg",
          "/boxing 1.jpg",
        ]} />
      </motion.div>
    </div>
  </section>
);

const PoolsSection = () => (
  <section id="pools" className="section-padding bg-cream">
    <div className="max-w-7xl mx-auto">
      <SectionHeading title="Il Mondo Acquatico" subtitle="Purezza e Movimento" />

      <motion.div
        className="max-w-3xl mx-auto mb-12"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <Carousel images={[
          "/The pool 1.jpg",
          "/The pool 2.jpg",
          "/The pool 3.jpg",
          "/The pool 4.jpg",
          "/The pool 5.avif",
        ]} />
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-12">
        <motion.div
          className="bg-white border border-charcoal/10 shadow-sm p-10 flex flex-col justify-between"
          whileHover={{ y: -10 }}
          transition={{ duration: 0.4 }}
        >
          <div>
            <Waves className="text-gold mb-6" size={40} />
            <h3 className="text-3xl font-serif mb-4 text-charcoal">Piscina Olimpionica</h3>
            <p className="text-charcoal/60 mb-8">Dedicata al nuoto libero e ai corsi di perfezionamento tecnico. 25 metri di acqua cristallina a temperatura controllata.</p>
          </div>
          <img
            src="/The pool 7.webp"
            alt="Swimming Pool"
            className="w-full h-64 object-cover rounded-sm"
          />
        </motion.div>

        <motion.div
          className="bg-white border border-charcoal/10 shadow-sm p-10 flex flex-col justify-between"
          whileHover={{ y: -10 }}
          transition={{ duration: 0.4 }}
        >
          <div>
            <Users className="text-gold mb-6" size={40} />
            <h3 className="text-3xl font-serif mb-4 text-charcoal">Area Aquagym</h3>
            <p className="text-charcoal/60 mb-8">Uno spazio vibrante per corsi di gruppo, riabilitazione e attività ludico-motorie in acqua.</p>
          </div>
          <img
            src="/The pool 9.jpg"
            alt="Aquagym"
            className="w-full h-64 object-cover rounded-sm"
          />
        </motion.div>
      </div>
    </div>
  </section>
);

const courseDetails = {
  Zumba: {
    subtitle: "Danza • Cardio • Energia",
    description:
      "La Zumba è una forma di fitness ispirata alla danza latina che unisce musica coinvolgente a movimenti facili da seguire. Ogni lezione è una festa che brucia calorie senza che tu te ne accorga, adatta a tutti i livelli di forma fisica.",
    instructor: "Mariana Santos",
    instructorBio:
      "Istruttrice certificata Zumba con oltre 8 anni di esperienza. Specializzata in ritmi latinoamericani e coreografie ad alto impatto. Ha insegnato in centri fitness in Italia e Spagna.",
    schedule: [
      { day: "Lunedì", time: "18:00 – 19:00" },
      { day: "Mercoledì", time: "18:00 – 19:00" },
      { day: "Venerdì", time: "18:30 – 19:30" },
    ],
    details: [
      "Brucia fino a 600 calorie per lezione",
      "Nessuna esperienza di danza richiesta",
      "Musica live e playlist curate",
      "Massimo 20 partecipanti per sessione",
      "Calzature da ginnastica consigliate",
    ],
    level: "Tutti i livelli",
    duration: "60 minuti",
    color: "from-yellow-50 to-cream",
  },
  Pilates: {
    subtitle: "Controllo • Postura • Forza",
    description:
      "Il Pilates è un sistema di allenamento che lavora in profondità sui muscoli stabilizzatori del core, migliorando postura, equilibrio e flessibilità. Le nostre sessioni combinano lavoro a corpo libero e attrezzi specifici per risultati duraturi.",
    instructor: "Sofia Ricci",
    instructorBio:
      "Istruttrice BASI Pilates certificata con formazione in riabilitazione posturale. Lavora con atleti professionisti e in ambito fisioterapico da 6 anni.",
    schedule: [
      { day: "Martedì", time: "10:00 – 11:00" },
      { day: "Martedì", time: "19:30 – 20:30" },
      { day: "Giovedì", time: "10:00 – 11:00" },
      { day: "Giovedì", time: "19:30 – 20:30" },
    ],
    details: [
      "Lavoro su mat e reformer",
      "Focus su core, postura e respiro",
      "Indicato per recupero da infortuni",
      "Massimo 10 partecipanti per sessione",
      "Abbigliamento comodo e calze antiscivolo",
    ],
    level: "Principianti e intermedi",
    duration: "60 minuti",
    color: "from-teal-50 to-cream",
  },
  Functional: {
    subtitle: "Intensità • Potenza • Risultati",
    description:
      "Il Functional Training è un allenamento ad alta intensità che simula movimenti della vita quotidiana per sviluppare forza funzionale, resistenza cardiovascolare e agilità. Ogni sessione è diversa, sfidante e misurabile.",
    instructor: "Marco Vitale",
    instructorBio:
      "Coach certificato CrossFit Level 2 e NSCA-CSCS. Ex atleta di atletica leggera, si dedica al functional training da oltre 10 anni con un approccio scientifico all'allenamento.",
    schedule: [
      { day: "Lunedì", time: "07:00 – 08:00" },
      { day: "Lunedì", time: "17:00 – 18:00" },
      { day: "Mercoledì", time: "07:00 – 08:00" },
      { day: "Mercoledì", time: "17:00 – 18:00" },
      { day: "Venerdì", time: "07:00 – 08:00" },
      { day: "Venerdì", time: "17:00 – 18:00" },
      { day: "Sabato", time: "09:00 – 10:00" },
    ],
    details: [
      "HIIT, circuit training e kettlebell",
      "Monitoraggio della frequenza cardiaca",
      "Warm-up e cool-down inclusi",
      "Massimo 12 partecipanti per sessione",
      "Scarpe da running o cross-training obbligatorie",
    ],
    level: "Intermedio – Avanzato",
    duration: "60 minuti",
    color: "from-red-50 to-cream",
  },
  Stretching: {
    subtitle: "Mobilità • Recupero • Benessere",
    description:
      "Le nostre sessioni di stretching sono dedicate al recupero attivo, alla mobilità articolare e al rilassamento muscolare profondo. Un momento fondamentale per chiunque si alleni regolarmente e voglia prevenire infortuni.",
    instructor: "Elena Greco",
    instructorBio:
      "Insegnante di yoga e mobilità certificata con specializzazione in tecniche di rilassamento neuromuscolare. Collabora con fisioterapisti per programmi di recupero integrato.",
    schedule: [
      { day: "Sabato", time: "11:00 – 12:30" },
      { day: "Domenica", time: "10:00 – 11:30" },
    ],
    details: [
      "Stretching statico, dinamico e PNF",
      "Tecniche di respirazione profonda",
      "Ottimo come recupero post-allenamento",
      "Massimo 12 partecipanti per sessione",
      "Portare il proprio tappetino",
    ],
    level: "Tutti i livelli",
    duration: "90 minuti",
    color: "from-indigo-50 to-cream",
  },
};

type CourseKey = keyof typeof courseDetails;

const CoursePage = ({ courseKey, onBack }: { courseKey: CourseKey; onBack: () => void }) => {
  const course = courseDetails[courseKey];

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 40 }}
      transition={{ duration: 0.5 }}
      className={`min-h-screen bg-gradient-to-b ${course.color} text-charcoal`}
    >
      {/* Top bar */}
      <div className="sticky top-0 z-50 bg-white/90 backdrop-blur-lg border-b border-charcoal/10 px-6 py-4 flex items-center gap-4">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gold text-sm uppercase tracking-widest hover:gap-4 transition-all"
        >
          <ChevronLeft size={18} /> Torna ai corsi
        </button>
        <span className="text-charcoal/20 text-xl">|</span>
        <span className="text-charcoal/60 text-sm uppercase tracking-widest">{courseKey}</span>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-24">
        {/* Header */}
        <div className="mb-16">
          <motion.span
            className="text-gold uppercase tracking-[0.3em] text-xs font-semibold mb-4 block"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            {course.subtitle}
          </motion.span>
          <motion.h1
            className="text-6xl md:text-8xl font-serif mb-6 tracking-tighter"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {courseKey}
          </motion.h1>
          <div className="h-1 w-24 bg-gold mb-8" />
          <motion.p
            className="text-charcoal/70 text-lg leading-relaxed max-w-3xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            {course.description}
          </motion.p>
        </div>

        {/* Info grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {[
            { label: "Livello", value: course.level },
            { label: "Durata", value: course.duration },
            { label: "Istruttore", value: course.instructor },
          ].map((item, i) => (
            <motion.div
              key={i}
              className="bg-white border border-charcoal/10 shadow-sm p-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.1 }}
            >
              <p className="text-gold text-xs uppercase tracking-widest mb-2">{item.label}</p>
              <p className="text-xl font-serif">{item.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Schedule & Details */}
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <h2 className="text-2xl font-serif mb-6 flex items-center gap-3">
              <Clock className="text-gold" size={22} /> Orari & Giorni
            </h2>
            <div className="space-y-3">
              {course.schedule.map((s, i) => (
                <div key={i} className="flex justify-between items-center py-3 border-b border-charcoal/10">
                  <span className="text-charcoal/80 font-medium">{s.day}</span>
                  <span className="text-gold font-serif text-lg">{s.time}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <h2 className="text-2xl font-serif mb-6 flex items-center gap-3">
              <ShieldCheck className="text-gold" size={22} /> Dettagli del Corso
            </h2>
            <div className="space-y-4">
              {course.details.map((d, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-5 h-5 mt-0.5 rounded-full bg-gold/20 flex items-center justify-center text-gold flex-shrink-0">
                    <ChevronRight size={12} />
                  </div>
                  <span className="text-charcoal/70 text-sm leading-relaxed">{d}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Instructor */}
        <motion.div
          className="bg-white border border-charcoal/10 shadow-sm p-10"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <p className="text-gold text-xs uppercase tracking-widest mb-3">Il tuo istruttore</p>
          <h3 className="text-3xl font-serif mb-4">{course.instructor}</h3>
          <p className="text-charcoal/60 leading-relaxed">{course.instructorBio}</p>
        </motion.div>

        {/* CTA */}
        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
        >
          <a
            href="#contact"
            onClick={onBack}
            className="inline-block px-12 py-4 bg-gold text-white font-bold uppercase tracking-widest hover:bg-gold-light transition-all duration-300"
          >
            Prenota una Lezione
          </a>
        </motion.div>
      </div>
    </motion.div>
  );
};

const ClassesSection = ({ onOpenCourse }: { onOpenCourse: (key: CourseKey) => void }) => {
  const classes: { name: CourseKey; time: string; desc: string }[] = [
    { name: "Zumba", time: "Lun - Mer - Ven", desc: "Ritmo e divertimento per bruciare calorie." },
    { name: "Pilates", time: "Mar - Gio", desc: "Controllo, postura e forza profonda." },
    { name: "Functional", time: "Lun - Mer - Ven - Sab", desc: "Allenamento ad alta intensità per risultati reali." },
    { name: "Stretching", time: "Sab - Dom", desc: "Mobilità e rilassamento muscolare." },
  ];

  return (
    <section id="classes" className="section-padding bg-light-grey">
      <div className="max-w-7xl mx-auto">
        <SectionHeading title="Corsi di Gruppo" subtitle="Energia Condivisa" />
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {classes.map((cls, i) => (
            <motion.div
              key={i}
              className="p-8 bg-white border border-charcoal/10 hover:shadow-md hover:border-gold/30 transition-all duration-300 flex flex-col h-full"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <span className="text-gold text-xs font-bold uppercase tracking-widest mb-2">{cls.time}</span>
              <h4 className="text-2xl font-serif mb-4 text-charcoal">{cls.name}</h4>
              <p className="text-charcoal/50 text-sm mb-6 flex-grow">{cls.desc}</p>
              <button
                onClick={() => onOpenCourse(cls.name)}
                className="text-gold text-xs uppercase tracking-widest flex items-center gap-2 hover:gap-4 transition-all"
              >
                Dettagli <ArrowRight size={14} />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const WellnessSection = () => (
  <section id="wellness" className="section-padding bg-cream relative overflow-hidden">
    {/* Decorative background element */}
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold/5 rounded-full blur-[120px] pointer-events-none" />
    
    <div className="max-w-7xl mx-auto relative z-10">
      <SectionHeading title="Oasi Wellness" subtitle="Rigenerazione Totale" />
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="absolute -top-4 -left-4 w-full h-full border border-gold/20 z-0" />
          <div className="relative z-10">
            <Carousel
              images={[
                "/Sauna 1.webp",
                "/Sauna 2.webp",
                "/Bagno turco 1.jpg",
                "/Bagno turco 2.webp",
              ]}
              labels={["Sauna", "Sauna", "Bagno Turco", "Bagno Turco"]}
            />
          </div>
        </motion.div>
        
        <div className="space-y-12">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-serif mb-6 flex items-center gap-4 text-charcoal">
              <Wind className="text-gold" /> Sauna Finlandese
            </h3>
            <p className="text-charcoal/60 leading-relaxed">
              Il calore secco della nostra sauna finlandese aiuta a eliminare le tossine, migliorare la circolazione e indurre un profondo stato di rilassamento muscolare dopo l'allenamento.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="text-3xl font-serif mb-6 flex items-center gap-4 text-charcoal">
              <Waves className="text-gold" /> Bagno Turco
            </h3>
            <p className="text-charcoal/60 leading-relaxed">
              Immergiti nel vapore purificante. Il nostro bagno turco è progettato per idratare la pelle e liberare le vie respiratorie in un ambiente di assoluto silenzio.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="p-8 bg-white border border-gold/30 shadow-sm"
          >
            <p className="text-gold italic font-serif text-lg">
              "Il benessere non è un lusso, è una necessità per chi cerca l'eccellenza."
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  </section>
);

const LocationSection = () => (
  <section id="location" className="section-padding bg-light-grey">
    <div className="max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <SectionHeading title="Dove Trovarci" subtitle="Nel Cuore di Palermo" />
          <p className="text-charcoal/70 text-lg mb-8">
            Situati in una posizione strategica, a pochi passi dal centro città, siamo facilmente raggiungibili con ogni mezzo pubblico.
          </p>
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <MapPin className="text-gold mt-1" />
              <div>
                <h4 className="font-bold mb-1 text-charcoal">Indirizzo</h4>
                <p className="text-charcoal/50">Via Libertà, 150 - 90143 Palermo (PA)</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Clock className="text-gold mt-1" />
              <div>
                <h4 className="font-bold mb-1 text-charcoal">Trasporti</h4>
                <p className="text-charcoal/50">Linee Bus: 101, 102, 106. Fermata: Libertà - Notarbartolo.</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="h-[400px] relative overflow-hidden">
          <iframe
            src="https://www.openstreetmap.org/export/embed.html?bbox=13.3488%2C38.1227%2C13.3688%2C38.1427&layer=mapnik&marker=38.1327%2C13.3588"
            className="w-full h-full border-0 grayscale contrast-125 opacity-80"
            title="Elite Fitness Palermo - Mappa"
          />
          <div className="absolute bottom-4 right-4 z-10">
            <a
              href="https://www.openstreetmap.org/?mlat=38.1327&mlon=13.3588#map=15/38.1327/13.3588"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-white/90 border border-gold text-gold text-xs uppercase tracking-widest hover:bg-gold hover:text-white transition-all"
            >
              Apri Mappa
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const PremiumExperience = () => (
  <section className="section-padding bg-charcoal">
    <div className="max-w-7xl mx-auto text-center">
      <SectionHeading title="L'Esperienza Premium" subtitle="Esclusività" light />
      <div className="grid md:grid-cols-3 gap-12">
        <motion.div whileHover={{ scale: 1.05 }} className="space-y-4">
          <Star className="text-gold mx-auto" size={32} />
          <h4 className="text-xl font-serif text-white">Servizi VIP</h4>
          <p className="text-white/50 text-sm">Accesso prioritario, spogliatoi privati e kit di benvenuto esclusivo.</p>
        </motion.div>
        <motion.div whileHover={{ scale: 1.05 }} className="space-y-4">
          <ShieldCheck className="text-gold mx-auto" size={32} />
          <h4 className="text-xl font-serif text-white">Privacy Garantita</h4>
          <p className="text-white/50 text-sm">Ambienti studiati per offrire la massima discrezione durante l'allenamento.</p>
        </motion.div>
        <motion.div whileHover={{ scale: 1.05 }} className="space-y-4">
          <Award className="text-gold mx-auto" size={32} />
          <h4 className="text-xl font-serif text-white">Staff Qualificato</h4>
          <p className="text-white/50 text-sm">Un team di professionisti pronti a supportare ogni tua esigenza.</p>
        </motion.div>
      </div>
    </div>
  </section>
);

const ContactSection = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Grazie per averci contattato! Ti risponderemo al più presto.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="section-padding bg-cream">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <SectionHeading title="Inizia il tuo Viaggio" subtitle="Contatti" />
            <div className="space-y-8 mb-12">
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 bg-white border border-charcoal/10 shadow-sm rounded-full flex items-center justify-center text-gold">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-xs text-charcoal/40 uppercase tracking-widest">Telefono</p>
                  <p className="text-lg text-charcoal">+39 091 123 ****</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 bg-white border border-charcoal/10 shadow-sm rounded-full flex items-center justify-center text-gold">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-xs text-charcoal/40 uppercase tracking-widest">Email</p>
                  <p className="text-lg text-charcoal">info@elitefitnesspalermo.it</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 bg-white border border-charcoal/10 shadow-sm rounded-full flex items-center justify-center text-gold">
                  <Clock size={20} />
                </div>
                <div>
                  <p className="text-xs text-charcoal/40 uppercase tracking-widest">Orari</p>
                  <p className="text-lg text-charcoal">Lun-Sab: 06:00 - 23:00 | Dom: 08:00 - 20:00</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white border border-charcoal/10 shadow-sm p-10"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-xs uppercase tracking-widest text-charcoal/60 mb-2">Nome Completo</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-light-grey border border-charcoal/10 px-4 py-3 focus:border-gold outline-none transition-colors text-charcoal"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-charcoal/60 mb-2">Email</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full bg-light-grey border border-charcoal/10 px-4 py-3 focus:border-gold outline-none transition-colors text-charcoal"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-charcoal/60 mb-2">Messaggio</label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full bg-light-grey border border-charcoal/10 px-4 py-3 focus:border-gold outline-none transition-colors resize-none text-charcoal"
                ></textarea>
              </div>
              <button type="submit" className="w-full py-4 bg-gold text-white font-bold uppercase tracking-widest hover:bg-gold-light transition-all">
                Invia Richiesta
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="py-12 px-6 border-t border-charcoal/10 bg-charcoal">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
      <div className="text-center md:text-left">
        <h2 className="text-2xl font-serif font-bold tracking-tighter mb-2">
          <span className="text-white">ELITE</span> <span className="text-white">FITNESS</span>
        </h2>
        <p className="text-white/40 text-sm">© 2026 Elite Fitness Palermo. Tutti i diritti riservati.</p>
      </div>

      <div className="flex gap-8">
        <a href="#" className="text-white/60 hover:text-gold transition-colors">Instagram</a>
        <a href="#" className="text-white/60 hover:text-gold transition-colors">Facebook</a>
        <a href="#" className="text-white/60 hover:text-gold transition-colors">LinkedIn</a>
      </div>

      <div className="text-center md:text-right">
        <p className="text-white/40 text-xs uppercase tracking-widest">Palermo, Italia</p>
        <p className="text-white/40 text-xs mt-1">Privacy Policy • Cookie Policy</p>
      </div>
    </div>
    <div className="border-t border-white/10 mt-8 pt-6 text-center">
      <p className="text-white/30 text-[11px] uppercase tracking-widest">⚠ Questo è un sito web fittizio creato a scopo dimostrativo. Qualsiasi riferimento a persone, luoghi o attività reali è puramente casuale.</p>
    </div>
  </footer>
);

export default function App() {
  const [activeCourse, setActiveCourse] = useState<CourseKey | null>(null);
  const scrollToClassesRef = useRef(false);

  const handleOpenCourse = (key: CourseKey) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActiveCourse(key);
  };

  const handleBack = () => {
    scrollToClassesRef.current = true;
    setActiveCourse(null);
  };

  useEffect(() => {
    if (activeCourse === null && scrollToClassesRef.current) {
      scrollToClassesRef.current = false;
      setTimeout(() => {
        document.getElementById('classes')?.scrollIntoView({ behavior: 'instant' });
      }, 50);
    }
  }, [activeCourse]);

  if (activeCourse) {
    return (
      <AnimatePresence mode="wait">
        <CoursePage key={activeCourse} courseKey={activeCourse} onBack={handleBack} />
      </AnimatePresence>
    );
  }

  return (
    <div className="relative">
      <Navbar />
      <main>
        <Hero />
        <GymSection />
        <BoxingSection />
        <PoolsSection />
        <ClassesSection onOpenCourse={handleOpenCourse} />
        <WellnessSection />
        <PremiumExperience />
        <LocationSection />
        <ContactSection />
      </main>
      <Footer />

      {/* Background noise effect */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-[100] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
    </div>
  );
}
