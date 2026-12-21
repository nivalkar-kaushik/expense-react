import { memo } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts'
import { categoryColors } from '../utils/chartColors.js'
import { formatRupees } from '../utils/format.js'
import ChartTooltip from './ChartTooltip.jsx'
import './charts.css'

// Expects data like: [{ month: '2026-12', label: 'Dec', Food: 1400, Bills: 1800, ... }, ...]
function CategoryMonthChart({ data, categories }) {
  // Only draw categories that have spending in at least one month.
  // Colours are looked up by NAME, so hiding one never repaints the others.
  const shown = categories.filter((category) => data.some((row) => row[category] > 0))
  const rowTotal = (row) => shown.reduce((total, category) => total + row[category], 0)
  // Recharts sorts legend and tooltip items A→Z by default. We want OUR order (the stack order).
  const inOurOrder = (item) => categories.indexOf(item.dataKey)

  return (
    <>
      <BarChart data={data} responsive style={{ width: '100%', height: 260 }} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
        <CartesianGrid vertical={false} stroke="#eaeef2" />
        <XAxis dataKey="label" tickLine={false} axisLine={{ stroke: '#d0d7de' }} tick={{ fill: '#656d76', fontSize: 12 }} />
        <YAxis tickFormatter={formatRupees} tickLine={false} axisLine={false} tick={{ fill: '#656d76', fontSize: 12 }} width={64} />
        <Tooltip content={<ChartTooltip />} itemSorter={inOurOrder} cursor={{ fill: '#f6f8fa' }} />
        {/* Legend text stays dark; the coloured square next to it carries the colour */}
        <Legend iconType="square" itemSorter={inOurOrder} formatter={(name) => <span className="chart-legend__text">{name}</span>} />

        {/* One <Bar> per category. The same stackId puts them on top of each other. */}
        {shown.map((category) => (
          <Bar
            key={category}
            dataKey={category}
            stackId="month"
            fill={categoryColors[category]}
            stroke="#fff"
            strokeWidth={1}
            maxBarSize={40}
          />
        ))}
      </BarChart>

      {/* The same numbers as a table: for exact values, and for anyone who can't tell the colours apart */}
      <details className="chart-table">
        <summary>Show as table</summary>
        <table>
          <thead>
            <tr>
              <th>Month</th>
              {shown.map((category) => (
                <th key={category}>{category}</th>
              ))}
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row) => (
              <tr key={row.month}>
                <td>{row.label}</td>
                {shown.map((category) => (
                  <td key={category}>{formatRupees(row[category])}</td>
                ))}
                <td>{formatRupees(rowTotal(row))}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </>
  )
}

// memo: skip re-rendering when the props are the SAME as last time (compared with ===).
// Redrawing an SVG chart is real work, so this one is worth it.
export default memo(CategoryMonthChart)
