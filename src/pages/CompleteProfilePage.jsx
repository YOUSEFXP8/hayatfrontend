import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { User, Droplets, MapPin } from 'lucide-react'
import Navbar from '../components/Navbar'
import PremiumBackground from '../components/PremiumBackground'
import GlassCard from '../components/GlassCard'
import Button from '../components/Button'

const schema = z.object({
  full_name:   z.string().min(2, 'Required'),
  blood_group: z.string().min(1, 'Select blood type'),
  city:        z.string().min(2, 'Required'),
  mobile:      z.string().min(9, 'Enter a valid number'),
})

const BLOOD_TYPES = ['A+','A-','B+','B-','AB+','AB-','O+','O-']

export default function CompleteProfilePage() {
  const navigate = useNavigate()
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(schema) })

  const onSubmit = async (data) => {
    // TODO: Insert into Supabase `donors` table
    // const { error } = await supabase.from('donors').insert({ user_id: user.id, ...data })
    console.log('Profile data:', data)
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen bg-[#0A0A0F] text-white flex items-center justify-center px-6">
      <PremiumBackground />
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-lg">
        <GlassCard className="p-10">
          <h1 className="font-outfit font-black text-3xl mb-2">Complete Your Profile</h1>
          <p className="text-gray-500 text-sm mb-8">Tell us a bit about yourself to find matching requests.</p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Full name */}
            <div>
              <label className="text-gray-400 text-xs font-medium block mb-1.5">Full Name</label>
              <div className="flex items-center gap-3 bg-white/4 border border-white/8 rounded-2xl px-4 py-3.5">
                <User size={16} className="text-gray-500" />
                <input {...register('full_name')} placeholder="Your full name" className="flex-1 bg-transparent text-white placeholder-gray-600 text-sm outline-none" />
              </div>
              {errors.full_name && <p className="text-red-400 text-xs mt-1">{errors.full_name.message}</p>}
            </div>

            {/* Blood type */}
            <div>
              <label className="text-gray-400 text-xs font-medium block mb-1.5">Blood Type</label>
              <div className="grid grid-cols-4 gap-2">
                {BLOOD_TYPES.map(type => (
                  <label key={type} className="cursor-pointer">
                    <input {...register('blood_group')} type="radio" value={type} className="sr-only peer" />
                    <div className="text-center py-2.5 rounded-xl border border-white/8 text-gray-400 text-sm font-outfit font-bold
                      peer-checked:border-[#E11D48]/60 peer-checked:bg-[#E11D48]/10 peer-checked:text-[#E11D48] transition-all cursor-pointer hover:border-white/20">
                      {type}
                    </div>
                  </label>
                ))}
              </div>
              {errors.blood_group && <p className="text-red-400 text-xs mt-1">{errors.blood_group.message}</p>}
            </div>

            {/* City + Mobile */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-gray-400 text-xs font-medium block mb-1.5">City</label>
                <div className="flex items-center gap-3 bg-white/4 border border-white/8 rounded-2xl px-4 py-3.5">
                  <MapPin size={16} className="text-gray-500" />
                  <input {...register('city')} placeholder="Your city" className="flex-1 bg-transparent text-white placeholder-gray-600 text-sm outline-none" />
                </div>
                {errors.city && <p className="text-red-400 text-xs mt-1">{errors.city.message}</p>}
              </div>
              <div>
                <label className="text-gray-400 text-xs font-medium block mb-1.5">Mobile</label>
                <div className="flex items-center gap-3 bg-white/4 border border-white/8 rounded-2xl px-4 py-3.5">
                  <input {...register('mobile')} placeholder="+966 5x xxx xxxx" className="flex-1 bg-transparent text-white placeholder-gray-600 text-sm outline-none" />
                </div>
                {errors.mobile && <p className="text-red-400 text-xs mt-1">{errors.mobile.message}</p>}
              </div>
            </div>

            <Button type="submit" variant="primary" size="lg" fullWidth loading={isSubmitting}>
              Save Profile &amp; Continue
            </Button>
          </form>
        </GlassCard>
      </motion.div>
    </div>
  )
}
