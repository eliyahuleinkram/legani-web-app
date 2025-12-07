'use client';

import React, { useState, useEffect, useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, MeshDistortMaterial, Text as ThreeText } from '@react-three/drei';
import { Moon, Sun, Music, Menu, X, ArrowRight, Play, Calendar, Wifi, Coffee, Star } from 'lucide-react';
import * as THREE from 'three';

// --- Brand Assets (Simulated via SVG) ---

const LogoFull = ({ color = "currentColor", className = "" }) => (
  <svg viewBox="0 0 200 50" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <text x="50%" y="50%" dominantBaseline="middle" textAnchor="middle" fill={color} fontFamily="serif" fontSize="32" letterSpacing="0.2em" fontWeight="300">
      LEGANI
    </text>
  </svg>
);

const LogoMark = ({ color = "currentColor", className = "" }) => (
  <svg viewBox="0 0 50 50" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M15 10 V40 H35" stroke={color} strokeWidth="2" strokeLinecap="square" />
  </svg>
);

// --- 3D Components ---

function KineticSculpture({ mode }: { mode: 'day' | 'night' }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime();
    // Subtle rotation
    meshRef.current.rotation.x = t * 0.1;
    meshRef.current.rotation.y = t * 0.15;
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh ref={meshRef} scale={1.8}>
        {/* Icosahedron represents the raw stone, refined by tech */}
        <icosahedronGeometry args={[1, 1]} />
        <MeshDistortMaterial
          color={mode === 'day' ? "#e5e5e0" : "#1a1a1a"} // Stone vs Charcoal
          roughness={0.2}
          metalness={mode === 'day' ? 0.1 : 0.8}
          distort={0.3}
          speed={1.5}
        />
      </mesh>
    </Float>
  );
}

function ExperienceScene({ mode }: { mode: 'day' | 'night' }) {
  return (
    <div className="absolute inset-0 z-0 opacity-40 pointer-events-none transition-opacity duration-1000">
      <Canvas camera={{ position: [0, 0, 5] }}>
        <ambientLight intensity={mode === 'day' ? 0.8 : 0.2} />
        <pointLight position={[10, 10, 10]} intensity={1} color={mode === 'day' ? "#fff" : "#d4af37"} />
        <KineticSculpture mode={mode} />
        <Environment preset={mode === 'day' ? "studio" : "city"} />
      </Canvas>
    </div>
  );
}

// --- UI Components ---

const Button = ({ children, variant = 'primary', onClick, className = "" }: any) => {
  const baseStyle = "px-6 py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm tracking-wide";
  const variants = {
    primary: "bg-black text-white hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200",
    outline: "border border-current hover:bg-black/5 dark:hover:bg-white/10",
    ghost: "hover:bg-black/5 dark:hover:bg-white/10"
  };

  return (
    <button onClick={onClick} className={`${baseStyle} ${variants[variant as keyof typeof variants]} ${className}`}>
      {children}
    </button>
  );
};

const FeatureCard = ({ icon: Icon, title, desc, mode }: any) => (
  <div className={`p-8 rounded-2xl backdrop-blur-md transition-all duration-500 border ${mode === 'day'
    ? 'bg-white/40 border-stone-200 hover:bg-white/60'
    : 'bg-black/40 border-white/10 hover:bg-white/5'
    }`}>
    <Icon className="w-6 h-6 mb-4 opacity-70" />
    <h3 className="text-lg font-serif mb-2 tracking-wide">{title}</h3>
    <p className="text-sm opacity-60 leading-relaxed">{desc}</p>
  </div>
);

// --- Main Page Component ---

