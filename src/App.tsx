import { useEffect } from "react";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import { LandingPage } from "./pages/LandingPage";
import { ProjectsPage } from "./pages/ProjectsPage";
import { FavoritesPage } from "./pages/FavoritesPage";
import { ProfilePage } from "./pages/ProfilePage";
import { BuildingKirkeveienPage } from "./pages/BuildingKirkeveienPage";
import { ApartmentDetailPage } from "./pages/ApartmentDetailPage";
import { InterestPage } from "./pages/InterestPage";
import { Footer } from "./components/Footer";

// Scroller til toppen hver gang URL-en endres (BrowserRouter gjør ikke dette selv)
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function AppLayout() {
  const { pathname } = useLocation();

  return (
    <div className="flex min-h-screen flex-col bg-[#F5F5F5]">
      <ScrollToTop />

      <div className="min-h-[54rem]">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/boligprosjekter" element={<ProjectsPage />} />
          <Route path="/favoritter" element={<FavoritesPage />} />
          <Route path="/profil" element={<ProfilePage />} />
          <Route path="/profil/:section" element={<ProfilePage />} />

          {/* Bygget → leilighetssiden og meld interesse */}
          <Route
            path="/prosjekt/kirkeveien-park"
            element={<BuildingKirkeveienPage />}
          />
          <Route
            path="/prosjekt/kirkeveien-park/meld-interesse"
            element={<InterestPage />}
          />
          <Route
            path="/prosjekt/kirkeveien-park/:apartmentId"
            element={<ApartmentDetailPage />}
          />

          {/* Ukjente adresser sendes til forsiden */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>

      {/* key={pathname} nullstiller kontaktskjemaet automatisk ved sidebytte */}
      <Footer key={pathname} />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}
