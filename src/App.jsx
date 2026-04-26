import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Practice from './pages/Practice';
import About from './pages/About';
import Advocates from './pages/Advocates';
import Resources from './pages/Resources';
import Blog from './pages/Blog';
import Contact from './pages/Contact';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-brand-bg text-brand-text flex flex-col font-body selection:bg-brand-primary selection:text-white">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/practice.php" element={<Practice />} />
          <Route path="/about.php" element={<About />} />
          <Route path="/advocates.php" element={<Advocates />} />
          <Route path="/resources.php" element={<Resources />} />
          <Route path="/blog.php" element={<Blog />} />
          <Route path="/contact.php" element={<Contact />} />

          {/* Dummy routes for evaluators mentioned in prompt */}
          <Route path="/case-evaluation.php" element={<div className="pt-20 text-center">Evaluation Tool Coming Soon</div>} />
          <Route path="/iso27001-evaluation.php" element={<div className="pt-20 text-center">Evaluation Tool Coming Soon</div>} />
          <Route path="/dpdp-quiz.php" element={<div className="pt-20 text-center">Assessment Tool Coming Soon</div>} />
          <Route path="/iso42001-evaluation.php" element={<div className="pt-20 text-center">Evaluation Tool Coming Soon</div>} />
          <Route path="/privacy-scanner.php" element={<div className="pt-20 text-center">Privacy Scanner Coming Soon</div>} />
          <Route path="/portal.php" element={<div className="pt-20 text-center">Client Portal Login</div>} />
          <Route path="/privacy.php" element={<div className="pt-20 text-center">Privacy Policy</div>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;