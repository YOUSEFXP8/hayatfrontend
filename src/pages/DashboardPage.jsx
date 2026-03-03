import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart, Plus, AlertTriangle, CheckCircle, Clock, Droplets } from 'lucide-react'
import Navbar from '../components/Navbar'
import PremiumBackground from '../components/PremiumBackground'
import GlassCard from '../components/GlassCard'
import Button from '../components/Button'
import BloodBadge from '../components/BloodBadge'
import { useAuthStore } from '../store/authStore'
import { supabase } from '../lib/supabase'
import { useEffect, useState } from 'react'

// Mock urgent requests — replace with Supabase real-time queries
const MOCK_REQUESTS = [
  { id: 1, blood_group: 'O-',  hospital_name: 'King Fahad Hospital',    units_needed: 3, urgency: 'critical', city: 'Riyadh' },
  { id: 2, blood_group: 'AB+', hospital_name: 'Riyadh Medical Center',  units_needed: 2, urgency: 'high',     city: 'Riyadh' },
  { id: 3, blood_group: 'A+',  hospital_name: 'King Khalid Hospital',   units_needed: 1, urgency: 'medium',   city: 'Jeddah' },
]

const urgencyStyle = {
  critical: { label: 'CRITICAL', color: 'text-[#E11D48]',   icon: AlertTriangle, bg: 'bg-[#E11D48]/10 border-[#E11D48]/30' },
  high:     { label: 'HIGH',     color: 'text-orange-400',  icon: Clock,         bg: 'bg-orange-500/10 border-orange-500/30' },
  medium:   { label: 'MEDIUM',   color: 'text-yellow-400',  icon: Clock,         bg: 'bg-yellow-500/10 border-yellow-500/30' },
}

export default function DashboardPage() {
  const navigate = useNavigate()
  const { user } = useAuthStore()
  const [requests, setRequests] = useState(MOCK_REQUESTS)

  // TODO: Replace with real Supabase real-time query:
  // useEffect(() => {
  //   const channel = supabase.channel('blood_requests')
  //     .on('postgres_changes', { event: '*', schema: 'public', table: 'blood_requests' }, payload => {
  //       // refresh requests
  //     }).subscribe()
  //   return () => supabase.removeChannel(channel)
  // }, [])

  return (
    <div className="min-h-screen bg-[#0A0A0F] text-white">
      <PremiumBackground />
      <Navbar />

      <div className="max-w-[1200px] mx-auto px-6 pt-28 pb-16">
        {/* Welcome hero card */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="rounded-[28px] p-8 mb-10 flex items-center justify-between flex-wrap gap-6"
          style={{ background: 'linear-gradient(135deg,rgba(225,29,72,0.8),rgba(136,19,55,0.6))', border: '1px solid rgba(255,255,255,0.1)' }}>
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
              <Heart size={32} fill="white" className="text-white animate-pulse" />
            </div>
            <div>
              <h1 className="font-outfit font-black text-3xl">Welcome, Hero! 👋</h1>
              <p className="text-white/70 text-sm mt-1">{user?.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <GlassCard className="px-4 py-2 !bg-black/25 !border-white/10 flex items-center gap-2">
              <div className="flex -space-x-1 mr-1">
                <span className="text-sm bg-orange-950 rounded-full border border-orange-500/30">🥉</span>
                <span className="text-sm bg-emerald-950 rounded-full border border-emerald-500/30">🌙</span>
              </div>
              <div>
                <p className="font-outfit font-bold text-xs text-white leading-none mb-0.5">Level 1</p>
                <p className="text-[10px] text-[#F59E0B] leading-none">200 pts</p>
              </div>
            </GlassCard>
            <Button variant="white" size="md" onClick={() => navigate('/create-request')}>
              <Plus size={16} /> Request
            </Button>
          </div>
        </motion.div>

        {/* Stats bar */}
        <div className="grid grid-cols-3 gap-4 mb-10">
          {[
            { icon: Droplets, label: 'Donations',     value: '1',      color: 'text-[#E11D48]' },
            { icon: Heart,    label: 'Lives Helped',  value: '3',      color: 'text-emerald-400' },
            { icon: CheckCircle, label: 'Points',     value: '200',    color: 'text-yellow-400' },
          ].map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
              <GlassCard className="p-5 text-center">
                <s.icon size={20} className={`mx-auto mb-2 ${s.color}`} />
                <p className={`font-outfit font-black text-2xl ${s.color}`}>{s.value}</p>
                <p className="text-gray-500 text-xs mt-0.5">{s.label}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {/* Urgent requests */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-outfit font-bold text-xl">Urgent Requests</h2>
          <span className="bg-[#E11D48]/10 border border-[#E11D48]/20 text-[#E11D48] text-xs font-bold px-3 py-1 rounded-full">
            {requests.length} active
          </span>
        </div>

        <div className="space-y-4">
          {requests.map((req, i) => {
            const urg = urgencyStyle[req.urgency] ?? urgencyStyle.medium
            
            // Mock dynamic match visualizer
            const matchScoreUI = req.blood_group === 'O-' || req.blood_group === 'A+'
              ? { icon: '🟢', text: 'High Match', bg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' }
              : { icon: '🟡', text: 'Moderate Match', bg: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20' }

            return (
              <motion.div key={req.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }}>
                <GlassCard hover className="p-5 flex items-center gap-4 flex-wrap relative overflow-hidden">
                  <BloodBadge type={req.blood_group} size="lg" />
                  
                  <div className="flex-1 min-w-[160px]">
                    <p className="font-outfit font-bold text-base text-white">{req.hospital_name}</p>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-gray-500 text-xs flex items-center gap-1">
                        <Droplets size={12} /> {req.units_needed} Units
                      </span>
                      <span className="text-gray-500 text-xs">·</span>
                      <span className="text-gray-500 text-xs">{req.city}</span>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-2">
                    <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-bold ${urg.bg} ${urg.color}`}>
                      <urg.icon size={12} /> {urg.label}
                    </div>
                    {/* Visual Match UI for Donor (No percentages) */}
                    <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[10px] font-bold ${matchScoreUI.bg}`}>
                      {matchScoreUI.icon} {matchScoreUI.text}
                    </div>
                  </div>

                  <div className="w-full h-px bg-white/5 my-1 md:hidden" />
                  <Button variant="primary" size="sm" className="w-full md:w-auto">Donate Now</Button>
                </GlassCard>
              </motion.div>
            )
          })}

          {requests.length === 0 && (
            <GlassCard className="p-12 text-center">
              <CheckCircle size={48} className="text-emerald-400 mx-auto mb-3" />
              <p className="text-gray-400">No urgent requests nearby right now.</p>
            </GlassCard>
          )}
        </div>
      </div>
    </div>
  )
}
