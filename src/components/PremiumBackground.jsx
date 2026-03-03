import { motion } from 'framer-motion'

/**
 * Animated red/purple orb background — mirrors Flutter's PremiumBackground widget.
 * Accepts an optional extra class for positioning.
 */
export default function PremiumBackground({ className = '' }) {
  return (
    <div className={`fixed inset-0 -z-10 overflow-hidden ${className}`}>
      {/* Red orb — top right */}
      <div
        className="orb"
        style={{
          width: 600,
          height: 600,
          background: 'radial-gradient(circle, #E11D48, transparent 70%)',
          top: -200,
          right: -200,
          animationDuration: '8s',
        }}
      />
      {/* Purple orb — bottom left */}
      <div
        className="orb"
        style={{
          width: 400,
          height: 400,
          background: 'radial-gradient(circle, #7C3AED, transparent 70%)',
          bottom: -100,
          left: -100,
          animationDuration: '12s',
          animationDirection: 'reverse',
        }}
      />
      {/* Subtle center orb */}
      <div
        className="orb"
        style={{
          width: 300,
          height: 300,
          background: 'radial-gradient(circle, #BE123C, transparent 70%)',
          top: '50%',
          left: '50%',
          opacity: 0.1,
          animationDuration: '10s',
          animationDelay: '2s',
        }}
      />
    </div>
  )
}
