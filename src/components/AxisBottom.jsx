const TICK_LENGTH = 6;

export const AxisBottom = ({
  xScale,
  pixelsPerTick = 100,
  boundsHeight,
  label,
}) => {
  const range = xScale.range();
  const width = range[1] - range[0];
  const numberOfTicks = Math.floor(width / pixelsPerTick);

  return (
    <>
      <line x1={range[0]} x2={range[1]} y1={0} y2={0} stroke="currentColor" />

      {xScale.ticks(numberOfTicks).map((value) => (
        <g key={value} transform={`translate(${xScale(value)}, 0)`}>
          <line y1={0} y2={-boundsHeight} className="grid-line" />

          <line y2={TICK_LENGTH} stroke="currentColor" />

          <text y={22} textAnchor="middle" className="tick-label">
            {value.toLocaleString("en-US")}
          </text>
        </g>
      ))}

      <text x={width / 2} y={55} textAnchor="middle" className="axis-label">
        {label}
      </text>
    </>
  );
};
