import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import Icon from '../AppIcon';

const TopNavigation = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
    <>
      <header className="sticky top-0 z-100 bg-card border-b border-border">
        <div className="flex items-center justify-between h-16 px-4 lg:px-6">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-lg transition-all duration-200 hover:bg-primary/20">
              <Icon name="MapPin" size={24} color="var(--color-primary)" strokeWidth={2.5} />
            </div>
            <span className="text-xl font-bold text-foreground">VisitPlanner AI</span>
          </div>

          <nav className="hidden lg:flex items-center gap-1">
            {navItems?.map((item) => (
              <NavLink
                key={item?.path}
                to={item?.path}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 magnetic-snap ${
                    isActive
                      ? 'bg-primary text-primary-foreground'
                      : 'text-foreground hover:bg-muted'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon
                      name={item?.icon}
                      size={20}
                      strokeWidth={isActive ? 2.5 : 2}
                    />
                    <span className="font-medium">{item?.label}</span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden flex items-center justify-center w-10 h-10 rounded-lg hover:bg-muted transition-colors duration-200"
            aria-label="Toggle menu"
          >
            <Icon name={mobileMenuOpen ? 'X' : 'Menu'} size={24} />
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-border bg-card">
            <nav className="flex flex-col p-2">
              {navItems?.map((item) => (
                <NavLink
                  key={item?.path}
                  to={item?.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                      isActive
                        ? 'bg-primary text-primary-foreground'
                        : 'text-foreground hover:bg-muted'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Icon
                        name={item?.icon}
                        size={20}
                        strokeWidth={isActive ? 2.5 : 2}
                      />
                      <span className="font-medium">{item?.label}</span>
                    </>
                  )}
                </NavLink>
              ))}
            </nav>
          </div>
        )}
      </header>
    </>
  );
};

export default TopNavigation;