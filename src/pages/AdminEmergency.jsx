import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PhoneCall, MapPin, Search, AlertOctagon, Check, Percent } from 'lucide-react'
import Navbar from '../components/Navbar'
import PremiumBackground from '../components/PremiumBackground'
import GlassCard from '../components/GlassCard'
import Button from '../components/Button'

const MOCK_HOSPITALS = [
  { id: 1, name: "King Fahad Hospital", lat: 24.7136, lon: 46.6753, city: "Riyadh" },
  { id: 2, name: "Riyadh Medical Center", lat: 24.6865, lon: 46.7212, city: "Riyadh" }
]

const BLOOD_TYPES = ['A+','A-','B+','B-','AB+','AB-','O+','O-']

export default function AdminEmergency() {
  const [hospital, setHospital] = useState(MOCK_HOSPITALS[0].id)
  const [bloodType, setBloodType] = useState('O-')
  const [radius, setRadius] = useState(30)
  
  const [isCalling, setIsCalling] = useState(false)
  const [results, setResults] = useState(null)

  const handleTrigger = () => {
    setIsCalling(true)
    // Simulate Supabase RPC: api_find_nearby_donors(lat, lon, bloodType, radius)
    setTimeout(() => {
      setIsCalling(false)
      setResults([
        { id: 101, name: 'Ahmed Al-Rashidi', dist: '4.2 km', score: 98.5, showRate: '100%', matchText: 'Perfect' },
        { id: 102, name: 'Sami Mansour', dist: '12.1 km', score: 87.0, showRate: '85%', matchText: 'High' },
        { id: 103, name: 'Fahad O.', dist: '28.5 km', score: 62.1, showRate: '50%', matchText: 'Moderate' },
      ])
    }, 1500)
  }

  return (
    <div className="min-h-screen bg-[#0A0A0F] text-white">
      <PremiumBackground />
      <Navbar />

      <div className="max-w-[1000px] mx-auto px-6 pt-28 pb-16">
        <div className="text-center mb-10">
          <div className="w-16 h-16 rounded-2xl bg-red-500/20 border border-red-500/30 flex items-center justify-center mx-auto mb-4 animate-pulse shadow-[0_0_40px_rgba(239,68,68,0.3)]">
            <AlertOctagon size={32} className="text-red-500" />
          </div>
          <h1 className="font-outfit font-black text-4xl mb-2 text-red-50">Emergency Responder Call</h1>
          <p className="text-red-200/70 max-w-lg mx-auto">
            Bypass automated scanning and immediately locate the best matching donors for a specific hospital based on exact GPS distance, reliability, and blood compatibility.
          </p>
        </div>

        <GlassCard className="p-8 border-red-900/40">
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {/* Blood Bank Selector */}
            <div>
              <label className="text-gray-400 text-xs font-bold uppercase tracking-wider block mb-2">1. Origin Blood Bank</label>
              <div className="relative">
                <MapPin size={16} className="absolute left-4 top-3.5 text-gray-500" />
                <select 
                  className="w-full bg-black/50 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-sm text-white focus:border-red-500/50 outline-none appearance-none"
                  value={hospital}
                  onChange={(e) => setHospital(Number(e.target.value))}
                >
                  {MOCK_HOSPITALS.map(h => <option key={h.id} value={h.id}>{h.name} ({h.city})</option>)}
                </select>
              </div>
              <p className="text-[10px] text-gray-500 mt-2 ml-1">Uses precise GPS coords for RPC.</p>
            </div>

            {/* Target Blood */}
            <div>
              <label className="text-gray-400 text-xs font-bold uppercase tracking-wider block mb-2">2. Blood Group Needed</label>
              <select 
                  className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-red-500/50 outline-none appearance-none"
                  value={bloodType}
                  onChange={(e) => setBloodType(e.target.value)}
                >
                  {BLOOD_TYPES.map(h => <option key={h} value={h}>{h}</option>)}
              </select>
            </div>

            {/* Radius */}
            <div>
              <label className="text-gray-400 text-xs font-bold uppercase tracking-wider block mb-2">3. Search Radius (KM)</label>
              <div className="flex items-center gap-4">
                <input 
                  type="range" min="5" max="100" value={radius} 
                  onChange={(e) => setRadius(e.target.value)}
                  className="flex-1 accent-red-500"
                />
                <span className="font-outfit font-black text-xl text-red-400 w-12 text-right">{radius}</span>
              </div>
            </div>
          </div>

          <Button 
            variant="danger" size="xl" fullWidth 
            onClick={handleTrigger} loading={isCalling}
            className="!text-lg tracking-widest uppercase py-5"
          >
            <PhoneCall size={20} /> Trigger RPC `api_find_nearby_donors`
          </Button>
        </GlassCard>

        {/* Results Area */}
        <AnimatePresence>
          {results && (
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="mt-10">
              <div className="flex justify-between items-end mb-4">
                <h3 className="font-outfit font-bold text-2xl">RPC Results (Raw Matches)</h3>
                <span className="text-sm text-emerald-400 font-bold bg-emerald-500/10 px-3 py-1 rounded-full">Alerts sent to {results.length} donors.</span>
              </div>
              
              <div className="space-y-3">
                {results.map((donor, i) => (
                  <GlassCard key={donor.id} className="p-4 flex items-center justify-between border-l-4 border-l-emerald-500">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-black/30 rounded-full flex items-center justify-center font-bold text-gray-500">#{i+1}</div>
                      <div>
                        <p className="font-bold text-lg">{donor.name}</p>
                        <div className="flex items-center gap-3 text-xs text-gray-400 mt-1">
                          <span className="flex items-center gap-1"><MapPin size={12}/> {donor.dist}</span>
                          <span className="flex items-center gap-1"><Check size={12}/> History: {donor.showRate}</span>
                        </div>
                      </div>
                    </div>
                    {/* Admin Match Score Detail (Percentage Breakdown) */}
                    <div className="bg-emerald-950/30 border border-emerald-900/50 rounded-xl px-4 py-2 text-right">
                      <p className="text-[10px] uppercase font-bold text-emerald-500 tracking-wider mb-0.5">Algorithm Score</p>
                      <p className="font-outfit font-black text-2xl text-emerald-400">{donor.score}<span className="text-sm">%</span></p>
                    </div>
                  </GlassCard>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