export default function LeganiApp() {
  const [mode, setMode] = useState<'day' | 'night'>('day');
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Handle Scroll for Navbar styling
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Theme Classes
  const theme = {
    bg: mode === 'day' ? 'bg-[#f5f5f0]' : 'bg-[#0a0a0a]',
    text: mode === 'day' ? 'text-[#1c1c1c]' : 'text-[#e5e5e5]',
    accent: mode === 'day' ? 'text-stone-500' : 'text-stone-400',
    nav: mode === 'day' ? 'bg-[#f5f5f0]/80' : 'bg-[#0a0a0a]/80',
    border: mode === 'day' ? 'border-stone-200' : 'border-white/10'
  };

  const toggleMode = () => setMode(prev => prev === 'day' ? 'night' : 'day');

  return (
    <div className={`min-h-screen transition-colors duration-1000 ${theme.bg} ${theme.text} font-sans selection:bg-stone-500 selection:text-white overflow-x-hidden`}>

      {/* 3D Background */}
      <div className="fixed inset-0 z-0">
        <ExperienceScene mode={mode} />
      </div>

      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 backdrop-blur-xl border-b transition-all duration-500 ${scrolled ? theme.nav + ' ' + theme.border : 'bg-transparent border-transparent'}`}>
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer z-50">
            <span className={`font-serif tracking-[0.2em] text-lg transition-opacity duration-300 ${scrolled ? 'opacity-100' : 'opacity-0 md:opacity-100'}`}>LEGANI</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 text-xs tracking-widest uppercase font-medium">
            <a href="#space" className="hover:opacity-50 transition-opacity">The Space</a>
            <a href="#events" className="hover:opacity-50 transition-opacity">Calendar</a>
            <a href="#membership" className="hover:opacity-50 transition-opacity">Membership</a>
            <button onClick={toggleMode} className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
              {mode === 'day' ? <Moon size={18} /> : <Sun size={18} />}
            </button>
            <Button variant="primary">Book Now</Button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center gap-4 z-50">
            <button onClick={toggleMode}>
              {mode === 'day' ? <Moon size={20} /> : <Sun size={20} />}
            </button>
            <button onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {menuOpen && (
        <div className={`fixed inset-0 z-40 bg-black/95 text-white flex flex-col items-center justify-center gap-8 text-2xl font-serif md:hidden`}>
          <a href="#space" onClick={() => setMenuOpen(false)}>The Space</a>
          <a href="#events" onClick={() => setMenuOpen(false)}>Calendar</a>
          <a href="#membership" onClick={() => setMenuOpen(false)}>Membership</a>
        </div>
      )}

      {/* Hero Section */}
      <main className="relative z-10 pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-6 min-h-[70vh] flex flex-col justify-center">

          <div className="max-w-4xl transition-all duration-1000">
            <p className={`text-sm md:text-base uppercase tracking-[0.3em] mb-6 ${theme.accent}`}>
              {mode === 'day' ? 'Jerusalem • Est. 2025' : 'Culture • Music • Soul'}
            </p>
            <h1 className="text-5xl md:text-8xl font-serif font-light leading-[0.95] mb-8">
              {mode === 'day' ? (
                <>
                  Focus in <br />
                  <span className="italic opacity-60">Silence.</span>
                </>
              ) : (
                <>
                  Connect in <br />
                  <span className="italic opacity-60">Rhythm.</span>
                </>
              )}
            </h1>
            <p className="max-w-xl text-lg md:text-xl opacity-70 leading-relaxed font-light mb-10">
              {mode === 'day'
                ? "A curated workspace carved from Jerusalem stone. Designed for deep work, minimalist aesthetics, and the creators of tomorrow."
                : "When the sun sets, the screens turn off. Experience high-fidelity audio, curated cuisine, and a community rooted in tradition."}
            </p>

            <div className="flex flex-wrap gap-4 items-center">
              <Button variant="primary">
                {mode === 'day' ? 'View Day Passes' : 'Upcoming Events'}
              </Button>
              <Button variant="outline" className="flex items-center gap-2">
                <Play size={14} className="fill-current" />
                {mode === 'day' ? 'Listen: Focus Mix' : 'Listen: Live Set'}
              </Button>
            </div>
          </div>

        </div>
      </main>

      {/* Philosophy Section */}
      <section className={`py-24 border-t ${theme.border} relative z-10 backdrop-blur-sm`}>
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-serif mb-6">The Japanese Garden Theory</h2>
            <p className="opacity-70 leading-relaxed mb-6">
              We reject excess. True luxury is defined by what is removed, not what is added.
              Legani merges the warmth of authentic Jerusalem architecture with a raw,
              minimalist design philosophy.
            </p>
            <p className="opacity-70 leading-relaxed">
              It is a space that breathes. Whether you are coding the next breakthrough or
              listening to a Kumzitz band, the environment adapts to elevate the experience.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className={`aspect-square rounded-2xl ${mode === 'day' ? 'bg-stone-200' : 'bg-white/10'} flex items-center justify-center`}>
              {/* Abstract representation of Jerusalem Stone */}
              <div className="w-16 h-16 border border-current opacity-20 rotate-45"></div>
            </div>
            <div className={`aspect-square rounded-2xl ${mode === 'day' ? 'bg-stone-300' : 'bg-white/5'} translate-y-8 flex items-center justify-center`}>
              <div className="w-16 h-16 rounded-full border border-current opacity-20"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Dual Offerings Grid */}
      <section id="space" className="py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <h2 className="text-4xl md:text-5xl font-serif">
              One Space. <br /> Two Rhythms.
            </h2>
            <div className="flex gap-4">
              <span className={`px-4 py-1 rounded-full text-xs uppercase tracking-widest border ${mode === 'day' ? 'bg-black text-white border-black' : 'border-white/20'}`}>09:00 - 18:00</span>
              <span className={`px-4 py-1 rounded-full text-xs uppercase tracking-widest border ${mode === 'night' ? 'bg-white text-black border-white' : 'border-stone-300'}`}>19:00 - 23:00</span>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Dynamic Content based on Mode */}
            {mode === 'day' ? (
              <>
                <FeatureCard
                  mode={mode}
                  icon={Wifi}
                  title="Tech-Enabled Focus"
                  desc="Enterprise-grade connectivity and app-based access in a distraction-free environment."
                />
                <FeatureCard
                  mode={mode}
                  icon={Coffee}
                  title="Global Tea Bar"
                  desc="A curated library of loose-leaf teas sourced globally, complimentary for members."
                />
                <FeatureCard
                  mode={mode}
                  icon={Music}
                  title="Acoustic Landscape"
                  desc="Atmospheric soundscapes designed for flow state. Piano and harp, never intrusive."
                />
              </>
            ) : (
              <>
                <FeatureCard
                  mode={mode}
                  icon={Star}
                  title="The Leil Shishi"
                  desc="Thursday nights redefined. Live acoustic sets, premium culinary experiences, elevated vibes."
                />
                <FeatureCard
                  mode={mode}
                  icon={Calendar}
                  title="Shabbat Flagship"
                  desc="Full waiter service, upscale traditional meals, and a hostess-managed atmosphere."
                />
                <FeatureCard
                  mode={mode}
                  icon={Music}
                  title="Culture & Art"
                  desc="From 'The Runway' modest fashion shows to religious rap battles and art auctions."
                />
              </>
            )}
          </div>
        </div>
      </section>

      {/* Events / Membership CTA */}
      <section id="membership" className={`py-32 relative z-10 ${mode === 'day' ? 'bg-stone-100' : 'bg-[#111]'}`}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl">
            <h2 className="text-4xl md:text-6xl font-serif mb-8">
              {mode === 'day' ? "Your Desk Awaits." : "Secure Your Seat."}
            </h2>
            <p className="text-lg opacity-70 mb-12 max-w-xl">
              {mode === 'day'
                ? "Join a community of software engineers, creatives, and founders. Monthly subscriptions include 24/7 access (excluding event hours)."
                : "Tickets are all-inclusive. Entry, food, drink, and entertainment. No friction, just experience."}
            </p>

            <div className="flex flex-col md:flex-row gap-6">
              <div className={`flex-1 p-8 border ${theme.border} rounded-xl flex flex-col justify-between group hover:border-current transition-colors cursor-pointer`}>
                <div>
                  <span className="text-xs uppercase tracking-widest opacity-50 block mb-2">
                    {mode === 'day' ? 'Subscription' : 'Thursdays'}
                  </span>
                  <h3 className="text-2xl font-serif mb-2">
                    {mode === 'day' ? 'Monthly Member' : 'Leil Shishi'}
                  </h3>
                  <p className="opacity-60 text-sm">
                    {mode === 'day' ? 'Full access Sun-Thu. Printing, Tea Bar, Community.' : 'Live Music + Premium Chulent Bar.'}
                  </p>
                </div>
                <div className="mt-8 flex items-center justify-between">
                  <span className="text-xl font-light">
                    {mode === 'day' ? '₪1,200/mo' : '₪120'}
                  </span>
                  <ArrowRight className="transform group-hover:translate-x-2 transition-transform" />
                </div>
              </div>

              <div className={`flex-1 p-8 border ${theme.border} rounded-xl flex flex-col justify-between group hover:border-current transition-colors cursor-pointer`}>
                <div>
                  <span className="text-xs uppercase tracking-widest opacity-50 block mb-2">
                    {mode === 'day' ? 'Drop-In' : 'Shabbat'}
                  </span>
                  <h3 className="text-2xl font-serif mb-2">
                    {mode === 'day' ? 'Day Pass' : 'The Flagship'}
                  </h3>
                  <p className="opacity-60 text-sm">
                    {mode === 'day' ? 'One day access to open desk and amenities.' : 'Friday Night + Day Meal. Full Service.'}
                  </p>
                </div>
                <div className="mt-8 flex items-center justify-between">
                  <span className="text-xl font-light">
                    {mode === 'day' ? '₪80/day' : '₪300'}
                  </span>
                  <ArrowRight className="transform group-hover:translate-x-2 transition-transform" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`py-12 border-t ${theme.border} relative z-10 text-sm opacity-60`}>
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <LogoMark className="w-6 h-6" />
          <div className="flex gap-8">
            <a href="#" className="hover:opacity-100">Instagram</a>
            <a href="#" className="hover:opacity-100">WhatsApp</a>
            <a href="#" className="hover:opacity-100">Contact</a>
          </div>
          <p>© 2025 LEGANI Jerusalem. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}