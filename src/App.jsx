import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import Insights from './pages/Insights';
import AddEditModal from './components/AddEditModal';

function App() {
  return (
    <AppProvider>
      <Router>
        <div className="flex h-screen w-screen overflow-hidden bg-root-bg text-zinc-300 relative">
          <Sidebar />
          <main className="flex-1 flex flex-col overflow-hidden">
            <Header />
            <div className="flex-1 overflow-y-auto p-4 md:p-8">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/transactions" element={<Transactions />} />
                <Route path="/insights" element={<Insights />} />
              </Routes>
            </div>
          </main>
        </div>
        <AddEditModal />
      </Router>
    </AppProvider>
  );
}

export default App;
