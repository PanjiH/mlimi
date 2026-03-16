import { useState, useEffect } from 'react'
import { supabase } from './lib/supabaseClient'
import LandingPage from './pages/LandingPage'
import Login from './components/Auth/Login'
import FarmerDashboard from './pages/FarmerDashboard'
import MyFarmsPage from './pages/MyFarmsPage'
import WeatherDashboard from './pages/WeatherDashboard'
import AdvisorySystemPage from './pages/AdvisorySystemPage'
import PestReportsPage from './pages/PestReportsPage'
import MapDashboard from './pages/MapDashboard'
import SensorMonitoringPage from './pages/SensorMonitoringPage'
import AdminDashboard from './pages/AdminDashboard'
import Layout from './components/Common/Layout'

function App() {
  const [session, setSession] = useState(null)
  const [activeTab, setActiveTab] = useState('home')
  const [view, setView] = useState('landing') // landing, login, app
  const [isAdmin, setIsAdmin] = useState(false)

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
      if (session) setView('app')
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
      if (session) setView('app')
      else setView('landing')
    })

    return () => subscription.unsubscribe()
  }, [])

  if (view === 'landing' && !session) {
    return <LandingPage onLogin={() => setView('login')} onRegister={() => setView('login')} />
  }

  if (view === 'login' && !session) {
    return <Login />
  }

  const renderContent = () => {
    if (isAdmin) return <AdminDashboard />

    switch (activeTab) {
      case 'home': return <FarmerDashboard session={session} setActiveTab={setActiveTab} />
      case 'farms': return <MyFarmsPage session={session} />
      case 'weather': return <WeatherDashboard session={session} />
      case 'advisory': return <AdvisorySystemPage session={session} />
      case 'reports': return <PestReportsPage session={session} />
      case 'map': return <MapDashboard session={session} />
      case 'sensors': return <SensorMonitoringPage session={session} />
      default: return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-slate-400 font-medium space-y-4 text-center p-8">
           <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center animate-pulse mb-4">
              <Settings className="text-slate-200" size={40} />
           </div>
           <h3 className="text-xl font-bold text-slate-600">Module Optimization</h3>
           <p className="max-w-xs">{activeTab.toUpperCase()} View is currently undergoing calibration for Malawi district data.</p>
        </div>
      )
    }
  }

  return (
    <Layout 
      activeTab={activeTab} 
      setActiveTab={setActiveTab} 
      onSignOut={() => supabase.auth.signOut()}
      isAdmin={isAdmin}
    >
      <button 
        onClick={() => setIsAdmin(!isAdmin)}
        className="fixed top-4 right-20 z-50 bg-white/10 hover:bg-white/20 p-1 text-[8px] rounded text-slate-400 transition-colors"
      >
        DEMO: {isAdmin ? 'ADMIN' : 'FARMER'}
      </button>

      {renderContent()}
    </Layout>
  )
}

export default App
