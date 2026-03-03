import { useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Heart, ArrowRight, Star, MessageCircle, Shield, Zap, Users } from 'lucide-react'
import { motion } from 'framer-motion'
import Navbar from '../components/Navbar'
import Button from '../components/Button'

// Animated counter hook
function useCounter(target, inView) {
  const ref = useRef(null)
  useEffect(() => {
    if (!inView || !ref.current) return
    let start = 0
    const step = target / 80
    const timer = setInterval(() => {
      start += step
      if (start >= target) { ref.current.textContent = target.toLocaleString(); clearInterval(timer) }
      else ref.current.textContent = Math.floor(start).toLocaleString()
    }, 16)
    return () => clearInterval(timer)
  }, [inView, target])
  return ref
}

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6 } }) }

const bloodTypes = [
  { type: 'A+',  status: 'Available', color: 'emerald' },
  { type: 'A-',  status: 'Urgent',    color: 'red' },
  { type: 'B+',  status: 'Available', color: 'emerald' },
  { type: 'B-',  status: 'Critical',  color: 'red', pulse: true },
  { type: 'AB+', status: 'Available', color: 'emerald' },
  { type: 'AB-', status: 'Urgent',    color: 'red' },
  { type: 'O+',  status: 'Moderate',  color: 'yellow' },
  { type: 'O-',  status: 'Critical',  color: 'red', pulse: true },
]

const features = [
  { icon: Zap,          title: 'Real-Time Matching',      desc: 'Live blood requests updated every few seconds. Notified instantly when your type is needed.',  color: 'red' },
  { icon: Shield,       title: 'Pre-Donation Health Check',desc: 'Smart questionnaire to ensure safety for donor and recipient before each donation.',          color: 'emerald' },
  { icon: MessageCircle,title: 'In-App Chat',             desc: 'Communicate securely with coordinators and hospital staff through our encrypted messaging.',      color: 'purple' },
  { icon: Star,         title: 'Gamification & Rewards',  desc: 'Earn points every donation, climb leaderboards, and redeem real-world rewards from partners.',   color: 'gold' },
  { icon: Users,        title: 'Patient Blood Requests',  desc: 'Hospitals post urgent needs by blood type and urgency — visible to all eligible nearby donors.', color: 'blue' },
]

const testimonials = [
  { quote: '"I got a notification at 9 PM. By 10:30 PM I had donated. The patient\'s family messaged me to say she was stable. Hayat made that possible."', name: 'Ahmed Al-Rashidi', role: 'Blood Donor · Level 5 · A+', initials: 'A', gradient: 'from-[#E11D48] to-[#881337]' },
  { quote: '"My daughter needed O- blood urgently after her accident. Within 6 minutes three donors confirmed. Hayat is a miracle app."', name: 'Fatima Hassan', role: 'Patient Family · Riyadh', initials: 'F', gradient: 'from-purple-600 to-purple-900', featured: true },
  { quote: '"I\'ve donated 7 times using Hayat. The gamification keeps me motivated — Level 6 with 3,200 points. Each donation literally saves a life."', name: 'Khalid Mansour', role: 'Blood Donor · Level 6 · B+', initials: 'K', gradient: 'from-emerald-500 to-emerald-900' },
]

