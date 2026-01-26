# QR Code Generator (Pro)

A modern, professional, and animated QR Code Generator built with React, Vite, Tailwind CSS, and Framer Motion.

![QR Generator Screenshot](https://images.unsplash.com/photo-1595079676614-7e9b18d20c5c?q=80&w=2670&auto=format&fit=crop) *(Placeholder - Run the app to see the live UI)*

## ✨ Features

- **Instant Generation**: Generates QR codes in real-time as you type.
- **Premium UI**: Glassmorphism design, soft gradients, and rounded aesthetics.
- **Smooth Animations**: Powered by Framer Motion for page layout, input focus, and button interactions.
- **Download Support**: One-click download of the generated QR code in PNG format.
- **Responsive**: Fully optimized for mobile and desktop devices.
- **Input Validation**: Handles empty states gracefully with visual cues.

## 🛠 Tech Stack

- **Build Tool**: [Vite](https://vitejs.dev/)
- **Framework**: [React](https://react.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **QR Engine**: [qrcode.react](https://github.com/zpao/qrcode.react)
- **Icons**: [Lucide React](https://lucide.dev/)

## 🚀 How to Run

1.  **Install dependencies**:
    ```bash
    npm install
    ```

2.  **Start the development server**:
    ```bash
    npm run dev
    ```

3.  **Open in Browser**:
    Click the link provided in the terminal (usually `http://localhost:5173`).

## 📁 Project Structure

```
qr-code-generator-ui/
├── src/
│   ├── components/
│   │   ├── QRInput.jsx       # Input field with animations
│   │   └── QRDisplay.jsx     # QR rendering and download logic
│   ├── App.jsx               # Main application layout
│   ├── main.jsx              # Entry point
│   └── index.css             # Global styles (Tailwind + Fonts)
└── README.md                 # Documentation
```

## 🔮 Future Enhancements

- Dark/Light mode toggle
- Custom colors for QR codes
- Logo embedding in QR codes
- History of generated codes

---

Designed with ❤️ for a modern portfolio.
