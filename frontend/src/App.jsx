import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import MappingPage from "./pages/MappingPage";
import ExecutivePage from "./pages/ExecutivePage";
import 'react-pdf/dist/Page/TextLayer.css';
import 'react-pdf/dist/Page/AnnotationLayer.css';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        {/* Navbar */}
        <nav className="bg-blue-600 text-white px-6 py-3 flex justify-between">
          <h1 className="text-xl font-bold">PDF Annotation Tool</h1>
          <div className="space-x-4">
            <Link to="/" className="hover:underline">
              Mapping Page
            </Link>
            <Link to="/executive" className="hover:underline">
              Executive Page
            </Link>
          </div>
        </nav>

        {/* Page Content */}
        <main className="p-6">
          <Routes>
            <Route path="/" element={<MappingPage />} />
            <Route path="/executive" element={<ExecutivePage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
