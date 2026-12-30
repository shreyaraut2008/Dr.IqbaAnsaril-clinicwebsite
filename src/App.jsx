import { useCallback, useEffect, useState } from 'react';
import TopBar from './components/TopBar/TopBar.jsx';
import Header from './components/Header/Header.jsx';
import Hero from './components/Hero/Hero.jsx';
import CareStrip from './components/CareStrip/CareStrip.jsx';
import About from './components/About/About.jsx';
import Stats from './components/Stats/Stats.jsx';
import Conditions from './components/Conditions/Conditions.jsx';
import Community from './components/Community/Community.jsx';
import Testimonials from './components/Testimonials/Testimonials.jsx';
import CtaBanner from './components/CtaBanner/CtaBanner.jsx';
import Footer from './components/Footer/Footer.jsx';
import ConsultationModal from './components/ConsultationModal/ConsultationModal.jsx';
import PageLoader from './components/PageLoader/PageLoader.jsx';
import AboutPage from './pages/AboutPage/AboutPage.jsx';
import BlogPage from './pages/BlogPage/BlogPage.jsx';
import BlogArticlePage from './pages/BlogPage/BlogArticlePage.jsx';
import ContactPage from './pages/ContactPage/ContactPage.jsx';
import TreatmentsPage from './pages/TreatmentsPage/TreatmentsPage.jsx';

function parseRoute() {
  const hash = window.location.hash;
  const path = window.location.pathname;

  if (hash.startsWith('#blog/') && hash.length > 6) {
    return { page: 'blog-detail', slug: decodeURIComponent(hash.slice(6)) };
  }
  if (path.startsWith('/blog/') && path.length > 6) {
    return { page: 'blog-detail', slug: decodeURIComponent(path.slice(6)) };
  }
  const h = hash.toLowerCase();
  const p = path.toLowerCase();
  if (h === '#about' || p === '/about') return { page: 'about', slug: '' };
  if (h === '#treatments' || p.startsWith('/treatments')) return { page: 'treatments', slug: '' };
  if (h === '#blog' || p === '/blog') return { page: 'blog', slug: '' };
  if (h === '#contact' || p === '/contact') return { page: 'contact', slug: '' };
  return { page: 'home', slug: '' };
}

const PAGE_TITLES = {
  home: "Dr. Iqbal R. Ansari's German Homeopathy Clinic | Mira Road",
  about: 'About Dr. Iqbal R. Ansari | German Homeopathy Clinic',
  treatments: 'All Treatments | German Homeopathy Clinic',
  blog: 'Blogs & Articles | German Homeopathy Clinic',
  contact: 'Contact Us | German Homeopathy Clinic',
};

export default function App() {
  const [route, setRoute] = useState(parseRoute);
  const [isConsultOpen, setConsultOpen] = useState(false);
  const [presetConcern, setPresetConcern] = useState('');

  useEffect(() => {
    const onLocationChange = () => setRoute(parseRoute());
    window.addEventListener('hashchange', onLocationChange);
    window.addEventListener('popstate', onLocationChange);
    return () => {
      window.removeEventListener('hashchange', onLocationChange);
      window.removeEventListener('popstate', onLocationChange);
    };
  }, []);

  useEffect(() => {
    if (route.page !== 'blog-detail') {
      document.title = PAGE_TITLES[route.page] || PAGE_TITLES.home;
    }
  }, [route.page]);

  const navigate = useCallback((targetPage, hash = '') => {
    if (targetPage === 'blog-detail' && hash.startsWith('#blog/')) {
      const slug = decodeURIComponent(hash.slice(6));
      setRoute({ page: 'blog-detail', slug });
      if (window.location.hash !== hash) {
        window.history.pushState(null, '', hash);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const validPages = ['home', 'about', 'treatments', 'blog', 'contact'];
    const resolvedPage = validPages.includes(targetPage) ? targetPage : 'home';
    const targetHash = hash || `#${resolvedPage}`;

    setRoute({ page: resolvedPage, slug: '' });
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }

    if (resolvedPage !== 'home' || targetHash === '#home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (targetHash.startsWith('#')) {
      requestAnimationFrame(() => {
        const el = document.querySelector(targetHash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    }
  }, []);

  const openConsultation = useCallback((concern = '') => {
    setPresetConcern(typeof concern === 'string' ? concern : '');
    setConsultOpen(true);
  }, []);
  const closeConsultation = useCallback(() => setConsultOpen(false), []);

  const headerPage = route.page === 'blog-detail' ? 'blog' : route.page;

  return (
    <>
      <PageLoader />
      <a className="skip-link" href="#main">Skip to content</a>
      {route.page !== 'about' && <TopBar />}
      <Header currentPage={headerPage} onNavigate={navigate} onBook={openConsultation} />
      <main id="main" key={`${route.page}-${route.slug}`} className="page-transition">
        {route.page === 'about' && <AboutPage onNavigate={navigate} onBook={openConsultation} />}
        {route.page === 'treatments' && <TreatmentsPage onNavigate={navigate} onBook={openConsultation} />}
        {route.page === 'blog' && <BlogPage onNavigate={navigate} onBook={openConsultation} />}
        {route.page === 'blog-detail' && (
          <BlogArticlePage slug={route.slug} onNavigate={navigate} onBook={openConsultation} />
        )}
        {route.page === 'contact' && <ContactPage onNavigate={navigate} />}
        {route.page === 'home' && (
          <>
            <Hero onBook={openConsultation} />
            <CareStrip />
            <About onNavigate={navigate} />
            <Stats />
            <Conditions onSelect={openConsultation} />
            <Community />
            <Testimonials />
            <CtaBanner onBook={openConsultation} />
          </>
        )}
      </main>
      <Footer onNavigate={navigate} darkBottom={route.page !== 'home'} />
      <ConsultationModal
        isOpen={isConsultOpen}
        onClose={closeConsultation}
        presetConcern={presetConcern}
      />
    </>
  );
}
