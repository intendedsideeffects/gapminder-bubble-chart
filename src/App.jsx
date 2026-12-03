import { BubblePlot } from "./components/BubblePlot";
import { data } from "./data/data";
import "./App.css";

export default function App() {
  return (
    <main>
      <header>
        <div className="eyebrow">GLOBAL DEVELOPMENT / GAPMINDER</div>

        <h1>
          The geography of a long life<span>.</span>
        </h1>

        <p className="subtitle">
          Income, population and life expectancy across the world.
        </p>
      </header>

      <BubblePlot data={data} width={1000} height={540} />

      <footer>
        <span>Source: Gapminder</span>
        <span>Built with D3 and React</span>
      </footer>
    </main>
  );
}
