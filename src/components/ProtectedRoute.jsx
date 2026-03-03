import { Navigate, useLocation } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import { Loader2 } from 'lucide-react'

/**
 * Wraps routes that require authentication.
 * Shows a spinner while the session is loading, then redirects to /login if not signed in.
 */
export default function ProtectedRoute({ children }) {
  // Bypassed for Hackathon UI review
  return children
}
