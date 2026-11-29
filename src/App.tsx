import { lazy, Suspense } from 'react'
import type { ReactNode } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { BrandLogo } from './components/BrandLogo'
import { AuthProvider } from './context/AuthContext'
import { DataProvider } from './context/DataContext'
import About from './pages/About'
import AdminDenied from './pages/AdminDenied'
import Book from './pages/Book'
import Contact from './pages/Contact'
import Designs from './pages/Designs'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import Pricing from './pages/Pricing'
import ProjectDetail from './pages/ProjectDetail'
import Projects from './pages/Projects'
import Quote from './pages/Quote'
import Services from './pages/Services'

const Studio3D = lazy(() => import('./pages/Studio3D'))
const AdminLogin = lazy(() => import('./pages/AdminLogin'))
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'))

const PageLoader = () => (
  <div className="container-x flex min-h-[60vh] items-center justify-center">
    <div className="flex flex-col items-center border border-gold/20 bg-charcoal px-8 py-10 text-center shadow-[0_30px_80px_-50px_rgba(0,0,0,0.9)] sm:px-14">
      <BrandLogo />
      <div className="mt-7 h-8 w-8 animate-spin border-2 border-gold/25 border-t-gold" />
      <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.2em] text-ivory/45">Loading</p>
    </div>
  </div>
)

const Loading = ({ children }: { children: ReactNode }) => (
  <Suspense fallback={<PageLoader />}>{children}</Suspense>
)

const App = () => (
  <BrowserRouter>
    <AuthProvider>
      <DataProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="services" element={<Services />} />
            <Route path="designs" element={<Designs />} />
            <Route path="3d-studio" element={<Loading><Studio3D /></Loading>} />
            <Route path="projects" element={<Projects />} />
            <Route path="projects/:slug" element={<ProjectDetail />} />
            <Route path="pricing" element={<Pricing />} />
            <Route path="book" element={<Book />} />
            <Route path="quote" element={<Quote />} />
            <Route path="contact" element={<Contact />} />
            <Route path="admin/login" element={<Loading><AdminLogin /></Loading>} />
            <Route path="admin/denied" element={<AdminDenied />} />
            <Route path="admin" element={<Loading><AdminDashboard /></Loading>} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </DataProvider>
    </AuthProvider>
  </BrowserRouter>
)

export default App
