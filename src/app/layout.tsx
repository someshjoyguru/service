import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/contexts/ThemeContext'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Somesh Ghosh - AI/ML & Software Consulting Services',
  description: 'Professional AI/ML consulting, chatbot development, website development, and custom software solutions. Expert in machine learning, data science, and full-stack development.',
  keywords: 'AI consulting, machine learning, chatbot development, website development, software development, data science, NIT Jamshedpur',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
