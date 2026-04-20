import './App.css'
import { useEffect } from 'react'
import { createBrowserRouter, Link, RouterProvider } from 'react-router-dom'
import PropTypes from 'prop-types'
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
  {
    path: '*',
    element: <NotFoundPage/>
  },
])

function App() {
  return <RouterProvider router={router} />
}

function usePageTitle(title) {
  useEffect(() => {
    document.title = title
  }, [title])
}

function PageLayout({ title, children }) {
  usePageTitle(title)

  return (
    <>
      <TopHeader/>
      <BackToTop/>
      <Header/>
      {children}
      <Footer/>
    </>
  )
}

PageLayout.propTypes = {
  title: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
}

function Home() {
  return (
    <PageLayout title='Accueil | Programme FUTUR'>
      <Hero/>
      <About/>
      <Formations/>
      <Emplacements/>
      <Realisations/>
      <Partners/>
    </PageLayout>
  )
}

function AproposPage() {
  return (
    <PageLayout title='A Propos | Programme FUTUR'>
      <Title>A PROPOS</Title>
      <Abouts/>
      <Teams/>
      <PartnerSection/>
    </PageLayout>
  )
}

function RealisationsPage() {
  return (
    <PageLayout title='Réalisations | Programme FUTUR'>
      <Title>REALISATIONS</Title>
      <RealisationsFilter/>
    </PageLayout>
  )
}

function FormationsPage() {
  return (
    <PageLayout title='Formations | Programme FUTUR'>
      <Title>FORMATIONS</Title>
      <FormationsDetails/>
    </PageLayout>
  )
}

function ContactPage() {
  return (
    <PageLayout title='Contacts | Programme FUTUR'>
      <Title>CONTACTS</Title>
      <section className='px-4 py-12 text-center'>
        <p className='mx-auto max-w-2xl text-lg text-[#24324d]'>
          La section contact est en cours de finalisation. Vous pouvez déjà nous joindre via nos réseaux sociaux.
        </p>
      </section>
    </PageLayout>
  )
}

function InscriptionPage() {
  return (
    <PageLayout title='Inscription | Programme FUTUR'>
      <Title>INSCRIPTION</Title>
      <section className='px-4 py-12 text-center'>
        <p className='mx-auto max-w-2xl text-lg text-[#24324d]'>
          Le formulaire d&apos;inscription sera bientôt disponible. Revenez bientôt pour finaliser votre inscription.
        </p>
      </section>
    </PageLayout>
  )
}

function NotFoundPage() {
  return (
    <PageLayout title='Page introuvable | Programme FUTUR'>
      <Title>404</Title>
      <section className='px-4 py-12 text-center'>
        <p className='text-lg text-[#24324d]'>Cette page n&apos;existe pas.</p>
        <Link className='mt-6 inline-block rounded-xl bg-[#24324d] px-6 py-3 font-semibold text-white' to='/'>
          Retour à l&apos;accueil
        </Link>
      </section>
    </PageLayout>
  )
}

export default App
