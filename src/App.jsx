import Header from "./Components/header";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/home";
import About from "./pages/about"
import Contact from "./pages/contact";
import EventsList from "./pages/EventsList";
import ProjectsList from "./pages/ProjectsList";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/events-list" element={<EventsList />} />  
        <Route path="/projects-list" element={<ProjectsList />} />  
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      
    </>
  );
}

export default App;




