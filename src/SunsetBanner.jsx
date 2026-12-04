import { useState } from 'react'
import { SHUTDOWN_LABEL } from './sunset.js'

export default function SunsetBanner() {
  // In-memory only (not localStorage). The banner returns on reload, which suits a shutdown notice.
  const [open, setOpen] = useState(true)
  if (!open) return null

  return (
    <div className="sunset-banner" role="status">
      <span>
        Five Subject Notebook is shutting down on {SHUTDOWN_LABEL}. Your notes are
        plain files on your device, so they stay with you.
      </span>
      <button className="sunset-banner-close" onClick={() => setOpen(false)} aria-label="Dismiss">
        ✕
      </button>
    </div>
  )
}
