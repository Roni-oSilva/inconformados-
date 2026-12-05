import { MotionConfig } from "framer-motion";
import Encontros from "./components/Encontros";
import FacaParte from "./components/FacaParte";
import Faixa from "./components/Faixa";
import Hero from "./components/Hero";
import Localizacao from "./components/Localizacao";
import Menu from "./components/Menu";
import Momentos from "./components/Momentos";
import QuemSomos from "./components/QuemSomos";
import Versiculo from "./components/Versiculo";
import Zoom from "./components/Zoom";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Menu />
      <main>
        <Hero />
        <Zoom />
        <Versiculo />
        <QuemSomos />
        <Faixa texto="Toda quinta-feira" />
        <Momentos />
        <Encontros />
        <Localizacao />
      </main>
      <FacaParte />
    </MotionConfig>
  );
}
