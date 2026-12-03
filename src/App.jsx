import { BubblePlot } from "./components/BubblePlot";
import { data } from "./data/data";
import "./App.css";

export default function App() {
  return (
    <main>
      <header>
        <div className="eyebrow">D3 loves React</div>

        <h1>The geography of a long life</h1>

        <div className="subtitle">
          <span>GDP per capita and life expectancy</span>
          <span>{data.length} countries / Gapminder</span>
        </div>
      </header>

      <BubblePlot data={data} width={904} height={500} />

      <footer>Source: Gapminder</footer>
    </main>
  );
}
