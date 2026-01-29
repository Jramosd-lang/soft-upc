import './App.css'
import Home from './pages/home/index.jsx'
import Header from './components/header/index.jsx'
import Sidebar from './components/sidebar/index.jsx'
import { BrowserRouter, Routes, Route } from 'react-router';
import Schedule from './pages/schedule/index.jsx';

function App() {

  return (
    <BrowserRouter>
      <Sidebar />
      <Header/>
      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/courses" element={<div>Courses Page</div>} />
        <Route path="/calendar" element={<Schedule />} />
        <Route path="/messages" element={<div>Messages Page</div>} />
        <Route path="/statistics" element={<div>Statistics Page</div>} />
        <Route path="/library" element={<div>Library Page</div>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App;
