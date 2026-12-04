import { SHUTDOWN_LABEL } from './sunset.js'

export default function SunsetScreen() {
  return (
    <div className="unsupported-screen">
      <div className="welcome-content">
        <img className="welcome-logo" src="/icons/icon-192.png" width="64" height="64" alt="" />
        <h1 className="welcome-title">
          Five Subject Notebook
          <span className="welcome-title-sub">has been shut down</span>
        </h1>
        <p className="welcome-sub">
          Thank you for using it. The app was retired on {SHUTDOWN_LABEL}.
        </p>
        <p className="welcome-hint">
          Your notes were never stored by the app. They are plain files in the folder
          you chose on your device, and they are still there.
        </p>
      </div>
    </div>
  )
}
