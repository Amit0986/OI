import './App.css';
import Header from './components/Header';
import SidebarTable from './components/SidebarTable';
import MainDataTable from './components/MainDataTable';

// --- Main App Component ---
export default function App() {
  return (
    <div className="app-container">
      <Header />

      <main className="app-main">
        <div className="app-sidebar-container">
          <SidebarTable />
        </div>

        <div className="app-main-content">
          <MainDataTable />
        </div>
      </main>

    </div>
  );
}
