import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useEffect } from 'react'
import { useAuthStore } from './store/authStore'
import ProtectedRoute from './components/ProtectedRoute'

// Pages (lazy-loaded for performance)
import { lazy, Suspense } from 'react'
import { Loader2 } from 'lucide-react'

const LandingPage       = lazy(() => import('./pages/LandingPage'))
const LoginPage         = lazy(() => import('./pages/LoginPage'))
const CompleteProfile   = lazy(() => import('./pages/CompleteProfilePage'))
const DashboardPage     = lazy(() => import('./pages/DashboardPage'))
const ProfilePage       = lazy(() => import('./pages/ProfilePage'))
const CreateRequestPage = lazy(() => import('./pages/CreateRequestPage'))
const RedeemPage        = lazy(() => import('./pages/RedeemPage'))
const ChatPage          = lazy(() => import('./pages/ChatPage'))
const SettingsPage      = lazy(() => import('./pages/SettingsPage'))
const AdminDashboard    = lazy(() => import('./pages/AdminDashboard'))
const AdminEmergency    = lazy(() => import('./pages/AdminEmergency'))

function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0A0A0F]">
      <Loader2 className="text-[#E11D48] animate-spin" size={40} />
    </div>
  )
}

export default function App() {
  const initialize = useAuthStore(s => s.initialize)

  useEffect(() => {
    initialize()
  }, [initialize])

  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          {/* Public */}
          <Route path="/"               element={<LandingPage />} />
          <Route path="/login"          element={<LoginPage />} />

          {/* Protected - Donors */}
          <Route path="/complete-profile" element={
            <ProtectedRoute><CompleteProfile /></ProtectedRoute>
          } />
          <Route path="/dashboard" element={
            <ProtectedRoute><DashboardPage /></ProtectedRoute>
          } />
          <Route path="/profile" element={
            <ProtectedRoute><ProfilePage /></ProtectedRoute>
          } />
          <Route path="/create-request" element={
            <ProtectedRoute><CreateRequestPage /></ProtectedRoute>
          } />
          <Route path="/redeem" element={
            <ProtectedRoute><RedeemPage /></ProtectedRoute>
          } />
          <Route path="/chat" element={
            <ProtectedRoute><ChatPage /></ProtectedRoute>
          } />
          <Route path="/settings" element={
            <ProtectedRoute><SettingsPage /></ProtectedRoute>
          } />

          {/* Protected - Admins */}
          <Route path="/admin" element={
            <ProtectedRoute><AdminDashboard /></ProtectedRoute>
          } />
          <Route path="/admin/emergency" element={
            <ProtectedRoute><AdminEmergency /></ProtectedRoute>
          } />

          {/* 404 fallback */}
          <Route path="*" element={
            <div className="min-h-screen flex flex-col items-center justify-center bg-[#0A0A0F] text-white gap-4">
              <p className="text-6xl font-outfit font-black text-[#E11D48]">404</p>
              <p className="text-xl text-gray-400">Page not found</p>
              <a href="/" className="text-[#E11D48] underline">Go home</a>
            </div>
          } />
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}
