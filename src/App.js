import logo from './logo.svg';
import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from "./pages/Home.js"
import Blog from "./pages/Blog.js"
import CreateBlog from "./pages/CreateBlog.js"
import EditBlog from './pages/EditBlog.js';
import Login from "./pages/Login";
import Register from "./pages/Register";
import PrivateRoute from './components/PrivateRoute.js';
import Navbar from './components/Navbar.js';

function App() {
  return (
    <Router>
      <div className="container mx-auto p-6">
        <Navbar /> {/* always visible Navbar */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/blog/:id" element={<Blog />} />
          <Route path="/create" element={<PrivateRoute> <CreateBlog /> </PrivateRoute>} />
          <Route path="/edit/:id" element={<PrivateRoute> <EditBlog /> </PrivateRoute>} />
 <Route path="/login" element={<Login />} />
  <Route path="/register" element={<Register />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
