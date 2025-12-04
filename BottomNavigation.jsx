import React from 'react';
import { NavLink } from 'react-router-dom';
import Icon from '../AppIcon';

const BottomNavigation = () => {
  const navItems = [
    {
      path: '/travel-recommendations',
      icon: 'Compass',
      label: 'Rekomendasi',
    },
    {
      path: '/itinerary-planner',
      icon: 'Calendar',
      label: 'Rencana Perjalanan',
    },
    {
      path: '/trip-history',
      icon: 'History',
      label: 'Riwayat',
    },
    {
      path: '/user-profile',
      icon: 'User',
      label: 'Profil',
    },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-100 bg-card border-t border-border lg:hidden">
      <div className="flex items-center justify-around h-16 px-2">
        {navItems?.map((item) => (
          <NavLink
            key={item?.path}
            to={item?.path}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center flex-1 h-full px-2 transition-colors duration-200 ${
                isActive
                  ? 'text-primary' :'text-muted-foreground hover:text-foreground'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon
                  name={item?.icon}
                  size={24}
                  strokeWidth={isActive ? 2.5 : 2}
                  className="mb-1"
                />
                <span className="text-xs font-medium">{item?.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
};

export default BottomNavigation;