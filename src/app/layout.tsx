import './globals.css'
// import Header from '@/widgets/header/Header'  ← eliminar o comentar

import { Orbitron } from "next/font/google"
const orbitron = Orbitron({ subsets: ["latin"], weight: ["400", "700"] })

export const metadata = {
  title: "Plataforma PCs Gamer",
  description: "Catálogo de PCs gamer por categoría",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className={orbitron.className}>
        {/* <Header /> */} {/* Si lo tienes luego, lo vuelves a poner */}
        {children}
      </body>
    </html>
  )
}
