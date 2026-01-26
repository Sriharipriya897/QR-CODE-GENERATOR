import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import QRInput from './components/QRInput'
import QRDisplay from './components/QRDisplay'
import { QrCode, ScanLine } from 'lucide-react'

function App() {
  const [text, setText] = useState('')
  const [generated, setGenerated] = useState(false)

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-purple-600/30 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px]" />

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full max-w-md glass-panel rounded-3xl p-8 relative z-10 flex flex-col items-center gap-8"
      >
        <motion.div
          className="text-center space-y-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-center justify-center gap-3 mb-2">
            <ScanLine className="w-8 h-8 text-purple-400" />
            <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              QR Master
            </h1>
          </div>
          <p className="text-gray-400 text-sm">Create beautiful QR codes instantly</p>
        </motion.div>

        <QRInput text={text} setText={setText} />

        <AnimatePresence mode='wait'>
          {text && (
            <QRDisplay text={text} />
          )}
        </AnimatePresence>

        {!text && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            className="text-center py-10"
          >
            <QrCode className="w-24 h-24 text-white/10 mx-auto" />
            <p className="mt-4 text-white/30 text-sm">Waiting for input...</p>
          </motion.div>
        )}

      </motion.div>
    </div>
  )
}

export default App
