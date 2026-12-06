import { NavLink, Outlet } from 'react-router-dom';
import { Home, Sprout, User, BookOpen, MessageCircle, Phone, Menu, X } from 'lucide-react';
import { useState } from 'react';

const Layout = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { to: '/', icon: Home, label: 'Home' },
    { to: '/recommendations', icon: Sprout, label: 'Crop Assistant' },
    { to: '/dashboard', icon: User, label: 'My Farm' },
    { to: '/resources', icon: BookOpen, label: 'Learn' },
    { to: '/chat', icon: MessageCircle, label: 'AI Helper' },
    { to: '/contact', icon: Phone, label: 'Support' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-forest-50 via-earth-50 to-sky-50">
      <nav className="bg-white shadow-xl border-b-4 border-forest-500 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-18">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-forest-500 to-forest-600 rounded-xl flex items-center justify-center shadow-lg">
                <Sprout className="h-7 w-7 text-white" />
              </div>
              <div>
                <span className="text-2xl font-bold text-forest-800">AgriSmart</span>
                <p className="text-xs text-earth-600 -mt-1">Farming Made Simple</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex space-x-2">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `flex items-center space-x-2 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? 'text-forest-700 bg-forest-100 shadow-md border border-forest-200'
                        : 'text-earth-700 hover:text-forest-700 hover:bg-forest-50 hover:shadow-sm'
                    }`
                  }
                >
                  <item.icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </NavLink>
              ))}
            </div>

            {/* Mobile menu button */}
            <div className="lg:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-navigation"
                className="p-2 rounded-lg text-earth-600 hover:text-forest-600 hover:bg-forest-50 transition-colors"
              >
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div id="mobile-navigation" className="lg:hidden border-t border-earth-200 py-4">
              <div className="grid grid-cols-2 gap-3">
                {navItems.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `flex flex-col items-center space-y-1 p-4 rounded-xl text-xs font-medium transition-all ${
                        isActive
                          ? 'text-forest-700 bg-forest-100 shadow-sm border border-forest-200'
                          : 'text-earth-700 hover:text-forest-700 hover:bg-forest-50'
                      }`
                    }
                  >
                    <item.icon className="h-6 w-6" />
                    <span>{item.label}</span>
                  </NavLink>
                ))}
              </div>
            </div>
          )}
        </div>
      </nav>
      
      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;