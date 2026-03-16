import { useState } from 'react'
import { 
  LayoutDashboard, 
  Sprout, 
  CloudRain, 
  Info, 
  AlertTriangle, 
  Map as MapIcon, 
  Cpu, 
  Settings, 
  User,
  LogOut,
  ChevronLeft,
  Menu,
  X
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Sidebar({ activeTab, setActiveTab, onSignOut, isAdmin }) {
  const [isCollapsed, setIsCollapsed] = useState(false)

  const menuItems = [
    { id: 'home', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'farms', label: 'My Farms', icon: Sprout },
    { id: 'weather', label: 'Weather', icon: CloudRain },
    { id: 'advisory', label: 'Advisories', icon: Info },
    { id: 'reports', label: 'Pest Reports', icon: AlertTriangle },
    { id: 'map', label: 'Map View', icon: MapIcon },
    { id: 'sensors', label: 'IoT Sensors', icon: Cpu },
  ]

  if (isAdmin) {
    menuItems.push({ id: 'admin', label: 'Admin Panel', icon: Settings })
  }

  return (
    <aside 
      className={`hidden md:flex flex-col bg-white border-r border-slate-200 transition-all duration-300 ease-in-out relative ${isCollapsed ? 'w-20' : 'w-72'}`}
    >
      <div className="p-6 flex items-center space-x-3 mb-8">
        <div className="bg-primary-600 p-2 rounded-xl text-white shadow-lg shadow-primary-600/30">
          <Sprout size={24} />
        </div>
        {!isCollapsed && (
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xl font-black text-slate-800 tracking-tight"
          >
            Mlimi <span className="text-primary-600">Smart</span>
          </motion.span>
        )}
      </div>

      <nav className="flex-1 px-3 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center space-x-3 px-4 py-3.5 rounded-2xl transition-all group ${
              activeTab === item.id 
                ? 'bg-primary-50 text-primary-700' 
                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
            }`}
          >
            <item.icon size={22} className={activeTab === item.id ? 'text-primary-600' : 'group-hover:scale-110 transition-transform'} />
            {!isCollapsed && <span className="font-semibold text-sm">{item.label}</span>}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-100 space-y-2">
        <button
          onClick={onSignOut}
          className="w-full flex items-center space-x-3 px-4 py-3.5 rounded-2xl text-red-500 hover:bg-red-50 transition-all font-semibold text-sm"
        >
          <LogOut size={22} />
          {!isCollapsed && <span>Sign Out</span>}
        </button>
      </div>

      <button 
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute top-20 -right-4 bg-white border border-slate-200 p-1.5 rounded-full shadow-sm hover:shadow-md transition-shadow text-slate-400 hover:text-primary-600"
      >
        {isCollapsed ? <Menu size={16} /> : <ChevronLeft size={16} />}
      </button>
    </aside>
  )
}

export function BottomNav({ activeTab, setActiveTab }) {
  const items = [
    { id: 'home', label: 'Home', icon: LayoutDashboard },
    { id: 'map', label: 'Map', icon: MapIcon },
    { id: 'reports', label: 'Pests', icon: AlertTriangle },
    { id: 'profile', label: 'Profile', icon: User },
  ]

  return (
    <nav className="md:hidden fixed bottom-6 left-4 right-4 bg-white/90 backdrop-blur-xl border border-white/20 shadow-4xl rounded-3xl flex justify-around items-center px-4 py-3 z-50">
      {items.map((item) => (
        <button
          key={item.id}
          onClick={() => setActiveTab(item.id)}
          className={`flex flex-col items-center space-y-1 relative px-4 py-1.5 ${
            activeTab === item.id ? 'text-primary-600' : 'text-slate-400'
          }`}
        >
          {activeTab === item.id && (
            <motion.div 
              layoutId="bottomNavBubble"
              className="absolute inset-0 bg-primary-50 rounded-2xl -z-10"
              transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
            />
          )}
          <item.icon size={22} className={activeTab === item.id ? 'scale-110 transition-transform' : ''} />
          <span className="text-[10px] font-bold uppercase tracking-wider">{item.label}</span>
        </button>
      ))}
    </nav>
  )
}
