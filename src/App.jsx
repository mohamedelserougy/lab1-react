import "./App.css";
import About from "./components/Aboutme/About";
import Footer from "./components/Footer/Footer";
import Header from "./components/Header/Header";
import Portfolio from "./components/Portfolio/Portfolio";
import Skills from "./components/Skills/Skills";

function App() {
  return (
    <>
      <Header />
      <About />
      <Skills />
      <Portfolio />
      <Footer />
    </>
  );
}

export default App;
