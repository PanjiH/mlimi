import Sidebar, { BottomNav } from './Common/Navigation'
import { motion, AnimatePresence } from 'framer-motion'

export default function Layout({ activeTab, setActiveTab, onSignOut, isAdmin, children }) {
  return (
    <div className="flex min-h-screen bg-neutral-bg">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onSignOut={onSignOut} 
        isAdmin={isAdmin} 
      />
      
      <main className="flex-1 relative flex flex-col h-screen overflow-hidden">
        {/* Top Header for Mobile & Tablet */}
        <header className="flex md:hidden items-center justify-between p-4 bg-white/80 backdrop-blur-sm sticky top-0 z-40 border-b border-slate-100">
          <div className="flex items-center space-x-2">
            <div className="bg-primary-600 p-1.5 rounded-lg text-white">
              <Sprout size={20} />
            </div>
            <span className="font-black text-slate-800 tracking-tight">Mlimi</span>
          </div>
          <div className="flex items-center space-x-3">
             <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold text-xs uppercase">
                {/* Fallback for Avatar */}
                M
             </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto px-4 md:px-8 pt-4 pb-32 md:pb-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  )
}
