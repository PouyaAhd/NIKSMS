import React from 'react'
import Header from './header'

interface LayoutProps {
  children: React.ReactNode
}

function Layout({ children }: LayoutProps) {
  return (
    <div style={{maxWidth: '1024px', margin: '0 auto'}}>
      <Header />
      <main>
        {children}
      </main>
    </div>
  )
}

export default Layout