export default function LandingPage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-[#0A0A0F] text-white overflow-x-hidden">
      {/* Google Fonts */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet" />

      <Navbar />

      {/* ===== HERO ===== */}
      <section className="relative min-h-screen flex items-center justify-center px-6 pt-20">
        {/* Background orbs */}
        <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
          <div className="orb w-[600px] h-[600px] -top-48 -right-48" style={{ background: 'radial-gradient(circle, #E11D48, transparent 70%)' }} />
          <div className="orb w-[400px] h-[400px] -bottom-24 -left-24" style={{ background: 'radial-gradient(circle, #7C3AED, transparent 70%)', animationDuration: '12s', animationDirection: 'reverse' }} />
        </div>

        <div className="max-w-[1200px] mx-auto w-full flex flex-wrap items-center gap-12 py-16">
          {/* Left: copy */}
          <div className="flex-1 min-w-[300px] max-w-[580px]">
            <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0}
              className="inline-flex items-center gap-2.5 bg-[#E11D48]/10 border border-[#E11D48]/25 text-[#FDA4AF] text-xs font-medium px-4 py-1.5 rounded-full mb-6">
              <span className="badge-dot" />
              Live — Requests updated in real time
            </motion.div>

            <motion.h1 initial="hidden" animate="visible" variants={fadeUp} custom={1}
              className="font-outfit font-black text-[clamp(2.8rem,6vw,5rem)] leading-[1.05] tracking-[-2px] mb-5">
              Your Blood.<br />
              <span className="gradient-text">Someone's Life.</span>
            </motion.h1>

            <motion.p initial="hidden" animate="visible" variants={fadeUp} custom={2}
              className="text-gray-400 text-lg leading-relaxed mb-9 max-w-[480px]">
              Hayat connects blood donors with patients who need them most.
              Every donation counts. Earn rewards. Be a hero.
            </motion.p>

            <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={3}
              className="flex flex-wrap gap-3 mb-12">
              <Button variant="primary" size="lg" onClick={() => navigate('/login')}>
                <Heart size={20} fill="white" /> Donate Blood
              </Button>
              <Button variant="secondary" size="lg" onClick={() => navigate('/login')}>
                Request Blood <ArrowRight size={18} />
              </Button>
            </motion.div>

            <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={4}
              className="flex items-center gap-6 flex-wrap">
              {[['12,400', 'Donors'], ['8,900', 'Lives Saved'], ['340', 'Hospitals']].map(([val, label], i) => (
                <div key={label} className="flex items-center gap-6">
                  {i > 0 && <div className="w-px h-10 bg-white/8" />}
                  <div>
                    <p className="font-outfit font-extrabold text-3xl tracking-tight">{val}+</p>
                    <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">{label}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: phone mockup */}
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.7 }}
            className="flex-1 min-w-[260px] max-w-[340px] mx-auto relative">
            <div className="w-[280px] mx-auto h-[560px] rounded-[40px] border border-white/8 shadow-[0_32px_80px_rgba(0,0,0,0.6)] relative overflow-hidden"
              style={{ background: '#16161F', animation: 'phoneFloat 6s ease-in-out infinite' }}>
              <style>{`@keyframes phoneFloat { 0%,100%{transform:translateY(0) rotateY(-3deg)} 50%{transform:translateY(-16px) rotateY(3deg)} }`}</style>
              {/* Notch */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-7 bg-[#16161F] rounded-b-2xl z-10" />
              <div className="p-5 pt-10 h-full flex flex-col gap-3" style={{ background: 'linear-gradient(180deg,#0F0F18 0%,#0A0A12 100%)' }}>
                <div className="flex justify-between items-center">
                  <span className="font-outfit font-extrabold text-white">Hayat</span>
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#E11D48] to-[#881337]" />
                </div>
                {/* Hero card */}
                <div className="rounded-2xl border border-white/10 p-4 flex flex-col items-center gap-1.5"
                  style={{ background: 'linear-gradient(135deg,rgba(225,29,72,0.8),rgba(136,19,55,0.6))' }}>
                  <Heart size={28} fill="white" className="text-white animate-pulse" />
                  <p className="font-outfit font-bold text-white text-sm">Welcome, Hero!</p>
                  <span className="bg-black/30 text-white/85 text-[11px] px-3 py-0.5 rounded-full">Level 3 · 1,240 pts</span>
                </div>
                <p className="font-outfit font-bold text-white text-xs">Urgent Requests</p>
                {[{blood:'A+', hospital:'King Fahad Hospital', meta:'🔴 CRITICAL · 3 Units'}, {blood:'O-', hospital:'Riyadh Medical', meta:'🟠 HIGH · 2 Units'}].map((r,i) => (
                  <div key={i} className="flex items-center gap-2.5 bg-white/4 border border-white/6 rounded-xl p-2.5">
                    <div className="w-9 h-9 rounded-full bg-[#E11D48]/15 text-[#E11D48] font-outfit font-extrabold text-[11px] flex items-center justify-center flex-shrink-0">{r.blood}</div>
                    <div className="flex-1">
                      <p className="text-[11px] font-semibold text-white leading-none mb-0.5">{r.hospital}</p>
                      <p className="text-[10px] text-gray-500">{r.meta}</p>
                    </div>
                    <button className="bg-white text-[#0A0A0F] font-outfit font-bold text-[10px] px-2.5 py-1 rounded-lg">Donate</button>
                  </div>
                ))}
                <div className="mt-auto bg-white/4 border border-white/6 rounded-2xl px-4 py-2.5 flex items-center justify-between">
                  {['🏠','💬','','🎁','👤'].map((icon, i) =>
                    i === 2 ? (
                      <div key={i} className="w-9 h-9 rounded-full bg-gradient-to-br from-[#E11D48] to-[#BE123C] flex items-center justify-center text-white text-lg font-light shadow-[0_4px_12px_rgba(225,29,72,0.4)]">+</div>
                    ) : (
                      <span key={i} className={`text-base ${i===0?'':'opacity-40'}`}>{icon}</span>
                    )
                  )}
                </div>
              </div>
            </div>
            {/* Floating cards */}
            <div className="absolute left-[-64px] top-28 bg-[#1E1E2E]/90 backdrop-blur-xl border border-white/8 rounded-2xl px-3 py-2.5 flex items-center gap-2.5 shadow-xl" style={{ animation: 'phoneFloat 4s ease-in-out infinite 0.5s' }}>
              <span className="text-2xl">🩸</span>
              <div><p className="font-outfit font-bold text-white text-xs leading-none mb-0.5">Match Found!</p><p className="text-[10px] text-gray-500">A+ donor nearby</p></div>
            </div>
            <div className="absolute right-[-56px] bottom-36 bg-[#1E1E2E]/90 backdrop-blur-xl border border-white/8 rounded-2xl px-3 py-2.5 flex items-center gap-2.5 shadow-xl" style={{ animation: 'phoneFloat 4s ease-in-out infinite 1.5s' }}>
              <span className="text-2xl">⭐</span>
              <div><p className="font-outfit font-bold text-white text-xs leading-none mb-0.5">+200 Points</p><p className="text-[10px] text-gray-500">Donation complete</p></div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-600 text-xs font-medium tracking-wide opacity-0" style={{ animation: 'fadeInDelay 1s ease 1.5s forwards' }}>
          <style>{`@keyframes fadeInDelay { to { opacity: 1; } }`}</style>
          <div className="w-6 h-9 border-2 border-white/20 rounded-xl flex justify-center pt-1.5">
            <div className="w-1 h-2 bg-white/40 rounded-full" style={{ animation: 'scrollWheel 2s ease-in-out infinite' }} />
          </div>
          <style>{`@keyframes scrollWheel { 0%{transform:translateY(0);opacity:1} 100%{transform:translateY(8px);opacity:0} }`}</style>
          Scroll to explore
        </div>
      </section>

      {/* ===== BLOOD TICKER ===== */}
      <div className="border-y border-white/[0.06] bg-[#E11D48]/4 overflow-hidden py-3">
        <div className="ticker-track flex gap-0 w-max">
          {[...bloodTypes, ...bloodTypes].map((b, i) => (
            <div key={i} className="flex items-center gap-2 px-8 border-r border-white/6 text-xs text-gray-500 font-medium whitespace-nowrap">
              <span className={`font-outfit font-extrabold text-base ${b.status === 'Available' ? 'text-[#E11D48]' : 'text-[#FF4D6D] animate-pulse'}`}>{b.type}</span>
              {b.status}
            </div>
          ))}
        </div>
      </div>

      {/* ===== HOW IT WORKS ===== */}
      <section className="py-24 px-6" id="how-it-works">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block bg-[#E11D48]/10 border border-[#E11D48]/20 text-[#FDA4AF] text-[11px] font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">Simple Process</span>
            <h2 className="font-outfit font-black text-4xl md:text-5xl tracking-tight mb-4">How Hayat Works</h2>
            <p className="text-gray-400 text-lg max-w-lg mx-auto">From sign-up to saving a life in minutes.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { n:'01', icon:'👤', title:'Create Profile',   desc:'Sign up and set your blood type, location, and health profile. Takes under 2 minutes.' },
              { n:'02', icon:'🔗', title:'Get Matched',      desc:'Our system instantly matches you with nearby hospitals and patients who need your blood type.' },
              { n:'03', icon:'🩸', title:'Donate',           desc:'Show up at the partner hospital, complete the pre-donation form, and donate. Simple as that.' },
              { n:'04', icon:'⭐', title:'Earn Rewards',     desc:'Level up, earn points, and redeem exclusive rewards for your heroic contributions.' },
            ].map((step, i) => (
              <motion.div key={step.n} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }}
                className="glass-card p-8 relative">
                <p className="font-outfit font-black text-5xl text-[#E11D48]/15 mb-4 tracking-tight">{step.n}</p>
                <div className="w-13 h-13 bg-[#E11D48]/10 border border-[#E11D48]/20 rounded-2xl flex items-center justify-center text-2xl mb-5">{step.icon}</div>
                <h3 className="font-outfit font-bold text-lg mb-2">{step.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FEATURES ===== */}
      <section className="py-24 px-6 bg-[#0F0F18]" id="features">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block bg-[#E11D48]/10 border border-[#E11D48]/20 text-[#FDA4AF] text-[11px] font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">Platform Features</span>
            <h2 className="font-outfit font-black text-4xl md:text-5xl tracking-tight mb-4">Built for Donors &amp; Patients</h2>
            <p className="text-gray-400 text-lg max-w-lg mx-auto">Everything you need to connect, donate, and make an impact.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <motion.div key={f.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} viewport={{ once: true }}
                className="glass-card glass-card-hover p-8">
                <div className={`w-13 h-13 rounded-2xl flex items-center justify-center mb-5 border ${
                  f.color === 'red'     ? 'bg-red-950/40 border-red-900/50 text-[#E11D48]' :
                  f.color === 'emerald' ? 'bg-emerald-950/40 border-emerald-900/50 text-emerald-400' :
                  f.color === 'purple'  ? 'bg-purple-950/40 border-purple-900/50 text-purple-400' :
                  f.color === 'gold'    ? 'bg-yellow-950/40 border-yellow-900/50 text-yellow-400' :
                                          'bg-blue-950/40 border-blue-900/50 text-blue-400'
                }`}>
                  <f.icon size={26} />
                </div>
                <h3 className="font-outfit font-bold text-lg mb-2">{f.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== IMPACT STATS ===== */}
      <section className="py-24 px-6 relative overflow-hidden" id="impact">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[600px] h-[600px] rounded-full opacity-8" style={{ background: 'radial-gradient(circle, rgba(225,29,72,0.12), transparent 70%)' }} />
        </div>
        <div className="max-w-[1200px] mx-auto relative">
          <div className="text-center mb-16">
            <span className="inline-block bg-[#E11D48]/10 border border-[#E11D48]/20 text-[#FDA4AF] text-[11px] font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">Our Impact</span>
            <h2 className="font-outfit font-black text-4xl md:text-5xl tracking-tight mb-4">Numbers That <span className="gradient-text">Matter</span></h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon:'🩸', value:'12,400+', label:'Active Donors',     desc:'Verified donors ready to help' },
              { icon:'❤️', value:'8,900+',  label:'Lives Saved',       desc:'Patients helped by this platform' },
              { icon:'🏥', value:'340+',    label:'Partner Hospitals', desc:'Hospitals across the country' },
              { icon:'⚡', value:'~4 min',  label:'Avg. Match Time',   desc:'Request to donor notification' },
            ].map((s, i) => (
              <motion.div key={s.label} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }}
                className="glass-card glass-card-hover p-8 text-center">
                <span className="text-4xl block mb-4">{s.icon}</span>
                <p className="font-outfit font-black text-4xl tracking-tight mb-1">{s.value}</p>
                <p className="text-[#E11D48] font-outfit font-bold text-sm mb-2">{s.label}</p>
                <p className="text-gray-500 text-xs leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== BLOOD TYPES ===== */}
      <section className="py-24 px-6 bg-[#0F0F18]" id="blood-types">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block bg-[#E11D48]/10 border border-[#E11D48]/20 text-[#FDA4AF] text-[11px] font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">Compatibility</span>
            <h2 className="font-outfit font-black text-4xl md:text-5xl tracking-tight mb-4">Find Your Blood Type</h2>
            <p className="text-gray-400 text-lg">All blood types needed. See current demand and availability.</p>
          </div>
          <div className="grid grid-cols-4 lg:grid-cols-8 gap-4">
            {bloodTypes.map((b, i) => (
              <motion.div key={b.type} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.05 }} viewport={{ once: true }}
                whileHover={{ y: -6 }}
                className={`glass-card p-6 text-center cursor-pointer transition-colors duration-300 ${
                  b.status === 'Critical' ? 'border-[#E11D48]/40 bg-[#E11D48]/5' :
                  b.status === 'Urgent'   ? 'border-[#E11D48]/25' : ''
                }`}>
                <p className="font-outfit font-black text-2xl mb-3">{b.type}</p>
                <div className={`w-2.5 h-2.5 rounded-full mx-auto mb-2 ${
                  b.color === 'emerald' ? 'bg-emerald-400' :
                  b.color === 'yellow'  ? 'bg-yellow-400' :
                                          `bg-[#E11D48] ${b.pulse ? 'pulse-critical' : ''}`
                }`} />
                <p className="text-[10px] text-gray-500 font-semibold uppercase tracking-wide">{b.status}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="py-24 px-6" id="testimonials">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block bg-[#E11D48]/10 border border-[#E11D48]/20 text-[#FDA4AF] text-[11px] font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">Real Stories</span>
            <h2 className="font-outfit font-black text-4xl md:text-5xl tracking-tight mb-4">Heroes Among Us</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {testimonials.map((t, i) => (
              <motion.div key={t.name} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }}
                className={`glass-card p-8 relative ${t.featured ? 'border-[#E11D48]/20 bg-[#E11D48]/5' : ''}`}>
                {t.featured && <span className="absolute top-5 right-5 bg-yellow-500/15 text-yellow-400 border border-yellow-500/20 text-[11px] font-bold px-2.5 py-1 rounded-full">⭐ Top Donor</span>}
                <p className="text-gray-400 text-sm leading-loose mb-6 pt-2">{t.quote}</p>
                <div className="flex items-center gap-3.5">
                  <div className={`w-11 h-11 rounded-full bg-gradient-to-br ${t.gradient} flex items-center justify-center font-outfit font-extrabold text-lg text-white`}>{t.initials}</div>
                  <div>
                    <p className="font-outfit font-bold text-sm text-white">{t.name}</p>
                    <p className="text-[11px] text-gray-500">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="py-28 px-6 relative overflow-hidden text-center" style={{ background: 'linear-gradient(135deg,#0F0518,#1A0010,#0A0010)' }}>
        <div className="absolute top-0 right-0 w-[500px] h-[500px] -translate-y-1/2 opacity-25" style={{ background: 'radial-gradient(circle,#E11D48,transparent 70%)', filter:'blur(80px)' }} />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] translate-y-1/2 opacity-15" style={{ background: 'radial-gradient(circle,#7C3AED,transparent 70%)', filter:'blur(80px)' }} />
        <div className="max-w-lg mx-auto relative">
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-[#E11D48] to-[#881337] flex items-center justify-center mx-auto mb-8 shadow-[0_16px_48px_rgba(225,29,72,0.4)]" style={{ animation: 'ctaPulse 3s ease-in-out infinite' }}>
            <style>{`@keyframes ctaPulse { 0%,100%{transform:scale(1)} 50%{transform:scale(1.05)} }`}</style>
            <Heart size={36} fill="white" className="text-white" />
          </div>
          <h2 className="font-outfit font-black text-4xl md:text-5xl tracking-tight mb-4">Ready to Save a Life?</h2>
          <p className="text-white/60 text-lg leading-relaxed mb-10">Join thousands of heroes already on Hayat. Your registration takes 2 minutes.</p>
          <div className="flex gap-3 justify-center flex-wrap">
            <Button variant="white" size="xl" onClick={() => navigate('/login')}>Start as a Donor</Button>
            <Button variant="outline" size="xl" onClick={() => navigate('/login')}>Request Blood</Button>
          </div>
          <p className="text-white/25 text-sm mt-5">Free to join · No hidden fees · Available 24/7</p>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="border-t border-white/[0.06] bg-[#0A0A0F] px-6 py-16">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
            <div className="col-span-2 md:col-span-1">
              <Link to="/" className="inline-flex items-center gap-2 text-white font-outfit font-extrabold text-lg no-underline mb-3">
                <div className="w-8 h-8 rounded-xl bg-[#E11D48]/15 border border-[#E11D48]/30 flex items-center justify-center"><Heart size={16} fill="#E11D48" className="text-[#E11D48]" /></div>
                Hayat
              </Link>
              <p className="text-gray-600 text-sm mb-4">Give Blood. Save Lives. Be a Hero.</p>
            </div>
            {[
              { title:'Platform', links:['For Donors','For Patients','For Hospitals','Rewards Program'] },
              { title:'Company',  links:['About Hayat','Our Mission','Blog','Careers'] },
              { title:'Support',  links:['Help Center','Contact Us','Privacy Policy','Terms of Use'] },
            ].map(col => (
              <div key={col.title}>
                <h4 className="font-outfit font-bold text-sm text-white mb-4">{col.title}</h4>
                <ul className="space-y-2.5 list-none p-0 m-0">
                  {col.links.map(l => <li key={l}><a href="#" className="text-gray-600 hover:text-[#E11D48] text-sm no-underline transition-colors">{l}</a></li>)}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-white/[0.06] pt-6 flex items-center justify-between flex-wrap gap-3">
            <p className="text-gray-600 text-sm">© 2026 Hayat. All rights reserved. Made with ❤️ to save lives.</p>
            <div className="flex gap-1">
              <button className="text-[#E11D48] border border-[#E11D48]/40 text-xs font-outfit font-bold px-3 py-1.5 rounded-lg">EN</button>
              <button className="text-gray-500 border border-white/8 text-xs font-outfit font-bold px-3 py-1.5 rounded-lg hover:text-[#E11D48]">عربي</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
