import { useState } from 'react'
import { motion } from 'framer-motion'
import { Activity, AlertOctagon, PhoneCall, CheckCircle2, Search, ArrowRight, TrendingUp } from 'lucide-react'
import Navbar from '../components/Navbar'
import PremiumBackground from '../components/PremiumBackground'
import GlassCard from '../components/GlassCard'
import Button from '../components/Button'

// Mock Data for Admin Dashboard based on FastAPI endpoints
const MOCK_FORECAST = [
  { day: 'Mon', A_pos: 12, O_neg: 4, AB_pos: 2 },
  { day: 'Tue', A_pos: 15, O_neg: 6, AB_pos: 3 },
  { day: 'Wed', A_pos: 18, O_neg: 8, AB_pos: 3 }, // Demand spike prediction
  { day: 'Thu', A_pos: 11, O_neg: 3, AB_pos: 1 },
]

const MOCK_ALERTS = [
  { id: 1, hospital: 'King Fahad Hospital', blood: 'O-', current: 3, status: 'Critical', threshold: 5 },
  { id: 2, hospital: 'Riyadh Medical City', blood: 'B-', current: 12, status: 'Low', threshold: 15 },
]

export default function AdminDashboard() {
  const [isScanning, setIsScanning] = useState(false)
  const [scanResult, setScanResult] = useState(null)

  const handleManualScan = () => {
    setIsScanning(true)
    // Simulate FastAPI POST /alerts/scan
    setTimeout(() => {
      setIsScanning(false)
      setScanResult('Scan complete! 12 donors matched for King Fahad Hospital (O-).')
    }, 2000)
  }

  return (
    <div className="min-h-screen bg-[#0A0A0F] text-white">
      <PremiumBackground />
      <Navbar />

      <div className="max-w-[1200px] mx-auto px-6 pt-28 pb-16">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-10 gap-4">
          <div>
            <span className="inline-block bg-[#E11D48]/10 text-[#E11D48] border border-[#E11D48]/20 text-xs font-bold uppercase px-3 py-1 rounded-full mb-3">Admin Portal</span>
            <h1 className="font-outfit font-black text-3xl">National Demand Overview</h1>
            <p className="text-gray-400 text-sm mt-1">Real-time blood stock monitoring & ML demand forecasting</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" size="md" onClick={handleManualScan} loading={isScanning}>
              <Search size={16} /> Run System Scan (Auto-Alert)
            </Button>
            <Button variant="primary" size="md" onClick={() => window.location.href = '/admin/emergency'} className="bg-red-600 hover:bg-red-700">
              <PhoneCall size={16} /> Emergency Call Room
            </Button>
          </div>
        </div>

        {scanResult && (
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 p-4 rounded-xl mb-8 flex items-center gap-3">
            <CheckCircle2 size={20} />
            <p className="font-medium text-sm">{scanResult}</p>
          </motion.div>
        )}

        <div className="grid lg:grid-cols-3 gap-6">
          
          {/* Active Shortages Box */}
          <GlassCard className="lg:col-span-1 p-6 border-red-900/40 border">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center text-red-500">
                <AlertOctagon size={20} />
              </div>
              <div>
                <h2 className="font-outfit font-bold text-lg">Active Shortages</h2>
                <p className="text-xs text-red-400">Requires immediate attention</p>
              </div>
            </div>

            <div className="space-y-4">
              {MOCK_ALERTS.map(alert => (
                <div key={alert.id} className="bg-black/30 border border-white/5 rounded-xl p-4">
                  <div className="flex justify-between items-start mb-2">
                    <p className="font-bold text-sm">{alert.hospital}</p>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${alert.status === 'Critical' ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 'bg-orange-500/20 text-orange-400 border border-orange-500/30'}`}>
                      {alert.status}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-8 h-8 rounded-full bg-[#E11D48] text-white font-black text-xs flex items-center justify-center shadow-[0_0_12px_rgba(225,29,72,0.4)]">
                        {alert.blood}
                      </span>
                      <p className="text-2xl font-black font-outfit">{alert.current} <span className="text-xs font-normal text-gray-400">/ {alert.threshold} min units</span></p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <Button variant="ghost" fullWidth className="mt-4 text-red-400 hover:bg-red-500/10">View All Alerts <ArrowRight size={14}/></Button>
          </GlassCard>

          {/* ML Forecast Box - Hackathon Mockup for /forecast endpoint */}
          <GlassCard className="lg:col-span-2 p-6 flex flex-col">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400">
                  <TrendingUp size={20} />
                </div>
                <div>
                  <h2 className="font-outfit font-bold text-lg">7-Day Demand Forecast (ML)</h2>
                  <p className="text-xs text-gray-400">Gradient Boosting Engine — MAE: 0.92</p>
                </div>
              </div>
              <select className="bg-black/40 border border-white/10 text-xs px-3 py-1.5 rounded-lg text-gray-300 outline-none">
                <option>All Hospitals (National)</option>
                <option>King Fahad Hospital</option>
              </select>
            </div>

            {/* Mock Chart Area */}
            <div className="flex-1 bg-[#16161F] border border-white/5 rounded-2xl p-6 flex flex-col justify-end min-h-[250px] relative">
              <div className="absolute top-4 left-4 flex gap-4 text-[10px] font-bold uppercase text-gray-500">
                <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-blue-500" /> A+ Demand</span>
                <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-red-500" /> O- Demand</span>
              </div>
              
              {/* Fake Columns */}
              <div className="flex justify-between items-end h-[160px] border-b border-white/10 pb-2">
                {MOCK_FORECAST.map((d, i) => (
                  <div key={i} className="flex flex-col items-center gap-2 group relative">
                    {/* Tooltip */}
                    <div className="absolute -top-10 opacity-0 group-hover:opacity-100 transition-opacity bg-black/80 text-[10px] px-2 py-1 rounded border border-white/10 whitespace-nowrap">
                      A+: {d.A_pos} | O-: {d.O_neg}
                    </div>
                    {/* Bars */}
                    <div className="flex gap-1 items-end h-[120px]">
                      <div className="w-6 md:w-10 bg-gradient-to-t from-blue-900 to-blue-500 rounded-t-sm" style={{ height: `${(d.A_pos/20)*100}%` }} />
                      <div className="w-6 md:w-10 bg-gradient-to-t from-red-900 to-red-500 rounded-t-sm" style={{ height: `${(d.O_neg/20)*100}%` }} />
                    </div>
                    <span className="text-xs text-gray-400 font-medium">{d.day}</span>
                  </div>
                ))}
              </div>
            </div>
            <p className="text-xs text-center text-gray-500 mt-4">⚠️ Model predicts a spike in O- and A+ demand on Wednesday.</p>
          </GlassCard>

        </div>
      </div>
    </div>
  )
}
