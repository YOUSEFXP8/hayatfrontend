import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { User, Bell, Globe, Lock, Shield, LogOut, ChevronRight } from 'lucide-react'
import Navbar from '../components/Navbar'
import PremiumBackground from '../components/PremiumBackground'
import GlassCard from '../components/GlassCard'
import { useAuthStore } from '../store/authStore'

const Section = ({ title }) => (
  <p className="text-[#E11D48] font-outfit font-bold text-xs uppercase tracking-widest mt-8 mb-3 px-1">{title}</p>
)

function SettingRow({ icon: Icon, label, subtitle, trailing, onClick, danger }) {
  return (
    <GlassCard hover onClick={onClick} className={`flex items-center gap-4 px-5 py-4 mb-2.5 cursor-pointer ${danger ? 'border-red-900/30 bg-red-950/10' : ''}`}>
      <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${danger ? 'bg-red-500/15' : 'bg-white/6'}`}>
        <Icon size={18} className={danger ? 'text-red-400' : 'text-gray-400'} />
      </div>
      <div className="flex-1">
        <p className={`text-sm font-medium ${danger ? 'text-red-400' : 'text-white'}`}>{label}</p>
        {subtitle && <p className="text-gray-600 text-xs mt-0.5">{subtitle}</p>}
      </div>
      {trailing ?? <ChevronRight size={16} className="text-gray-700" />}
    </GlassCard>
  )
}

export default function SettingsPage() {
  const { signOut } = useAuthStore()
  const navigate    = useNavigate()

  const handleSignOut = async () => {
    await signOut()
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-[#0A0A0F] text-white">
      <PremiumBackground />
      <Navbar />

      <div className="max-w-[600px] mx-auto px-6 pt-28 pb-16">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-outfit font-black text-3xl mb-1">Settings</h1>
          <p className="text-gray-500 text-sm mb-6">Manage your account and preferences.</p>

          <Section title="Account" />
          <SettingRow icon={User}  label="Edit Profile"   onClick={() => navigate('/profile')} />
          <SettingRow icon={Bell}  label="Notifications"  subtitle="Push notifications enabled"
            trailing={<input type="checkbox" defaultChecked className="accent-[#E11D48] w-4 h-4" />} />
          <SettingRow icon={Globe} label="Language"       subtitle="English" />

          <Section title="Security" />
          <SettingRow icon={Lock}   label="Change Password" />
          <SettingRow icon={Shield} label="Privacy Policy" />

          <Section title="" />
          <SettingRow icon={LogOut} label="Log Out" danger onClick={handleSignOut} />
        </motion.div>
      </div>
    </div>
  )
}
