import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Footer from './components/Footer/Footer';
import Header from './components/Header/Header';
import Home from './components/Home/Home';
import Mission from './components/Mission/Mission';
import Vision from './components/Vision/Vision';
import AboutUs from './components/About us/Aboutus';
import Contact from './components/Contact/Contact';
import Products from './components/Products/Products';
import BackButton from './components/Backbutton/Backbutton';

function App() {
  return (
    <div className="App">

      <BrowserRouter>
        <Header /> {/* Common Header */}
        {/* <BackButton />    */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/mission" element={<Mission />} />
          <Route path="/vision" element={<Vision />} />
          <Route path="/aboutus" element={<AboutUs />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/products" element={<Products />} />

        </Routes>


        <Footer /> {/* Common Footer */}
      </BrowserRouter>
    </div>
  );
}

export default App;
