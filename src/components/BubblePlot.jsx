import * as d3 from "d3";
import { AxisBottom } from "./AxisBottom";
import { AxisLeft } from "./AxisLeft";

const MARGIN = {
  top: 30,
  right: 40,
  bottom: 80,
  left: 80,
};

const CONTINENTS = ["Africa", "Asia", "Europe", "Americas", "Oceania"];

const COLORS = ["#ff0080", "#252525", "#577e91", "#c29b70", "#96938f"];

export const BubblePlot = ({ data, width, height }) => {
  const boundsWidth = width - MARGIN.left - MARGIN.right;
  const boundsHeight = height - MARGIN.top - MARGIN.bottom;

  const xScale = d3
    .scaleLinear()
    .domain([0, d3.max(data, (d) => d.gdpPercap)])
    .range([0, boundsWidth])
    .nice();

  const yScale = d3
    .scaleLinear()
    .domain(d3.extent(data, (d) => d.lifeExp))
    .range([boundsHeight, 0])
    .nice();

  const sizeScale = d3
    .scaleSqrt()
    .domain([0, d3.max(data, (d) => d.pop)])
    .range([0, 35]);

  const colorScale = d3.scaleOrdinal().domain(CONTINENTS).range(COLORS);

  const sortedData = [...data].sort((a, b) => b.pop - a.pop);

  return (
    <div className="bubble-plot">
      <div className="legend">
        {CONTINENTS.map((continent) => (
          <div className="legend-item" key={continent}>
            <span
              className="legend-dot"
              style={{ backgroundColor: colorScale(continent) }}
            />
            {continent}
          </div>
        ))}
      </div>

      <svg viewBox={`0 0 ${width} ${height}`}>
        <g transform={`translate(${MARGIN.left}, ${MARGIN.top})`}>
          <g transform={`translate(0, ${boundsHeight})`}>
            <AxisBottom
              xScale={xScale}
              pixelsPerTick={100}
              boundsHeight={boundsHeight}
              label="GDP per capita ($)"
            />
          </g>

          <AxisLeft
            yScale={yScale}
            pixelsPerTick={50}
            boundsWidth={boundsWidth}
            label="Life expectancy (years)"
          />

          {sortedData.map((d) => (
            <circle
              key={d.country}
              cx={xScale(d.gdpPercap)}
              cy={yScale(d.lifeExp)}
              r={sizeScale(d.pop)}
              fill={colorScale(d.continent)}
              fillOpacity={0.65}
              stroke={colorScale(d.continent)}
              strokeWidth={0.7}
            />
          ))}
        </g>
      </svg>

      <div className="size-legend">
        <svg width={230} height={95} viewBox="0 0 230 95">
          {[10000000, 100000000, 1000000000].map((pop, i) => (
            <g key={pop}>
              <circle
                cx={[25, 85, 175][i]}
                cy={70 - sizeScale(pop)}
                r={sizeScale(pop)}
                fill="none"
                stroke="#777"
              />
              <text
                x={[25, 85, 175][i]}
                y={87}
                textAnchor="middle"
                className="tick-label"
              >
                {d3.format(".0s")(pop)}
              </text>
            </g>
          ))}
        </svg>
        <span>Population</span>
      </div>
    </div>
  );
};
