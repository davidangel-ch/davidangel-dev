import Link from 'next/link'
import { Header, Footer, Contact, Arrow } from './components/site'

export default function NotFound() {
  return <>
    <Header />
    <main id="main-content">
      <div className="container not-found">
        <span className="eyebrow">404 / Page not found</span>
        <h1>Let’s get you<br /><em>back to the work.</em></h1>
        <p>This page isn’t here. The selected projects are a good place to start.</p>
        <Link className="button" href="/#work">View selected work <Arrow /></Link>
      </div>
      <Contact />
    </main>
    <Footer />
  </>
}
