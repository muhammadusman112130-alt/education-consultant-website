import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';

const ROUTE_META = {
  '/': {
    title: 'Study Abroad | Explore Global Education Opportunities',
    description:
      'Explore global universities, accredited degree programs, scholarships, and study destinations with EDUVERSE international education advisory and guidance.',
  },
  '/countries': {
    title: 'Study Destinations | Study Abroad',
    description:
      'Compare international study destinations, regions, degree levels, and university environments to plan your study abroad path.',
  },
  '/universities': {
    title: 'Universities | Find Your Study Destination',
    description:
      'Explore international universities by country, city, field of study, and degree level across leading study destinations.',
  },
  '/programs': {
    title: 'Programs | Find the Right Degree',
    description:
      'Search Bachelor’s, Master’s, and PhD programs abroad by field of study, university, country, duration, and intake.',
  },
  '/scholarships': {
    title: 'Scholarships | Study Abroad Funding',
    description:
      'Explore international scholarship opportunities and funding options filtered by country, degree level, field, and scholarship type.',
  },
  '/study-abroad': {
    title: 'Study Abroad Guide | Plan Your Journey',
    description:
      'Understand the step-by-step international admission timeline, application checklist, intakes, and study abroad preparation process.',
  },
  '/blog': {
    title: 'Study Guide | Education Abroad',
    description:
      'Read practical study abroad articles covering university applications, scholarships, visa preparation, and international student life.',
  },
  '/about': {
    title: 'About Us | Education Abroad',
    description:
      'Learn about EDUVERSE’s mission, transparent advisory approach, and structured support for international education planning.',
  },
  '/success-stories': {
    title: 'Success Stories | Education Abroad',
    description:
      'Explore illustrative sample student journeys and study paths across international destinations, universities, and fields.',
  },
  '/faq': {
    title: 'FAQs | Education Abroad',
    description:
      'Find answers to frequently asked questions about admissions, university selection, scholarships, intakes, and study abroad planning.',
  },
  '/contact': {
    title: 'Contact Us | Education Abroad',
    description:
      'Get in touch with EDUVERSE with general inquiries about study destinations, programs, universities, and consultation support.',
  },
  '/consultation': {
    title: 'Free Consultation | Education Abroad',
    description:
      'Request a free initial education abroad consultation to discuss your academic background, preferred countries, and target intake.',
  },
};

function updateHeadMetaTag(selector, attr, value) {
  const el = document.querySelector(selector);
  if (el && value) {
    el.setAttribute(attr, value);
  }
}

function MainLayout() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const matchedMeta = ROUTE_META[pathname];
    const currentUrl = `${window.location.origin}${pathname}`;

    if (matchedMeta) {
      document.title = matchedMeta.title;
      updateHeadMetaTag('meta[name="description"]', 'content', matchedMeta.description);
      updateHeadMetaTag('meta[property="og:title"]', 'content', matchedMeta.title);
      updateHeadMetaTag('meta[property="og:description"]', 'content', matchedMeta.description);
      updateHeadMetaTag('meta[name="twitter:title"]', 'content', matchedMeta.title);
      updateHeadMetaTag('meta[name="twitter:description"]', 'content', matchedMeta.description);
    }

    updateHeadMetaTag('link[rel="canonical"]', 'href', currentUrl);
    updateHeadMetaTag('link[rel="alternate"][hreflang="en"]', 'href', currentUrl);
    updateHeadMetaTag('link[rel="alternate"][hreflang="x-default"]', 'href', currentUrl);
    updateHeadMetaTag('meta[property="og:url"]', 'content', currentUrl);
  }, [pathname]);

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);

  return (
    <div className="app-shell">
      <Navbar />
      <main id="main-content">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default MainLayout;
