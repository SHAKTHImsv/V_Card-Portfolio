import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import About from './pages/About';
import Skills from './pages/Skills'
import Project from './pages/Project';
import Layout from './layout/Layout';
import Achievements from './pages/Achievements';
import Contact from './pages/Contact';


function App() {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<Layout/>}>
          <Route index element={<About />} />
          <Route path='/' element={<About />} />
          <Route path='/skills' element={<Skills />} />   
          <Route path='/projects' element={<Project/>} />  
          <Route path='/achievements' element={<Achievements/>} /> 
          <Route path='/contact' element={<Contact/>} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
