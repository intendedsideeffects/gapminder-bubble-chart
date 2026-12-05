import * as d3 from "d3";
import { AxisBottom } from "./AxisBottom";
import { AxisLeft } from "./AxisLeft";

const CONTINENTS = ["Africa", "Asia", "Europe", "Americas", "Oceania"];

const COLORS = ["#ff0080", "#252525", "#577e91", "#c29b70", "#96938f"];

const colorScale = d3.scaleOrdinal().domain(CONTINENTS).range(COLORS);

const POPULATIONS = [
  { value: 1000000000, label: "1B" },
  { value: 100000000, label: "100M" },
  { value: 10000000, label: "10M" },
];

function PopulationLegend({ sizeScale }) {
  const baseline = 70;
  const center = 38;

  return (
    <div className="size-legend">
      <span>Population</span>

      <svg viewBox="0 0 135 76">
        {POPULATIONS.map(({ value, label }) => {
          const radius = sizeScale(value);
          const top = baseline - radius * 2;

          return (
            <g key={value}>
              <circle
                cx={center}
                cy={baseline - radius}
                r={radius}
                fill="none"
                stroke="#77736f"
                strokeWidth={0.6}
              />

              <line
                x1={center}
                x2={85}
                y1={top}
                y2={top}
                stroke="#77736f"
                strokeWidth={0.5}
              />

              <text
                x={91}
                y={top}
                dominantBaseline="middle"
                className="tick-label"
              >
                {label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
function Annotation({ country, data, xScale, yScale, sizeScale, dx, dy }) {
  const point = data.find((d) => d.country === country);

  if (!point) return null;

  const x = xScale(point.gdpPercap);
  const y = yScale(point.lifeExp);
  const radius = sizeScale(point.pop);

  const distance = Math.hypot(dx, dy);

  const startX = x + (dx / distance) * (radius + 3);
  const startY = y + (dy / distance) * (radius + 3);

  return (
    <g className="annotation">
      <line
        x1={startX}
        y1={startY}
        x2={x + dx}
        y2={y + dy}
        stroke="#77736f"
        strokeWidth={0.7}
      />

      <text
        x={x + dx}
        y={y + dy + (dy > 0 ? 14 : -5)}
        textAnchor="middle"
        fontSize={11}
        fontWeight={500}
        fill="#151515"
      >
        {country}
      </text>
    </g>
  );
}

function Chart({ data, width, height, mobile = false }) {
  const MARGIN = mobile
    ? { top: 20, right: 18, bottom: 52, left: 44 }
    : { top: 24, right: 36, bottom: 64, left: 64 };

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
    .range([0, mobile ? 20 : 35]);

  const sortedData = [...data].sort((a, b) => b.pop - a.pop);

  return (
    <div className={mobile ? "chart-mobile" : "chart-desktop"}>
      <div className="chart-legends">
        <div className="legend">
          {CONTINENTS.map((continent) => (
            <div className="legend-item" key={continent}>
              <span
                className="legend-dot"
                style={{
                  backgroundColor: colorScale(continent),
                }}
              />
              {continent}
            </div>
          ))}
        </div>
      </div>

      <svg
        className="chart-svg"
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label="GDP per capita and life expectancy by country"
      >
        <g transform={`translate(${MARGIN.left}, ${MARGIN.top})`}>
          <g transform={`translate(0, ${boundsHeight})`}>
            <AxisBottom
              xScale={xScale}
              pixelsPerTick={mobile ? 85 : 100}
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
              strokeWidth={0.5}
            />
          ))}
          <Annotation
            country="Cuba"
            data={data}
            xScale={xScale}
            yScale={yScale}
            sizeScale={sizeScale}
            dx={0}
            dy={-25}
          />

          <Annotation
            country="United States"
            data={data}
            xScale={xScale}
            yScale={yScale}
            sizeScale={sizeScale}
            dx={0}
            dy={mobile ? 22 : 36}
          />
        </g>
      </svg>
      <div className="population-overlay">
        <PopulationLegend sizeScale={sizeScale} />
      </div>
    </div>
  );
}

export const BubblePlot = ({ data, width, height }) => {
  return (
    <div className="bubble-plot">
      <Chart data={data} width={width} height={height} />

      <Chart data={data} width={360} height={390} mobile />
    </div>
  );
};
