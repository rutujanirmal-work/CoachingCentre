import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router'
import LandingV1 from '../components/LandingV1/LandingV1'
// V1 is the default page and loads with the app; V2 and V3 load as their own chunks, only when opened
const LandingV2 = lazy(() => import('../components/LandingV2/LandingV2'))
const LandingV3 = lazy(() => import('../components/LandingV3/LandingV3'))

// Landing-page versions (design proposals for the client), opened by URL:
//   /v1  light theme
//   /v2  light theme (shares the light image set with v1)
//   /v3  dark theme (own dark image set)
// "/" and any unknown path redirect to /v1 for now.
function AppRoutes() {
  return (
    <Routes>
      <Route index element={<Navigate to="/v1" replace />} />
      <Route path="v1" element={<LandingV1 />} />
      <Route
        path="v2"
        element={
          <Suspense fallback={<div className="min-h-svh bg-white" />}>
            <LandingV2 />
          </Suspense>
        }
      />
      <Route
        path="v3"
        element={
          <Suspense fallback={<div className="min-h-svh bg-night-950" />}>
            <LandingV3 />
          </Suspense>
        }
      />
      <Route path="*" element={<Navigate to="/v1" replace />} />
    </Routes>
  )
}

export default AppRoutes
