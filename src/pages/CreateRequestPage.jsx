import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import PremiumBackground from '../components/PremiumBackground'
import GlassCard from '../components/GlassCard'
import Button from '../components/Button'

const schema = z.object({
  blood_group:    z.string().min(1, 'Required'),
  hospital_name:  z.string().min(2, 'Required'),
  units_needed:   z.coerce.number().min(1).max(10),
  urgency:        z.enum(['medium','high','critical']),
  notes:          z.string().optional(),
})

const BLOOD_TYPES = ['A+','A-','B+','B-','AB+','AB-','O+','O-']

export default function CreateRequestPage() {
  const navigate = useNavigate()
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(schema) })

  const onSubmit = async (data) => {
    // TODO: Insert into Supabase `blood_requests` table
    // const { error } = await supabase.from('blood_requests').insert({ ...data, status: 'active' })
    console.log('Request data:', data)
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen bg-[#0A0A0F] text-white">
      <PremiumBackground />
      <Navbar />
      <div className="max-w-lg mx-auto px-6 pt-28 pb-16">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-outfit font-black text-3xl mb-2">Request Blood</h1>
          <p className="text-gray-500 mb-8">Create an urgent blood request. Matching donors will be notified immediately.</p>

          <GlassCard className="p-8">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Blood type */}
              <div>
                <label className="text-gray-400 text-xs font-medium block mb-2">Blood Type Needed</label>
                <div className="grid grid-cols-4 gap-2">
                  {BLOOD_TYPES.map(t => (
                    <label key={t} className="cursor-pointer">
                      <input {...register('blood_group')} type="radio" value={t} className="sr-only peer" />
                      <div className="text-center py-2.5 rounded-xl border border-white/8 text-gray-400 text-sm font-outfit font-bold peer-checked:border-[#E11D48]/60 peer-checked:bg-[#E11D48]/10 peer-checked:text-[#E11D48] transition-all cursor-pointer">
                        {t}
                      </div>
                    </label>
                  ))}
                </div>
                {errors.blood_group && <p className="text-red-400 text-xs mt-1">{errors.blood_group.message}</p>}
              </div>

              {/* Hospital */}
              <div>
                <label className="text-gray-400 text-xs font-medium block mb-1.5">Hospital Name</label>
                <input {...register('hospital_name')} placeholder="e.g. King Fahad Hospital" className="w-full bg-white/4 border border-white/8 rounded-2xl px-4 py-3.5 text-white placeholder-gray-600 text-sm outline-none focus:border-[#E11D48]/50 transition-colors" />
                {errors.hospital_name && <p className="text-red-400 text-xs mt-1">{errors.hospital_name.message}</p>}
              </div>

              {/* Units + Urgency */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-gray-400 text-xs font-medium block mb-1.5">Units Needed</label>
                  <input {...register('units_needed')} type="number" min="1" max="10" defaultValue={1} className="w-full bg-white/4 border border-white/8 rounded-2xl px-4 py-3.5 text-white text-sm outline-none focus:border-[#E11D48]/50 transition-colors" />
                </div>
                <div>
                  <label className="text-gray-400 text-xs font-medium block mb-1.5">Urgency</label>
                  <select {...register('urgency')} className="w-full bg-white/4 border border-white/8 rounded-2xl px-4 py-3.5 text-white text-sm outline-none focus:border-[#E11D48]/50 transition-colors appearance-none">
                    <option value="medium" className="bg-[#16161F]">Medium</option>
                    <option value="high"   className="bg-[#16161F]">High</option>
                    <option value="critical" className="bg-[#16161F]">Critical</option>
                  </select>
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="text-gray-400 text-xs font-medium block mb-1.5">Additional Notes <span className="text-gray-600">(optional)</span></label>
                <textarea {...register('notes')} rows={3} placeholder="Any additional information..." className="w-full bg-white/4 border border-white/8 rounded-2xl px-4 py-3.5 text-white placeholder-gray-600 text-sm outline-none resize-none focus:border-[#E11D48]/50 transition-colors" />
              </div>

              <Button type="submit" variant="primary" size="lg" fullWidth loading={isSubmitting}>
                Post Blood Request
              </Button>
            </form>
          </GlassCard>
        </motion.div>
      </div>
    </div>
  )
}
