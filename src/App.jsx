import Saudacao from "./components/Saudacao";
import Perfil from "./components/Perfil";
import Contador from "./components/Contador";
import Interruptor from "./components/Interrupitor";

function App() {
  return (
    <div>
      <Saudacao />

      <Perfil nome="Anastacio" />
      <Perfil nome="Caio" />

      <Contador />

      <Interruptor />
    </div>
  );
}
export default App;


