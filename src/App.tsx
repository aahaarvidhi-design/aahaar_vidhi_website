import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Workshop from './pages/Workshop'
import Curriculum from './pages/Curriculum'
import Members from './pages/Members'
import Venue from './pages/Venue'
import Register from './pages/Register'
import Contact from './pages/Contact'

function Placeholder({ title }: { title: string }) {
  return (
    <section className="container mx-auto px-4 pt-32 pb-20 text-center">
      <h1 className="font-serif text-4xl font-bold text-primary">{title}</h1>
      <p className="mt-4 text-muted-foreground">Page coming soon.</p>
    </section>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/workshop" element={<Workshop />} />
          <Route path="/curriculum" element={<Curriculum />} />
          <Route path="/members" element={<Members />} />
          <Route path="/venue" element={<Venue />} />
          <Route path="/register" element={<Register />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Placeholder title="404 – Page Not Found" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}