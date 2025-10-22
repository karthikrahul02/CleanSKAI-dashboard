import { useState } from 'react';
import { Menu, X, Wind } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  user: string | null;
  setUser: (user: string | null) => void;
}

export default function Navbar({ activeTab, setActiveTab, user, setUser }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [username, setUsername] = useState('');

  const navItems = ['Home', 'Overview', 'Sources', 'Forecast', 'Improvements'];

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim()) {
      setUser(username.trim());
      setShowLoginModal(false);
      setUsername('');
    }
  };

  return (
    <>
      <nav className="bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <Wind className="w-8 h-8 text-cyan-300" />
              <div>
                <h1 className="text-xl font-bold tracking-tight">CleanSkAI</h1>
                <p className="text-xs text-cyan-200">AI Pollution Intelligence</p>
              </div>
            </div>

            <div className="hidden md:flex items-center space-x-1">
              {navItems.map((item) => (
                <button
                  key={item}
                  onClick={() => setActiveTab(item.toLowerCase())}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    activeTab === item.toLowerCase()
                      ? 'bg-cyan-500 text-white shadow-lg'
                      : 'text-cyan-100 hover:bg-blue-700'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="hidden md:flex items-center space-x-4">
              {user ? (
                <>
                  <span className="text-cyan-200">Hi, {user}!</span>
                  <button
                    onClick={() => setUser(null)}
                    className="px-4 py-2 bg-red-500 hover:bg-red-600 rounded-lg font-medium transition-colors"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <button
                  onClick={() => setShowLoginModal(true)}
                  className="px-4 py-2 bg-cyan-500 hover:bg-cyan-600 rounded-lg font-medium transition-colors"
                >
                  Login
                </button>
              )}
            </div>

            <button
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-blue-800 border-t border-blue-700">
            <div className="px-4 py-3 space-y-2">
              {navItems.map((item) => (
                <button
                  key={item}
                  onClick={() => {
                    setActiveTab(item.toLowerCase());
                    setMobileMenuOpen(false);
                  }}
                  className={`block w-full text-left px-4 py-2 rounded-lg font-medium transition-all ${
                    activeTab === item.toLowerCase()
                      ? 'bg-cyan-500 text-white'
                      : 'text-cyan-100 hover:bg-blue-700'
                  }`}
                >
                  {item}
                </button>
              ))}
              <div className="pt-2 border-t border-blue-700">
                {user ? (
                  <>
                    <p className="text-cyan-200 px-4 py-2">Hi, {user}!</p>
                    <button
                      onClick={() => {
                        setUser(null);
                        setMobileMenuOpen(false);
                      }}
                      className="block w-full text-left px-4 py-2 bg-red-500 hover:bg-red-600 rounded-lg font-medium"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => {
                      setShowLoginModal(true);
                      setMobileMenuOpen(false);
                    }}
                    className="block w-full text-left px-4 py-2 bg-cyan-500 hover:bg-cyan-600 rounded-lg font-medium"
                  >
                    Login
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </nav>

      {showLoginModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Welcome Back</h2>
            <form onSubmit={handleLogin}>
              <input
                type="text"
                placeholder="Enter your name"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none mb-4"
                autoFocus
              />
              <div className="flex space-x-3">
                <button
                  type="submit"
                  className="flex-1 bg-cyan-500 hover:bg-cyan-600 text-white font-medium py-3 rounded-lg transition-colors"
                >
                  Login
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowLoginModal(false);
                    setUsername('');
                  }}
                  className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 font-medium py-3 rounded-lg transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
