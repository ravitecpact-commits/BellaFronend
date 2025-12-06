import React, { useState, useEffect } from 'react'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend, XAxis, YAxis, BarChart, CartesianGrid, Bar } from 'recharts'
import { getDefaultDateRange } from '../lib/utils'
import { API_URL } from '../lib/axios'

const COLORS = [
  '#FFBB28', // Yellow
  '#FF8042', // Orange
  '#0088FE', // Blue
  '#00C49F', // Teal
  '#FF8042', // Orange
  '#FF4C00', // Red
  '#FF6F61', // Coral
  '#6A5ACD', // Slate Blue
  '#32CD32', // Lime Green
  '#FFD700', // Gold
];


const BehavioralMetrics = () => {
  const [metrics, setMetrics] = useState(null)
  const [dateRange, setDateRange] = useState({start: "", end: ""})

  useEffect(() => {
    fetchMetrics()
  }, [dateRange])

  const fetchMetrics = async () => {
    try {
      const response = await fetch(`${API_URL}behavioural-metrics?start=${dateRange.start}&end=${dateRange.end}`)
      const data = await response.json()
      setMetrics(data)
    } catch (error) {
      console.error('Error fetching behavioral metrics:', error)
    }
  }

  if (!metrics) return <div>Loading...</div>

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042']

  return (
    <div className="p-6">
      <h2 className="mb-4 text-2xl font-bold">Behavioral Metrics</h2>
      <div className="mb-4">
        <input
          type="date"
          value={dateRange.start}
          onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
          className="p-2 mr-2 border rounded"
        />
        <input
          type="date"
          value={dateRange.end}
          onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
          className="p-2 border rounded"
        />
      </div>
      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="p-4 bg-white rounded shadow" title='% of users that only sent one message'>
          <h3 className="mb-2 text-lg font-semibold">Idle Messages Rate</h3>
          <p className="text-3xl font-bold">{metrics.idleMessagesRate}%</p>
        </div>
        <div className="p-4 bg-white rounded shadow" title='% of users who left the chat after three(default) messages.'>
          <h3 className="mb-2 text-lg font-semibold">User Drop-Off</h3>
          <p className="text-3xl font-bold">{metrics.userDropOff}%</p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="p-4 bg-white rounded shadow">
          <h3 className="mb-4 text-lg font-semibold">Session Start Times</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={metrics.sessionStartTimes}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={100}
                fill="#8884d8"
                dataKey="count" // Use the 'count' field from the data
                nameKey={"timeOfDay"}
              >
                {metrics.sessionStartTimes.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="p-4 bg-white rounded shadow">
          <h3 className="mb-4 text-lg font-semibold">Device Type Breakdown</h3>
          {/* <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={metrics.deviceTypeBreakdown}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {metrics.deviceTypeBreakdown.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer> */}
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={metrics.deviceTypeBreakdown}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="deviceType" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="count" fill="#8884d8" name={"Message Count"} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}

export default BehavioralMetrics
