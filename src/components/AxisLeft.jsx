const TICK_LENGTH = 4;

export const AxisLeft = ({
  yScale,
  pixelsPerTick = 50,
  boundsWidth,
  label,
}) => {
  const range = yScale.range();
  const height = Math.abs(range[1] - range[0]);
  const numberOfTicks = Math.max(1, Math.floor(height / pixelsPerTick));

  return (
    <>
      <line x1={0} x2={0} y1={range[0]} y2={range[1]} className="axis-line" />

      {yScale.ticks(numberOfTicks).map((value) => (
        <g key={value} transform={`translate(0, ${yScale(value)})`}>
          <line x1={0} x2={boundsWidth} className="grid-line" />

          <line x2={-TICK_LENGTH} className="tick-line" />

          <text
            x={-9}
            textAnchor="end"
            dominantBaseline="middle"
            className="tick-label"
          >
            {value}
          </text>
        </g>
      ))}

      <text
        transform={`translate(-34, ${height / 2}) rotate(-90)`}
        textAnchor="middle"
        className="axis-label"
      >
        {label}
      </text>
    </>
  );
};
