import { motion } from 'framer-motion'
import { Link2, X } from 'lucide-react'

const QRInput = ({ text, setText }) => {
  return (
    <motion.div
      className="w-full relative group"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
    >
      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-purple-400 transition-colors duration-300">
        <Link2 size={20} />
      </div>

      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter URL, text, phone, or email..."
        className="w-full pl-12 pr-12 py-4 rounded-2xl bg-white/5 border border-white/10 text-white placeholder-gray-500 
                 focus:outline-none focus:border-purple-500/50 focus:bg-white/10 focus:shadow-neon
                 transition-all duration-300 backdrop-blur-sm"
      />

      {text && (
        <button
          onClick={() => setText('')}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
        >
          <X size={18} />
        </button>
      )}
    </motion.div>
  )
}

export default QRInput