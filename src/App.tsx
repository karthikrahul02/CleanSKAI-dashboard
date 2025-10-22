import { useState } from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Overview from './components/Overview';
import Sources from './components/Sources';
import Forecast from './components/Forecast';
import Improvements from './components/Improvements';

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [user, setUser] = useState<string | null>(null);

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <Home />;
      case 'overview':
        return <Overview />;
      case 'sources':
        return <Sources />;
      case 'forecast':
        return <Forecast />;
      case 'improvements':
        return <Improvements />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} user={user} setUser={setUser} />
      {renderContent()}
    </div>
  );
}

export default App;
