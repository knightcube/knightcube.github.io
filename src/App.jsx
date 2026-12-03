import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';

// New Video Editing & Supporting Creative Portfolio Pages
import VideoEditingWork from './pages/VideoEditingWork';
import CreativeOverview from './pages/CreativeOverview';
import Creative3D from './pages/Creative3D';
import CreativeMotion from './pages/CreativeMotion';

// Preserved Legacy & Secondary Routes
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

function App() {
  return (
    <Router>
      <div className="grid-bg" />
      <Navbar />

      <Routes>
        {/* Primary Video Editing Portfolio Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/video-editing" element={<VideoEditingWork />} />
        <Route path="/creative" element={<CreativeOverview />} />
        <Route path="/creative/3d" element={<Creative3D />} />
        <Route path="/creative/motion" element={<CreativeMotion />} />
        <Route path="/contact" element={<Contact />} />

        {/* Preserved Case Studies & Secondary/Legacy Routes */}
        <Route path="/projects/:id" element={<CaseStudy />} />
        <Route path="/software" element={<SoftwareWork />} />
        <Route path="/ar-vr" element={<ArVrWork />} />
        <Route path="/animations" element={<AnimationsWork />} />
        <Route path="/graphics" element={<GraphicsWork />} />
        <Route path="/archives" element={<Archives />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/course/:productId" element={<CourseDetails />} />
        <Route path="/checkout/:productId" element={<Checkout />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;