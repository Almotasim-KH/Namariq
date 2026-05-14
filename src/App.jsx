import Sidebar from './components/layout/Sidebar.jsx';
import Topbar from './components/layout/Topbar.jsx';
import AppRoutes from './routes/AppRoutes.jsx';

export default function App() {
  return (
    <>
      <Sidebar />
      <main>
        <Topbar />
        <div className="content">
          <AppRoutes />
        </div>
      </main>
    </>
  );
}
