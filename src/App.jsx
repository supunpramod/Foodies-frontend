
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./components/Home.jsx";

import About from "./components/About.jsx";
import Menu from "./components/Menu.jsx";
import Chefs from "./components/Chefs.jsx";
import Blog from "./components/Blog.jsx";
import Element from "./components/Element.jsx";
import Contact from "./components/Contact.jsx";



function App() {
  return (
   
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/chefs" element={<Chefs />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/element" element={<Element />} />
        <Route path="/contact" element={<Contact />} />
        
        
      </Routes>
      

  );
}

export default App;
