import { MotionConfig } from 'framer-motion'
import { Suspense, lazy } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import { Loading } from './components/ui/Loading'
import { AudioProvider } from './context/AudioContext'
import Home from './pages/Home'

const Games = lazy(() => import('./pages/Games'))
const GameDetail = lazy(() => import('./pages/GameDetail'))
const Stories = lazy(() => import('./pages/Stories'))
const Memories = lazy(() => import('./pages/Memories'))
const Quiz = lazy(() => import('./pages/Quiz'))
const About = lazy(() => import('./pages/About'))
const NotFound = lazy(() => import('./pages/NotFound'))

export default function App() {
  const location = useLocation()
  return (
    <MotionConfig reducedMotion="user">
      <AudioProvider>
        <Layout>
          <Suspense fallback={<Loading />}>
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/games" element={<Games />} />
              <Route path="/games/:id" element={<GameDetail />} />
              <Route path="/stories" element={<Stories />} />
              <Route path="/memories" element={<Memories />} />
              <Route path="/quiz" element={<Quiz />} />
              <Route path="/about" element={<About />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </Layout>
      </AudioProvider>
    </MotionConfig>
  )
}
