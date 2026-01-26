import { useRef } from 'react'
import { QRCodeCanvas } from 'qrcode.react'
import { motion } from 'framer-motion'
import { Download, Share2 } from 'lucide-react'

const QRDisplay = ({ text }) => {
  const qrRef = useRef(null)

  // Smart URL handling: if it looks like a domain but misses protocol, treat as https
  // This ensures scanning opens the link directly
  const getQRValue = (input) => {
    const urlPattern = /^(www\.|[a-zA-Z0-9-]+\.(com|net|org|io|co|uk|in|biz|info|edu|gov))/i
    if (urlPattern.test(input) && !/^https?:\/\//i.test(input) && !/^mailto:/i.test(input) && !/^tel:/i.test(input)) {
      return `https://${input}`
    }
    return input
  }

  const qrValue = getQRValue(text)

  const downloadQR = () => {
    const canvas = qrRef.current.querySelector('canvas')
    if (canvas) {
      const url = canvas.toDataURL('image/png')
      const link = document.createElement('a')
      link.href = url
      link.download = 'qrcode.png'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    }
  }

  return (
    <motion.div
      className="flex flex-col items-center gap-6 w-full"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
    >
      <div
        ref={qrRef}
        className="relative p-6 bg-white rounded-3xl shadow-2xl group overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/20 to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <QRCodeCanvas
          value={qrValue}
          size={200}
          level="H"
          bgColor="#ffffff"
          fgColor="#000000"
          className="relative z-10"
        />
      </div>

      <div className="flex gap-4 w-full">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={downloadQR}
          className="flex-1 flex items-center justify-center gap-2 py-3 px-6 rounded-xl 
                       bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold 
                       shadow-lg shadow-purple-900/40 hover:shadow-purple-900/60 transition-all"
        >
          <Download size={18} />
          Download
        </motion.button>

        {/* Placeholder for future share functionality */}
        {/* <motion.button
            whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.15)" }}
            whileTap={{ scale: 0.95 }}
            className="p-3 rounded-xl bg-white/10 text-white border border-white/20 transition-all"
        >
            <Share2 size={18} />
        </motion.button> */}
      </div>
    </motion.div>
  )
}

export default QRDisplay