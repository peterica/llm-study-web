/** 실행별 최솟값~최댓값. 한 번만 잰 값은 숫자 하나로 쓴다. */
export type Measure = number | readonly [min: number, max: number];

export interface MeasureSeries {
  label: string;
  /** 막대 색. globals.css의 --chart-measure-* 변수 */
  color: string;
}

export interface MeasurePanel {
  title: string;
  unit: string;
  /** 막대 100%에 해당하는 값 */
  max: number;
  digits?: number;
  rows: {
    label: string;
    /** series와 같은 순서. null은 측정하지 않은 값 */
    values: readonly (Measure | null)[];
  }[];
}

interface MeasureComparisonChartProps {
  title: string;
  series: readonly MeasureSeries[];
  panels: readonly MeasurePanel[];
  /** 측정 조건과 한계. 수치와 떨어지지 않도록 필수로 받는다 */
  note: React.ReactNode;
}

const bounds = (value: Measure): readonly [number, number] =>
  typeof value === "number" ? [value, value] : value;

function format(value: Measure | null, { unit, digits = 0 }: MeasurePanel) {
  if (value === null) return "측정 없음";
  const [min, max] = bounds(value);
  const text =
    min === max
      ? min.toFixed(digits)
      : `${min.toFixed(digits)}~${max.toFixed(digits)}`;
  return `${text}${unit}`;
}

function Bar({ value, max, color }: { value: Measure; max: number; color: string }) {
  const [low, high] = bounds(value).map((v) => (v / max) * 100);
  return (
    <div className="relative h-3 border-l border-divider-dark">
      {/* 옅은 부분이 최솟값~최댓값 구간이다 */}
      <div
        className="absolute inset-y-0 left-0 rounded-r opacity-40"
        style={{ width: `${high}%`, backgroundColor: color }}
      />
      <div
        className={`absolute inset-y-0 left-0 ${low === high ? "rounded-r" : ""}`}
        style={{ width: `${low}%`, backgroundColor: color }}
      />
    </div>
  );
}

export default function MeasureComparisonChart({
  title,
  series,
  panels,
  note,
}: MeasureComparisonChartProps) {
  const hasRange = panels.some((panel) =>
    panel.rows.some((row) => row.values.some((v) => v !== null && typeof v !== "number"))
  );

  return (
    <figure className="my-8 rounded-lg border border-divider bg-surface-white p-4 text-sm leading-normal text-content sm:p-6">
      <figcaption className="text-base font-semibold">{title}</figcaption>

      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-content-muted">
        {series.map((s) => (
          <span key={s.label} className="inline-flex items-center gap-1.5">
            <span
              aria-hidden
              className="size-2.5 rounded-sm"
              style={{ backgroundColor: s.color }}
            />
            {s.label}
          </span>
        ))}
        {hasRange && <span>옅은 부분: 실행별 최솟값~최댓값</span>}
      </div>

      {/* 같은 값을 아래 표로 제공하므로 막대는 스크린 리더에서 숨긴다 */}
      <div aria-hidden className="mt-5 space-y-6">
        {panels.map((panel) => (
          <div key={panel.title}>
            <div className="mb-3 border-b border-divider pb-1 text-xs font-medium text-content-muted">
              {panel.title}
            </div>
            <div className="space-y-4">
              {panel.rows.map((row) => (
                <div
                  key={row.label}
                  className="grid gap-x-4 gap-y-1 sm:grid-cols-[11rem_1fr] sm:items-center"
                >
                  <div className="break-keep font-medium">{row.label}</div>
                  <div className="space-y-1">
                    {row.values.map((value, i) => (
                      <div
                        key={series[i].label}
                        title={`${series[i].label}: ${format(value, panel)}`}
                        className="grid grid-cols-[1fr_6.5rem] items-center gap-2"
                      >
                        {value === null ? (
                          <div className="h-3 border-l border-divider-dark" />
                        ) : (
                          <Bar value={value} max={panel.max} color={series[i].color} />
                        )}
                        <span className="text-xs tabular-nums">{format(value, panel)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 text-xs leading-relaxed text-content-muted">{note}</div>

      <details className="mt-3 text-xs">
        <summary className="cursor-pointer text-content-muted">표로 보기</summary>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th scope="col">지표</th>
                {series.map((s) => (
                  <th key={s.label} scope="col">
                    {s.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {panels.flatMap((panel) =>
                panel.rows.map((row) => (
                  <tr key={`${panel.title}-${row.label}`}>
                    <th scope="row">
                      {panel.title} · {row.label}
                    </th>
                    {row.values.map((value, i) => (
                      <td key={series[i].label}>{format(value, panel)}</td>
                    ))}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </details>
    </figure>
  );
}
