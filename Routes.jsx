import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import TripHistory from './pages/trip-history';
import TravelRecommendations from './pages/travel-recommendations';
import LocationPermission from './pages/location-permission';
import DestinationDetails from './pages/destination-details';
import UserProfile from './pages/user-profile';
import ItineraryPlanner from './pages/itinerary-planner';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<LocationPermission />} />
        <Route path="/trip-history" element={<TripHistory />} />
        <Route path="/travel-recommendations" element={<TravelRecommendations />} />
        <Route path="/location-permission" element={<LocationPermission />} />
        <Route path="/destination-details" element={<DestinationDetails />} />
        <Route path="/user-profile" element={<UserProfile />} />
        <Route path="/itinerary-planner" element={<ItineraryPlanner />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
