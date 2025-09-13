import logo from "./logo.svg";
import "./App.css";
import Header from "./components/header/Header";
import HeroSection from "./components/hero-section/HeroSection";

function App() {
  return (
    <div className="App">
     <Header />
     <HeroSection page_title="Our Products" />
    </div>
  );
}

export default App;
