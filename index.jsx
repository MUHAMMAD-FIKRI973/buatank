import React, { useState, useEffect } from 'react';
import TopNavigation from '../../components/ui/TopNavigation';
import BottomNavigation from '../../components/ui/BottomNavigation';
import LocationStatus from '../../components/ui/LocationStatus';
import ProfileHeader from './components/ProfileHeader';
import TravelPreferences from './components/TravelPreferences';
import LanguageSettings from './components/LanguageSettings';
import PrivacyControls from './components/PrivacyControls';
import NotificationSettings from './components/NotificationSettings';
import AccountManagement from './components/AccountManagement';

const UserProfile = () => {
  const [userData, setUserData] = useState({
    name: "Andi Pratama",
    email: "andi.pratama@email.com",
    location: "Makassar, Sulawesi Selatan",
    profileImage: "https://img.rocket.new/generatedImages/rocket_gen_img_1b43a9a75-1763293741541.png",
    profileImageAlt: "Professional headshot of Indonesian man with short black hair wearing casual blue shirt smiling warmly at camera",
    stats: {
      destinationsVisited: 24,
      tripsCompleted: 12,
      reviewsWritten: 18
    }
  });

  const [preferences, setPreferences] = useState({
    searchRadius: '25',
    categories: ['nature', 'culinary', 'history'],
    budgetRange: 'medium',
    transportation: 'car',
    travelStyles: ['family', 'solo'],
    accessibility: false
  });

  const [languageSettings, setLanguageSettings] = useState({
    language: 'id',
    currency: 'IDR',
    dateFormat: 'DD/MM/YYYY'
  });

  const [privacySettings, setPrivacySettings] = useState({
    shareLocation: true,
    saveSearchHistory: true,
    socialSharing: true,
    analytics: true
  });

  const [notificationSettings, setNotificationSettings] = useState({
    tripReminders: true,
    weatherAlerts: true,
    newRecommendations: true,
    priceAlerts: false,
    socialUpdates: true,
    promotional: false
  });

  const [accountInfo, setAccountInfo] = useState({
    subscription: 'Free',
    memberSince: '2024-01-15'
  });

  useEffect(() => {
    const savedLanguage = localStorage.getItem('userLanguage');
    if (savedLanguage) {
      setLanguageSettings((prev) => ({ ...prev, language: savedLanguage }));
    }
  }, []);

  const handlePhotoChange = () => {
    alert('Fitur upload foto akan segera tersedia!');
  };

  const handlePreferencesChange = (newPreferences) => {
    setPreferences(newPreferences);
  };

  const handleLanguageChange = (newSettings) => {
    setLanguageSettings(newSettings);
  };

  const handlePrivacyChange = (newPrivacy) => {
    setPrivacySettings(newPrivacy);
  };

  const handleNotificationsChange = (newNotifications) => {
    setNotificationSettings(newNotifications);
  };

  const handleAccountUpdate = (newAccount) => {
    setAccountInfo(newAccount);
  };

  return (
    <div className="min-h-screen bg-background">
      <TopNavigation />
      
      <div className="sticky top-16 z-50 bg-background border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <h1 className="text-lg font-bold text-foreground">Profil Pengguna</h1>
          <LocationStatus />
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 py-6 pb-24 lg:pb-6">
        <ProfileHeader
          userData={userData}
          onPhotoChange={handlePhotoChange} />


        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-6">
            <TravelPreferences
              preferences={preferences}
              onPreferencesChange={handlePreferencesChange} />

            
            <LanguageSettings
              settings={languageSettings}
              onSettingsChange={handleLanguageChange} />

          </div>

          <div className="space-y-6">
            <PrivacyControls
              privacy={privacySettings}
              onPrivacyChange={handlePrivacyChange} />

            
            <NotificationSettings
              notifications={notificationSettings}
              onNotificationsChange={handleNotificationsChange} />

            
            <AccountManagement
              account={accountInfo}
              onAccountUpdate={handleAccountUpdate} />

          </div>
        </div>
      </main>

      <BottomNavigation />
    </div>);

};

export default UserProfile;