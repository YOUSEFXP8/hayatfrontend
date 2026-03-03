import { useState } from 'react'
import { useNavigate, Navigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, Lock, Heart, Eye, EyeOff, AlertCircle } from 'lucide-react'
import { useAuthStore } from '../store/authStore'
import PremiumBackground from '../components/PremiumBackground'
import Button from '../components/Button'

const schema = z.object({
  email:    z.string().email('Enter a valid email'),
  password: z.string().min(6, 'Min 6 characters'),
})

export default function LoginPage() {
  const [isRegistering, setIsRegistering] = useState(false)
  const [showPass, setShowPass]           = useState(false)
  const [serverError, setServerError]     = useState('')
  const [successMsg, setSuccessMsg]       = useState('')
  const { user, signIn, signUp }          = useAuthStore()
  const navigate                          = useNavigate()

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(schema),
  })

  if (user) return <Navigate to="/dashboard" replace />

  const onSubmit = async ({ email, password }) => {
    setServerError('')
    setSuccessMsg('')
    try {
      if (isRegistering) {
        await signUp(email, password)
        setSuccessMsg('Account created! Check your inbox to confirm your email.')
        setIsRegistering(false)
      } else {
        await signIn(email, password)
        navigate('/dashboard')
      }
    } catch (e) {
      setServerError(e.message ?? 'Something went wrong. Please try again.')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-6 bg-[#0A0A0F]">
      <PremiumBackground />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        {/* Glass card */}
        <div className="glass-card p-10">
          {/* Logo */}
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.1 }}
            className="flex flex-col items-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-[#E11D48]/15 border border-[#E11D48]/30 flex items-center justify-center mb-4 shadow-[0_8px_32px_rgba(225,29,72,0.25)]">
              <Heart size={32} fill="#E11D48" className="text-[#E11D48]" />
            </div>
            <h1 className="font-outfit font-black text-3xl tracking-tight">Hayat</h1>
            <p className="text-gray-500 text-sm mt-1">
              {isRegistering ? 'Join the movement' : 'Welcome back, hero'}
            </p>
          </motion.div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Email */}
            <div>
              <div className={`flex items-center gap-3 bg-white/[0.04] border rounded-2xl px-4 py-3.5 transition-colors ${
                errors.email ? 'border-red-500/60' : 'border-white/8 focus-within:border-[#E11D48]/50'
              }`}>
                <Mail size={18} className="text-gray-500 flex-shrink-0" />
                <input
                  {...register('email')}
                  type="email"
                  placeholder="Email address"
                  className="flex-1 bg-transparent text-white placeholder-gray-600 text-sm outline-none"
                />
              </div>
              {errors.email && <p className="text-red-400 text-xs mt-1.5 ml-1">{errors.email.message}</p>}
            </div>

            {/* Password */}
            <div>
              <div className={`flex items-center gap-3 bg-white/[0.04] border rounded-2xl px-4 py-3.5 transition-colors ${
                errors.password ? 'border-red-500/60' : 'border-white/8 focus-within:border-[#E11D48]/50'
              }`}>
                <Lock size={18} className="text-gray-500 flex-shrink-0" />
                <input
                  {...register('password')}
                  type={showPass ? 'text' : 'password'}
                  placeholder="Password"
                  className="flex-1 bg-transparent text-white placeholder-gray-600 text-sm outline-none"
                />
                <button type="button" onClick={() => setShowPass(!showPass)} className="text-gray-500 hover:text-gray-300 transition-colors">
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {errors.password && <p className="text-red-400 text-xs mt-1.5 ml-1">{errors.password.message}</p>}
            </div>

            {/* Server error / success */}
            <AnimatePresence>
              {serverError && (
                <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  className="flex items-center gap-2.5 bg-red-950/40 border border-red-800/50 rounded-xl px-4 py-3 text-red-300 text-sm">
                  <AlertCircle size={16} className="flex-shrink-0" />
                  {serverError}
                </motion.div>
              )}
              {successMsg && (
                <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  className="bg-emerald-950/40 border border-emerald-800/50 rounded-xl px-4 py-3 text-emerald-300 text-sm">
                  {successMsg}
                </motion.div>
              )}
            </AnimatePresence>

            <Button type="submit" variant="primary" size="lg" fullWidth loading={isSubmitting}>
              {isRegistering ? 'Create Account' : 'Log In'}
            </Button>
          </form>

          <div className="flex items-center gap-3 mt-6">
            <div className="flex-1 h-px bg-white/6" />
            <span className="text-gray-600 text-xs">or</span>
            <div className="flex-1 h-px bg-white/6" />
          </div>

          <button
            type="button"
            onClick={() => { setIsRegistering(!isRegistering); setServerError(''); setSuccessMsg('') }}
            className="w-full mt-4 text-center text-sm text-gray-500 hover:text-gray-300 transition-colors"
          >
            {isRegistering ? (
              <>Already a hero? <span className="text-[#E11D48] font-semibold">Log In</span></>
            ) : (
              <>New to Hayat? <span className="text-[#E11D48] font-semibold">Create Account</span></>
            )}
          </button>
          <button
            type="button"
            onClick={() => navigate('/dashboard')}
            className="w-full mt-4 text-center text-sm text-gray-500 hover:text-gray-300 transition-colors"
          >
            Go to Dashboard
          </button>

          {/* Language */}
          <div className="flex items-center justify-center gap-4 mt-6">
            <button className="text-gray-600 hover:text-[#E11D48] text-xs font-medium transition-colors">EN</button>
            <div className="w-px h-3 bg-white/10" />
            <button className="text-gray-600 hover:text-[#E11D48] text-xs font-medium transition-colors">عربي</button>
          </div>
        </div>

        <p className="text-center text-gray-700 text-xs mt-4">
          By continuing you agree to our <a href="#" className="text-gray-500 hover:text-[#E11D48]">Terms</a> &amp; <a href="#" className="text-gray-500 hover:text-[#E11D48]">Privacy Policy</a>.
        </p>
      </motion.div>
    </div>
  )
}
