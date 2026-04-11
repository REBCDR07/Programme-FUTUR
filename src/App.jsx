import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import TopHeader from './components/TopHeader'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Formations from './components/Formations'
import Emplacements from './components/Emplacements'
import Realisations from './components/Realisations'
import Partners from './components/Partners'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'
import Title from './components/Title'
import Abouts from './components/Abouts'
import Teams from './components/Teams'
import PartnerSection from './components/PartnerSection'
import FormationsDetails from './components/FormationsDetails'
import RealisationsFilter from './components/RealisationsFilter'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Home/>
  },
  {
    path: '/about',
    element: <AproposPage/>
  },
  {
    path: '/realisations',
    element: <RealisationsPage/>
  },
  {
    path: '/formations',
    element: <FormationsPage/>
  },
  {
    path: '/contact',
    element: <ContactPage/>
  },
  {
    path: '/inscription',
    element: <InscriptionPage/>
  },
])

function App() {
  return <RouterProvider router={router} />
}

function Home() {
  document.title = 'Accueil | Programme FUTUR'
  return (
    <>
      <TopHeader/>
      <BackToTop/>
      <Header/>
      <Hero/>
      <About/>
      <Formations/>
      <Emplacements/>
      <Realisations/>
      <Partners/>
      <Footer/>
    </>
  )
}

function AproposPage() {
  document.title = 'A Propos | Programme FUTUR'
  return (
    <>
      <TopHeader/>
      <BackToTop/>
      <Header/>
      <Title>A PROPOS</Title>
      <Abouts/>
      <Teams/>
      <PartnerSection/>
      <Footer/>
    </>
  )
}

function RealisationsPage() {
  document.title = 'Réalisations | Programme FUTUR'
  return (
    <>
      <TopHeader/>
      <BackToTop/>
      <Header/>
      <Title>REALISATIONS</Title>
      <RealisationsFilter/>
      <Footer/>
    </>
  )
}

function FormationsPage() {
  document.title = 'Formations | Programme FUTUR'
  return (
    <>
      <TopHeader/>
      <BackToTop/>
      <Header/>
      <Title>FORMATIONS</Title>
      <FormationsDetails/>
      <Footer/>
    </>
  )
}

function ContactPage() {
  document.title = 'Contacts | Programme FUTUR'
  return (
    <>
      <TopHeader/>
      <BackToTop/>
      <Header/>
      <Title>CONTACTS</Title>
      <Footer/>
    </>
  )
}

function InscriptionPage() {
  document.title = 'Inscription | Programme FUTUR'
  return (
    <>
      <TopHeader/>
      <BackToTop/>
      <Header/>
      <Title>INSCRIPTION</Title>
      <Footer/>
    </>
  )
}

export default App
