import { HashRouter, Navigate, Outlet, Route, Routes } from 'react-router'
import { AppFooter } from '@/components/pib/AppFooter'
import { AppHeader } from '@/components/pib/AppHeader'
import { SideNav } from '@/components/pib/SideNav'
import { DemoErrorBoundary } from '@/lib/DemoErrorBoundary'
import { useIsDesktop } from '@/lib/useIsDesktop'
import { AboutScreen } from '@/screens/AboutScreen'
import { ActivityScreen } from '@/screens/ActivityScreen'
import { DropoffPassScreen } from '@/screens/DropoffPassScreen'
import { GiveGearFlow } from '@/screens/GiveGearFlow'
import { HomeScreen } from '@/screens/HomeScreen'
import { HubDeskScreen } from '@/screens/HubDeskScreen'
import { NeedGearFlow } from '@/screens/NeedGearFlow'
import { PickupPassScreen } from '@/screens/PickupPassScreen'
import { StoreProvider } from '@/store/StoreProvider'

/** Two layouts, one app: a sidebar dashboard on laptops (the showcase), a stacked column on phones. */
function Layout() {
  const desktop = useIsDesktop()
  if (desktop) {
    return (
      <div className="flex min-h-dvh">
        <SideNav />
        <main className="min-w-0 flex-1 px-8 py-8">
          <div className="mx-auto max-w-[1180px]">
            <Outlet />
          </div>
        </main>
      </div>
    )
  }
  return (
    <div className="flex min-h-dvh flex-col">
      <AppHeader />
      <main className="flex-1 px-4 py-5">
        <div className="mx-auto max-w-[560px]">
          <Outlet />
        </div>
      </main>
      <AppFooter />
    </div>
  )
}

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomeScreen />} />
        <Route path="need" element={<NeedGearFlow />} />
        <Route path="request/:id" element={<PickupPassScreen />} />
        <Route path="give" element={<GiveGearFlow />} />
        <Route path="donation/:id" element={<DropoffPassScreen />} />
        <Route path="activity" element={<ActivityScreen />} />
        <Route path="hub" element={<HubDeskScreen />} />
        <Route path="about" element={<AboutScreen />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}

export default function App() {
  return (
    <DemoErrorBoundary>
      <StoreProvider>
        <HashRouter>
          <AppRoutes />
        </HashRouter>
      </StoreProvider>
    </DemoErrorBoundary>
  )
}
