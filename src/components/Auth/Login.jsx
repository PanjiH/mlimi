import { useState } from 'react'
import { Phone, ArrowRight, Sprout, CheckCircle2, ShieldCheck } from 'lucide-react'
import { motion } from 'framer-motion'
import { supabase } from '../../lib/supabaseClient'

export default function Login() {
  const [loading, setLoading] = useState(false)
  const [phoneNumber, setPhoneNumber] = useState('')
  const [showOtp, setShowOtp] = useState(false)
  const [otp, setOtp] = useState('')

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)
    
    // Suggesting phone auth
    const { error } = await supabase.auth.signInWithOtp({
      phone: phoneNumber,
    })

    if (error) {
      alert(error.message)
    } else {
      setShowOtp(true)
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-white">
      {/* Left Side: Visuals */}
      <div className="hidden lg:flex flex-col justify-between bg-primary-600 p-16 text-white relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center space-x-2 mb-20">
            <Sprout size={40} />
            <span className="text-3xl font-black tracking-tight">Mlimi Smart</span>
          </div>
          <h2 className="text-6xl font-black leading-tight mb-10">Protect your harvest with <span className="text-primary-200">real-time</span> intelligence.</h2>
          
          <div className="space-y-8">
            <div className="flex items-start space-x-5">
               <div className="bg-white/20 p-3 rounded-2xl"><CheckCircle2 size={24} /></div>
               <div>
                  <h4 className="font-bold text-xl mb-1">Local Data</h4>
                  <p className="opacity-80 font-medium">Hyper-local weather for your exact village.</p>
               </div>
            </div>
            <div className="flex items-start space-x-5">
               <div className="bg-white/20 p-3 rounded-2xl"><ShieldCheck size={24} /></div>
               <div>
                  <h4 className="font-bold text-xl mb-1">Secure & Direct</h4>
                  <p className="opacity-80 font-medium">Quick phone-number validation for easy access.</p>
               </div>
            </div>
          </div>
        </div>
        
        {/* Background Image Overlay */}
        <div className="absolute inset-0 z-0">
           <img 
            src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=2070&auto=format&fit=crop" 
            className="w-full h-full object-cover opacity-20" 
            alt="Agricultural background"
           />
           <div className="absolute inset-0 bg-gradient-to-t from-primary-700 via-primary-700/50 to-transparent" />
        </div>
      </div>

      {/* Right Side: Form */}
      <div className="flex items-center justify-center p-8 bg-slate-50">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md bg-white p-12 rounded-[3.5rem] shadow-2xl border border-slate-100"
        >
          <div className="flex lg:hidden justify-center mb-8">
             <div className="bg-primary-600 p-3 rounded-2xl text-white">
                <Sprout size={32} />
             </div>
          </div>

          <h3 className="text-3xl font-black text-slate-800 mb-2">Welcome Back</h3>
          <p className="text-slate-500 font-medium mb-10">Login to access your personalized farming insights.</p>

          {!showOtp ? (
            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-3">Phone Number</label>
                <div className="relative group">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-5 text-slate-400 group-focus-within:text-primary-600 transition-colors">
                    <Phone size={20} />
                  </span>
                  <input
                    type="tel"
                    placeholder="+265..."
                    className="w-full pl-14 pr-5 py-5 bg-slate-50 border-2 border-transparent rounded-[2rem] focus:bg-white focus:border-primary-600 outline-none transition-all font-bold text-lg"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full py-5 text-xl group"
              >
                {loading ? 'Sending Code...' : 'Get Security Code'}
                {!loading && <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />}
              </button>
            </form>
          ) : (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-5">
               <div className="bg-primary-50 p-6 rounded-3xl border border-primary-100 flex items-center space-x-4">
                  <div className="text-primary-600 font-bold">SMS Sent</div>
                  <div className="text-slate-600 text-sm font-medium">Enter the 6-digit code sent to {phoneNumber}</div>
               </div>
               
               <div className="grid grid-cols-6 gap-3">
                  {[...Array(6)].map((_, i) => (
                    <input 
                      key={i}
                      type="text"
                      maxLength="1"
                      className="w-full aspect-square border-2 border-slate-200 rounded-xl text-center font-black text-2xl focus:border-primary-600 focus:ring-4 focus:ring-primary-50 focus:bg-white outline-none transition-all"
                    />
                  ))}
               </div>

               <button className="btn-primary w-full py-5 text-xl">
                 Verify Login
               </button>
               
               <button 
                onClick={() => setShowOtp(false)}
                className="w-full text-slate-500 font-bold hover:text-primary-600 transition-colors"
               >
                 Change Phone Number
               </button>
            </div>
          )}

          <div className="mt-12 text-center">
            <p className="text-sm font-medium text-slate-400">
              By continuing, you agree to our <a href="#" className="underline text-slate-600">Privacy Policy</a>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
