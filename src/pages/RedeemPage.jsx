import { motion } from 'framer-motion'
import { Star, Gift, Lock } from 'lucide-react'
import Navbar from '../components/Navbar'
import PremiumBackground from '../components/PremiumBackground'
import GlassCard from '../components/GlassCard'
import Button from '../components/Button'

const REWARDS = [
  { id: 1, title: 'Starbucks Gift Card',    pts: 500,  icon: '☕', locked: false },
  { id: 2, title: 'Noon Shopping Voucher',  pts: 1000, icon: '🛍️', locked: false },
  { id: 3, title: 'Amazon Gift Card',       pts: 1500, icon: '📦', locked: true },
  { id: 4, title: 'Careem Free Rides',      pts: 800,  icon: '🚗', locked: true },
  { id: 5, title: 'Fitness Club Month',     pts: 2000, icon: '💪', locked: true },
  { id: 6, title: 'Gold Hero Badge',        pts: 5000, icon: '🏅', locked: true },
]

export default function RedeemPage() {
  const userPoints = 200

  return (
    <div className="min-h-screen bg-[#0A0A0F] text-white">
      <PremiumBackground />
      <Navbar />

      <div className="max-w-[1200px] mx-auto px-6 pt-28 pb-16">
        {/* XP Card */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="rounded-[24px] p-8 mb-10"
          style={{ background: 'linear-gradient(135deg,rgba(245,158,11,0.2),rgba(217,119,6,0.1))', border: '1px solid rgba(245,158,11,0.2)' }}>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-14 h-14 rounded-2xl bg-yellow-500/20 border border-yellow-500/30 flex items-center justify-center">
              <Star size={28} className="text-yellow-400" fill="currentColor" />
            </div>
            <div>
              <h1 className="font-outfit font-black text-2xl">Hayat Rewards</h1>
              <p className="text-gray-400 text-sm">Each donation earns points. Redeem for real rewards.</p>
            </div>
            <div className="ml-auto text-right">
              <p className="font-outfit font-black text-4xl text-yellow-400">{userPoints}</p>
              <p className="text-gray-500 text-xs">your points</p>
            </div>
          </div>
          {/* Progress bar */}
          <div className="bg-white/8 rounded-full h-2.5 overflow-hidden">
            <div className="h-full bg-gradient-to-r from-yellow-400 to-amber-500 rounded-full transition-all" style={{ width: `${(userPoints / 500) * 100}%` }} />
          </div>
          <div className="flex justify-between text-xs text-gray-500 mt-2">
            <span>Level 1</span>
            <span>{userPoints} / 500 pts to next reward</span>
          </div>
        </motion.div>

        <h2 className="font-outfit font-bold text-xl mb-6">Available Rewards</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {REWARDS.map((r, i) => (
            <motion.div key={r.id} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
              <GlassCard className={`p-6 relative ${r.locked ? 'opacity-60' : ''}`}>
                {r.locked && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-[20px] backdrop-blur-sm">
                    <Lock size={24} className="text-gray-400" />
                  </div>
                )}
                <span className="text-4xl block mb-4">{r.icon}</span>
                <h3 className="font-outfit font-bold text-base mb-1">{r.title}</h3>
                <p className="text-yellow-400 font-outfit font-bold text-sm mb-4">{r.pts} pts</p>
                <Button
                  variant={r.locked || userPoints < r.pts ? 'secondary' : 'primary'}
                  size="sm" fullWidth
                  disabled={r.locked || userPoints < r.pts}
                >
                  <Gift size={14} /> {r.locked ? 'Locked' : 'Redeem'}
                </Button>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
