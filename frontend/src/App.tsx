import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Projects from './components/Projects';
import Brands from './components/Brands';
import Contact from './components/Contact';
import Footer from './components/Footer';
import About from './components/About';
import AdminLogin from './components/AdminLogin';
import AdminSignup from './components/AdminSignup';

// import AdminLogin from './components/AdminLogin';
import AdminDashboard from './components/Admindashboard';
import { Route, Routes } from 'react-router-dom';
import ProtectedRoute from './components/ProtectRoute';

function HomePage() {
  return (<>
    <div className="min-h-screen">
      <Header />
      <Hero />
      <Projects />
      <Services />
      <About />
      
      <Brands />
      <Contact />
      <Footer />
      {/* <AdminLogin></AdminLogin> */}
      {/* <AdminSignup></AdminSignup> */}
      {/* <AdminDashboard></AdminDashboard> */}
      
    </div>
    </>
  );
}
function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin/signup" element={<AdminSignup />} />
     <Route
  path="/admin/dashboard"
  element={
    <ProtectedRoute>
      <AdminDashboard />
    </ProtectedRoute>
  }
/>

    </Routes>
  );
}

export default App;
