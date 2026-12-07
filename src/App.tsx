import { HashRouter, Navigate, Outlet, Route, Routes } from 'react-router'
import { AppFooter } from '@/components/pib/AppFooter'
import { AppHeader } from '@/components/pib/AppHeader'
import { HomeScreen } from '@/screens/HomeScreen'
import { NeedGearFlow } from '@/screens/NeedGearFlow'
import { StoreProvider } from '@/store/StoreProvider'

/** Phone-width column; on wider screens it sits centered on a toned page. */
function Layout() {
  return (
    <div className="min-h-dvh bg-background min-[600px]:bg-muted">
      <div className="mx-auto flex min-h-dvh w-full max-w-[440px] flex-col bg-background min-[600px]:border-x min-[600px]:border-border">
        <AppHeader />
        <main className="flex-1 px-5 py-6">
          <Outlet />
        </main>
        <AppFooter />
      </div>
    </div>
  )
}

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomeScreen />} />
        <Route path="need" element={<NeedGearFlow />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}

export default function App() {
  return (
    <StoreProvider>
      <HashRouter>
        <AppRoutes />
      </HashRouter>
    </StoreProvider>
  )
}
