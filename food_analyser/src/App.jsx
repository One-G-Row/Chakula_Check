import { useState, useEffect } from 'react';

import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import AnalysisResults from './components/AnalysisResults';
import AnalyzeFood from './components/AnalyzeFood';
import ScanHistory from './components/ScanHistory';
import FoodGuide from './components/FoodGuide';
import Login from './components/Login';
import Logout from './components/Logout';
import Signup from './components/Signup';
import QRCodeScanner from './components/QRCodeScanner';
import Footer from './components/Footer';

function App() {
  
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Signup />} />
        <Route path="/*" element={<AppShell />} />//changed from AppShell to Signup as the startup pages for testing purposes
      </Routes>
    </Router>
  );
}

function AppShell() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  
    useEffect(() => { 
        const token = localStorage.getItem('token');
        if(token){
            setIsAuthenticated(true)
        }
    }, [])
  
  const location = useLocation();

  const navItems = [
    { label: 'Analyze', icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect x="2" y="7" width="20" height="14" rx="2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M8 7V5h3v2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="12" cy="13" r="3" stroke="currentColor" stroke-width="2"/>
</svg>, path: '/analyze' },
//     { label: 'QR Scanner', icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//   <rect x="3" y="3" width="5" height="5" stroke="currentColor" stroke-width="2"/>
//   <rect x="16" y="3" width="5" height="5" stroke="currentColor" stroke-width="2"/>
//   <rect x="3" y="16" width="5" height="5" stroke="currentColor" stroke-width="2"/>
//   <rect x="16" y="16" width="5" height="5" stroke="currentColor" stroke-width="2"/>
//   <path d="M7 7h10M7 17h10M17 7v10M7 7v10" stroke="currentColor" stroke-width="2"/>
// </svg>, path: '/scanner' },
    { label: 'History', icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2"/>
  <path d="M12 8V12L15 15" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>, path: '/history' },
    { label: 'Guide', icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2"/>
  <path d="M12 8V16M8 12H16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
</svg>, path: '/guide' },
  ];

  const handleRefresh = () => {
    window.location.reload();
  }

  console.log("Authentication state: ", isAuthenticated)
  return (
    <div className="app-shell grid min-h-screen gap-8 lg:grid-cols-[320px_1fr]">

      <aside className="flex min-h-[calc(100vh-48px)] flex-col rounded-[32px] bg-[#0f2b1c] p-8 text-slate-50 shadow-[0_24px_55px_rgba(6,27,14,0.16)]">
        <div className="sidebar-top space-y-8 lg:fixed">
          <div className="space-y-1">
            <strong className="block text-2xl font-semibold tracking-tight">Chakula Check</strong>
            <span className="block text-sm text-slate-300">Analyze the organic quality of your food</span>
          </div>

          <nav className="grid gap-3">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`block rounded-2xl px-5 py-4 text-md font-semibold transition ${location.pathname === item.path ? 'bg-white/15 text-white shadow-inner' : 'text-slate-200 hover:bg-white/10 hover:text-white'}`}
              >
               <span className="flex items-center gap-3">
                 {item.icon}
                 {item.label}
               </span>
              </Link>
            ))}
            
          </nav>

          <button
            type="button"
            className="sidebar-action w-full rounded-full bg-emerald-950 px-5 py-4 text-sm font-semibold text-white transition hover:bg-emerald-900"
            onClick={handleRefresh}
          >
            <Link to="/analyze">
            <span className='flex items-center gap-3'>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2"/>
  <line x1="12" y1="8" x2="12" y2="16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
  <line x1="8" y1="12" x2="16" y2="12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
</svg> New Analysis</span>
</Link>
          </button>
        </div>

      </aside>

      <div className="main-shell space-y-6">
        <header className="topbar flex flex-col gap-4 rounded-[22px] border border-slate-300/30 bg-white/80 px-5 py-6 shadow-sm backdrop-blur-md sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="topbar-label text-[0.8rem] uppercase tracking-[0.2em] text-slate-500">
              Dashboard
              <Logout setIsAuthenticated={setIsAuthenticated} />
              </div>
            
            {/* <div className="topbar-brand text-2xl font-semibold text-slate-950">VitalityFood</div> */}
          </div>
         
        </header>

        <div className="page-content space-y-7">
          {isAuthenticated ? (
            <Routes>
              <Route path="/analyze" element={<AnalyzeFood />} />
              <Route path="/scanner" element={<QRCodeScanner />} />
              <Route path="/history" element={<ScanHistory />} />
              <Route path="/guide" element={<FoodGuide />} />
              <Route path="/results" element={<AnalysisResults />} />
              <Route path="/logout" element={<Logout />} />
            </Routes>
          ) : (
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/" element={<Signup />} />
            </Routes>
          )}

          
          {/* <Routes>
            <Route path="/analyze" element={<AnalyzeFood />} />
            <Route path="/scanner" element={<QRCodeScanner />} />
            <Route path="/history" element={<ScanHistory />} />
            <Route path="/guide" element={<FoodGuide />} />
            <Route path="/results" element={<AnalysisResults />} />
          </Routes> */}
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default App;
