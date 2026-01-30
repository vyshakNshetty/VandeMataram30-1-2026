import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';

import ScrollToTop from './Components/ScrollToTop';

// Website Pages
import HomePage from './Pages/HomePages/Home';
import OurModel from './Pages/OurModel/OurModel';
import ActivityPage from './Pages/Activities/ActivityHome';
import GalleryPage from './Pages/Gallery/GalleryHome';
import SupportUsPage from './Pages/SupportPage/SupportUs';
import AboutPage from './Pages/About/About';
import ContactPage from './Pages/ContactPage/ContactHome';
import AdrishyaSection from './Pages/Activities/AdrishyaPage';
import AboutSection from './Pages/HomePages/Home';
import NewsSection from './Pages/HomePages/NewsPage';
import AllNewsPage from './Pages/HomePages/Allnews';
import NewsDetailPage from './Pages/HomePages/NewsDetailPage';
// Layouts
import WebsiteLayout from './WebsiteLayout';
import DashboardLayout from './DashBoard';

// DashBoard 
import { Navigate } from "react-router-dom";
import Home from './Pages/Dashboard/Home'
import Backgrounds from './Pages/Dashboard/Backgrounds'
import Dashboard_news from './Pages/Dashboard/News'
import ActivitiesDashboard from './Pages/Dashboard/Activities';
import GalleryToggle from './Pages/Dashboard/Gallery';
import Team from './Pages/Dashboard/Team';
import SteeringTeam from './Pages/Dashboard/BoardTeam';
import UserManagementPage from './Pages/Dashboard/UsersManagent';
import ChangePassword from './Pages/Dashboard/Reset_password';
import PrivateRouters from './service/PrivateRouters';
import Login from './Components/Dashboard/Login';
import NotFound from './Components/Dashboard/NotFound';
import TermsAndConditions from './Pages/TermsAndConditions';
import PrivacyPolicy from './Pages/PrivacyandPolicy';
import Dashboard_volunteer_experience from './Pages/Dashboard/VoluenteerExperience';

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>

        {/* Website Public Layout */}
        <Route element={<WebsiteLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/model" element={<OurModel />} />
          <Route path="/activities" element={<ActivityPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/support" element={<SupportUsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/adhrishya" element={<AdrishyaSection />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/a" element={<AboutSection />} />
          <Route path="/news" element={<AllNewsPage />} />
          <Route path="/news/:newsId" element={<NewsDetailPage />} />
          <Route path="/terms-conditions" element={<TermsAndConditions />} />
          <Route path="/privacy-and-policy" element={<PrivacyPolicy />} />
        </Route>

        {/* Login Route */}
        <Route path="/admin/login" element={<Login />} />

        <Route
          path="/dashboard"
          element={<PrivateRouters><DashboardLayout /></PrivateRouters>}>
          <Route index element={<Navigate to="home" replace />} />
          <Route path="home" element={<Home />} />
          <Route path="bggrounds" element={<Backgrounds />} /> 
          <Route path="voluenterr_experience_form" element={<Dashboard_volunteer_experience />} /> 
          <Route path="news" element={<Dashboard_news />} />
          <Route path="activities" element={<ActivitiesDashboard />} />
          <Route path="gallery" element={<GalleryToggle />} />
          <Route path="team" element={<Team />} />
          <Route path="board_team" element={<SteeringTeam />} />
          <Route path="users" element={<UserManagementPage />} />
          <Route path='reset_password' element={<ChangePassword/>}/>
        </Route>

        {/* 404 Page */}
        <Route path="*" element={<NotFound />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
