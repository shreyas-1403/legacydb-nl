import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const COLORS = ['#10b981', '#3b82f6', '#8b5cf6', '#f59e0b', '#ef4444', '#ec4899', '#06b6d4']

export default function DataVisualization({ rows, columns }) {
  if (!rows || rows.length === 0 || columns.length < 2) return null

  // Analyze columns to determine types
  let stringCols = []
  let numCols = []
  
  if (rows.length > 0) {
    const sample = rows[0]
    columns.forEach(col => {
      if (typeof sample[col] === 'number') numCols.push(col)
      else if (typeof sample[col] === 'string') stringCols.push(col)
    })
  }

  // If we can't find a logical way to plot it, don't show the chart
  if (numCols.length === 0 || stringCols.length === 0) return null

  // Deduction logic
  let xAxisCol = stringCols[0]
  let yAxisCol = numCols[0]
  let chartType = 'Bar'

  // If the x-axis looks like temporal data (dates/years), let's prefer Line
  const firstXVal = String(rows[0][xAxisCol]).toLowerCase()
  const isTemporal = firstXVal.match(/^[0-9]{4}(\-[0-9]{2})?/) || xAxisCol.includes('date') || xAxisCol.includes('year') || xAxisCol.includes('time') || xAxisCol.includes('month')
  
  // If distinct X values are low (<= 5) and single metric, maybe Pie
  const distinctX = [...new Set(rows.map(r => r[xAxisCol]))].length
  
  if (isTemporal && rows.length > 2) {
    chartType = 'Line'
  } else if (distinctX <= 5 && numCols.length === 1 && rows.length === distinctX) {
    // Only use pie if rows length match distinct elements, so no aggregation needed
    chartType = 'Pie'
  }

  // Common wrapper styling
  const customTooltipStyle = {
    backgroundColor: 'rgba(20, 20, 30, 0.95)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius)',
    color: '#fff',
    fontFamily: 'Inter',
    fontSize: '13px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.5)'
  }

  const renderChart = () => {
    switch (chartType) {
      case 'Pie':
        return (
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={rows}
                dataKey={yAxisCol}
                nameKey={xAxisCol}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                stroke="none"
              >
                {rows.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={customTooltipStyle} itemStyle={{ color: 'var(--text-secondary)' }} />
              <Legend wrapperStyle={{ fontFamily: 'Inter', fontSize: 12, color: 'var(--text-secondary)' }} />
            </PieChart>
          </ResponsiveContainer>
        )
      case 'Line':
        return (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={rows} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis dataKey={xAxisCol} stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={{ stroke: 'rgba(255,255,255,0.1)' }} />
              <YAxis stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={{ stroke: 'rgba(255,255,255,0.1)' }} />
              <Tooltip contentStyle={customTooltipStyle} itemStyle={{ color: 'var(--text-primary)' }} />
              <Legend wrapperStyle={{ fontFamily: 'Inter', fontSize: 12, color: 'var(--text-secondary)' }} />
              {numCols.map((col, i) => (
                <Line 
                  key={col} 
                  type="monotone" 
                  dataKey={col} 
                  stroke={COLORS[i % COLORS.length]} 
                  strokeWidth={3} 
                  dot={{ r: 4, fill: COLORS[i % COLORS.length], stroke: '#1a1a24', strokeWidth: 2 }}
                  activeDot={{ r: 6, stroke: '#fff', strokeWidth: 1 }}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        )
      case 'Bar':
      default:
        return (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={rows} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis dataKey={xAxisCol} stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={{ stroke: 'rgba(255,255,255,0.1)' }} />
              <YAxis stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={{ stroke: 'rgba(255,255,255,0.1)' }} />
              <Tooltip contentStyle={customTooltipStyle} cursor={{ fill: 'rgba(255,255,255,0.05)' }} itemStyle={{ color: 'var(--text-primary)' }} />
              <Legend wrapperStyle={{ fontFamily: 'Inter', fontSize: 12, color: 'var(--text-secondary)' }} />
              {numCols.map((col, i) => (
                <Bar key={col} dataKey={col} fill={COLORS[i % COLORS.length]} radius={[4, 4, 0, 0]} barSize={40} />
              ))}
            </BarChart>
          </ResponsiveContainer>
        )
    }
  }

  return (
    <div className="glass-panel" style={{
      borderRadius: 'var(--radius)', 
      overflow: 'hidden', 
      boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
      marginTop: '16px'
    }}>
      <div style={{
        padding: '16px 20px', background: 'rgba(0, 0, 0, 0.2)',
        borderBottom: '1px solid var(--border)',
        display: 'flex', alignItems: 'center', gap: 8
      }}>
        <span style={{ color: 'var(--accent)', fontSize: '14px' }}>⬡</span>
        <span style={{ fontFamily: 'Inter', fontWeight: 600, fontSize: 13, color: 'var(--text-primary)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
          {chartType} Visualization
        </span>
      </div>
      <div style={{ padding: '24px 20px 10px 10px' }}>
        {renderChart()}
      </div>
    </div>
  )
}
