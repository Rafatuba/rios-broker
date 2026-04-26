import Atendimento from "./components/atendimento";
import Autoridade from "./components/autoridade";
import Diferenciais from "./components/diferenciais";
import FinalCTA from "./components/finalCTA";
import Footer from "./components/footer";
import Hero from "./components/hero";
import LocalizacaoSeguranca from "./components/local-seguranca";
import Navbar from "./components/navbar";
import Portfolio from "./components/portifolio";
import Testemunhos from "./components/testemunhos";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Autoridade />
      <Portfolio />
      <Diferenciais />
      <Atendimento />
      <Testemunhos />
      <LocalizacaoSeguranca />
      <FinalCTA />
      <Footer />
    </>
  );
}

export default App;
