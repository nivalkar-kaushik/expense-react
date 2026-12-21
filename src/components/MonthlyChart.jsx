import { memo } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts'
import { primaryColor } from '../utils/chartColors.js'
import { formatRupees } from '../utils/format.js'
import ChartTooltip from './ChartTooltip.jsx'
import './charts.css'

// Expects data like: [{ month: '2026-12', label: 'Dec', total: 4250 }, ...]
// This component only DRAWS. Working out the numbers happens before (in chartData.js).
function MonthlyChart({ data }) {
  return (
    // `responsive` = fit the width of the parent. The chart needs a height to draw in.
    <BarChart data={data} responsive style={{ width: '100%', height: 220 }} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
      {/* Light horizontal lines only, so the bars stand out */}
      <CartesianGrid vertical={false} stroke="#eaeef2" />

      {/* dataKey = which property of each row to read */}
      <XAxis dataKey="label" tickLine={false} axisLine={{ stroke: '#d0d7de' }} tick={{ fill: '#656d76', fontSize: 12 }} />
      <YAxis tickFormatter={formatRupees} tickLine={false} axisLine={false} tick={{ fill: '#656d76', fontSize: 12 }} width={64} />

      {/* content: OUR component. Recharts fills in its props (see ChartTooltip.jsx) */}
      <Tooltip content={<ChartTooltip />} cursor={{ fill: '#f6f8fa' }} />

      {/* name = what the tooltip calls this series */}
      <Bar dataKey="total" name="Spent" fill={primaryColor} radius={[4, 4, 0, 0]} maxBarSize={40} />
    </BarChart>
  )
}

// memo: skip re-rendering when the props are the SAME as last time (compared with ===).
// Redrawing an SVG chart is real work, so this one is worth it.
export default memo(MonthlyChart)
