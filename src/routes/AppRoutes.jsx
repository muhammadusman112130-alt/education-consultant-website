import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Home from '../pages/Home/Home';
import About from '../pages/About';
import Countries from '../pages/Countries';
import CountryDetails from '../pages/CountryDetails';
import Universities from '../pages/Universities';
import UniversityDetails from '../pages/UniversityDetails';
import Programs from '../pages/Programs';
import ProgramDetails from '../pages/ProgramDetails';
import Scholarships from '../pages/Scholarships';
import ScholarshipDetails from '../pages/ScholarshipDetails';
import StudyAbroad from '../pages/StudyAbroad';
import SuccessStories from '../pages/SuccessStories';
import SuccessStoryDetails from '../pages/SuccessStoryDetails';
import Blog from '../pages/Blog';
import BlogDetails from '../pages/BlogDetails';
import FAQ from '../pages/FAQ';
import Contact from '../pages/Contact';
import Consultation from '../pages/Consultation';

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/countries" element={<Countries />} />
          <Route path="/countries/:countrySlug" element={<CountryDetails />} />
          <Route path="/universities" element={<Universities />} />
          <Route path="/universities/:universitySlug" element={<UniversityDetails />} />
          <Route path="/programs" element={<Programs />} />
          <Route path="/programs/:programSlug" element={<ProgramDetails />} />
          <Route path="/scholarships" element={<Scholarships />} />
          <Route path="/scholarships/:scholarshipSlug" element={<ScholarshipDetails />} />
          <Route path="/study-abroad" element={<StudyAbroad />} />
          <Route path="/success-stories" element={<SuccessStories />} />
          <Route path="/success-stories/:storySlug" element={<SuccessStoryDetails />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:blogSlug" element={<BlogDetails />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/consultation" element={<Consultation />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
