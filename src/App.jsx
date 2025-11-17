import Header from './components/Header';
import SidebarTable from './components/SidebarTable';
import MainDataTable from './components/MainDataTable';

// --- Main App Component ---
export default function App() {
  return (
    <div className="max-w-1screen bg-gray-100 font-inter">
      <Header />

      <main className="flex flex-col md:flex-row overflow-x-auto">
        <div className="block">
          <SidebarTable />
        </div>

        <MainDataTable />
      </main>

    </div>
  );
}
