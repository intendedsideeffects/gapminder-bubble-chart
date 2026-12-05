import { BubblePlot } from "./components/BubblePlot";
import { data } from "./data/data";
import "./App.css";

export default function App() {
  return (
    <main>
      <header>
        <div className="eyebrow">Health & Economics</div>

        <h1>The limits of wealth</h1>

        <div className="subtitle">
          <span>
            Life expectancy in Cuba and the US is around 78 years. Yet GDP per
            capita in the US is almost five times higher.
          </span>
          <span>{data.length} countries / 2007</span>
        </div>
      </header>

      <BubblePlot data={data} width={1100} height={540} />

      <footer>Source: Gapminder</footer>
    </main>
  );
}
