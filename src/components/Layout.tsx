import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header'
import { useLayoutEffect } from 'react'
import Footer from './Footer'

export default function Layout() {
  const { pathname } = useLocation()

  useLayoutEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    })
  }, [pathname])


  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}