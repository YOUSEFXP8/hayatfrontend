import Navbar from '../components/Navbar'
import PremiumBackground from '../components/PremiumBackground'
import GlassCard from '../components/GlassCard'
import Button from '../components/Button'
import BloodBadge from '../components/BloodBadge'
import { motion } from 'framer-motion'
import { useAuthStore } from '../store/authStore'
import { User, MapPin, Weight, Ruler, Phone, Pill, Edit3 } from 'lucide-react'

// Mock profile data — replace with useDonorProfile hook + Supabase
const MOCK_PROFILE = {
  full_name:   'Ahmed Al-Rashidi',
  blood_group: 'A+',
  donor_code:  'HAY-2024-001',
  age:         28,
  city:        'Riyadh',
  weight_kg:   75,
  height_cm:   178,
  mobile:      '+966 50 123 4567',
  medications: 'None',
  availability:'Weekends',
}

export default function ProfilePage() {
  const { user } = useAuthStore()

  const fields = [
    { icon: User,    label: 'Age',          value: MOCK_PROFILE.age + ' years', field: 'age' },
    { icon: MapPin,  label: 'City',         value: MOCK_PROFILE.city,           field: 'city' },
    { icon: Weight,  label: 'Weight',       value: MOCK_PROFILE.weight_kg + ' kg', field: 'weight_kg' },
    { icon: Ruler,   label: 'Height',       value: MOCK_PROFILE.height_cm + ' cm', field: 'height_cm' },
    { icon: Phone,   label: 'Mobile',       value: MOCK_PROFILE.mobile,         field: 'mobile' },
    { icon: Pill,    label: 'Medications',  value: MOCK_PROFILE.medications,    field: 'medications' },
  ]

  return (
    <div className="min-h-screen bg-[#0A0A0F] text-white">
      <PremiumBackground />
      <Navbar />

      <div className="max-w-[700px] mx-auto px-6 pt-28 pb-16">
        {/* Profile header card */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="rounded-[24px] p-7 mb-8 flex items-center gap-6 flex-wrap"
          style={{ background: 'linear-gradient(135deg,#E11D48,#881337)', boxShadow: '0 16px 48px rgba(225,29,72,0.35)' }}>
          <BloodBadge type={MOCK_PROFILE.blood_group} size="lg" className="!w-20 !h-20 !text-2xl !bg-white !text-[#E11D48] flex-shrink-0" />
          <div className="flex-1">
            <h1 className="font-outfit font-black text-2xl text-white">{MOCK_PROFILE.full_name}</h1>
            <p className="text-white/70 text-sm mt-0.5">{MOCK_PROFILE.donor_code}</p>
            <span className="inline-block mt-2 bg-black/25 text-white text-xs px-3 py-1 rounded-full">Tap fields to edit</span>
          </div>
        </motion.div>

        {/* Gamification Badges */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mb-8">
          <h2 className="font-outfit font-bold text-lg mb-4 text-white">Earned Badges</h2>
          <div className="grid grid-cols-2 gap-4">
            <GlassCard className="p-4 flex flex-col items-center text-center bg-gradient-to-b from-orange-500/10 to-transparent border-orange-500/20">
              <span className="text-4xl block mb-2 drop-shadow-[0_0_15px_rgba(249,115,22,0.4)]">🥉</span>
              <p className="font-outfit font-bold text-sm text-orange-400">Bronze Drop</p>
              <p className="text-[10px] text-gray-500 mt-1">First donation completed</p>
            </GlassCard>
            
            <GlassCard className="p-4 flex flex-col items-center text-center bg-gradient-to-b from-emerald-500/10 to-transparent border-emerald-500/20">
              <span className="text-4xl block mb-2 drop-shadow-[0_0_15px_rgba(16,185,129,0.4)]">🌙</span>
              <p className="font-outfit font-bold text-sm text-emerald-400">Ramadan Hero</p>
              <p className="text-[10px] text-gray-500 mt-1">Donated during Ramadan</p>
            </GlassCard>
          </div>
        </motion.div>

        {/* Fields */}
        <div className="space-y-3">
          {fields.map((f, i) => (
            <motion.div key={f.field} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.06 }}>
              <GlassCard hover className="px-5 py-4 flex items-center gap-4">
                <f.icon size={18} className="text-gray-500 flex-shrink-0" />
                <span className="text-gray-500 text-sm flex-1">{f.label}</span>
                <span className="font-medium text-white text-sm">{f.value}</span>
                <Edit3 size={14} className="text-[#E11D48]/50" />
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
