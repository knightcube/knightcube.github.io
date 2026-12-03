import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Services from './pages/Services';
import Courses from './pages/Courses';
import Apps from './pages/Apps';
import About from './pages/About';
import VideosEdits from './pages/VideosEdits';

// Technical & Preserved Content Routes
import SoftwareWork from './pages/SoftwareWork';
import ArVrWork from './pages/ArVrWork';
import AnimationsWork from './pages/AnimationsWork';
import GraphicsWork from './pages/GraphicsWork';

import CaseStudy from './pages/CaseStudy';
import Shop from './pages/Shop';
import Archives from './pages/Archives';
import Contact from './pages/Contact';
import Gallery from './pages/Gallery';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import Checkout from './pages/Checkout';
import CourseDetails from './pages/CourseDetails';
import Admin from './pages/Admin';

// Scroll to top helper on route transitions
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Navbar />

      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/apps" element={<Apps />} />
          <Route path="/about" element={<About />} />
          <Route path="/videos-edits" element={<VideosEdits />} />
          <Route path="/videos" element={<VideosEdits />} />

          {/* Redirect deprecated projects routes to Apps */}
          <Route path="/software" element={<Navigate to="/apps" replace />} />
          <Route path="/projects" element={<Navigate to="/apps" replace />} />
          <Route path="/ar-vr" element={<ArVrWork />} />
          <Route path="/3d-work" element={<ArVrWork />} />
          <Route path="/animations" element={<AnimationsWork />} />
          <Route path="/graphics" element={<GraphicsWork />} />
          <Route path="/projects/:id" element={<CaseStudy />} />
          <Route path="/archives" element={<Archives />} />
          <Route path="/guides" element={<Archives />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/templates" element={<Shop />} />
          <Route path="/course/:productId" element={<CourseDetails />} />
          <Route path="/checkout/:productId" element={<Checkout />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </div>

      <Footer />
    </Router>
  );
}

export default App;