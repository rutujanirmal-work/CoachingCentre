// Landing page, VERSION 2: light theme (same light image set as v1). Open it at /v2.
// Sections will live in ./components, their text in ./constants.
import ThemeCheck from '../common/components/ThemeCheck'

function LandingV2() {
  return (
    <div className="theme-light min-h-svh">
      <ThemeCheck version="Version 2" themeName="Light" />
    </div>
  )
}

export default LandingV2
