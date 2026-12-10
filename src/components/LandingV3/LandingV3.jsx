// Landing page, VERSION 3: dark theme (own dark image set). Open it at /v3.
// Sections will live in ./components, their text in ./constants.
import ThemeCheck from '../common/components/ThemeCheck'

function LandingV3() {
  return (
    <div className="theme-dark min-h-svh">
      <ThemeCheck version="Version 3" themeName="Dark" dark />
    </div>
  )
}

export default LandingV3
