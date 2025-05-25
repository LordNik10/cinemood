import { ServerReady } from "./components/custom/ServerReady";
import FilmSelector from "./features/FilmSelector";

function App() {
  return (
    <div>
      <ServerReady>
        <FilmSelector />
      </ServerReady>
    </div>
  );
}

export default App;
