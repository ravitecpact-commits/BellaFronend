import React, { useState, useEffect } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Bar, BarChart } from 'recharts'
import { getDefaultDateRange } from '../lib/utils'
import { API_URL } from '../lib/axios'

const EngagementMetrics = () => {
  const [metrics, setMetrics] = useState(null)
  const [dateRange, setDateRange] = useState({ start: "", end: "" })
  const [messageThreshold, setMessageThreshold] = useState(5)

  useEffect(() => {
    fetchMetrics()
  }, [dateRange, messageThreshold])

  const fetchMetrics = async () => {
    try {
      const response = await fetch(
        `${API_URL}/engagement-metrics?start=${dateRange.start}&end=${dateRange.end}&messageThreshold=${messageThreshold}`,
      )
      const data = await response.json()
      setMetrics(data)
    } catch (error) {
      console.error('Error fetching engagement metrics:', error)
    }
  }

  if (!metrics) return <div>Loading...</div>

  return (
    <div className="p-6">
      <h2 className="mb-4 text-2xl font-bold">Engagement Metrics</h2>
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
          className="p-2 mr-2 border rounded"
        />
        <input
          type="number"
          value={messageThreshold}
          onChange={(e) => setMessageThreshold(e.target.value)}
          className="p-2 border rounded"
          placeholder="Message threshold"
        />
      </div>
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="p-4 bg-white rounded shadow">
          <h3 className="mb-2 text-lg font-semibold">Messages Per Session</h3>
          <p className="text-3xl font-bold">{metrics.messagesPerSession}</p>
        </div>
        <div className="p-4 bg-white rounded shadow">
          <h3 className="mb-2 text-lg font-semibold">Average Chat Duration</h3>
          <p className="text-3xl font-bold">{metrics.averageChatDuration} minutes</p>
        </div>

        <div className="p-4 bg-white rounded shadow">
          <h3 className="mb-2 text-lg font-semibold" title="Average duration of of overall conversation for a user.">
            Average Duration For Users
          </h3>
          <p className="text-3xl font-bold">{metrics.averageChatDurationForUsers} minutes</p>
        </div>

        <div className="p-4 bg-white rounded shadow">
          <h3 className="mb-2 text-lg font-semibold">Average Chats Per Day</h3>
          <p className="text-3xl font-bold">{metrics.averageChatsPerDay}</p>
        </div>
        <div className="p-4 bg-white rounded shadow">
          <h3 className="mb-2 text-lg font-semibold">Longest Session</h3>
          <p className="text-3xl font-bold">{metrics.longestSession}</p>
        </div>
        <div className="p-4 bg-white rounded shadow" title="Percentage of users with more than one session.">
          <h3 className="mb-2 text-lg font-semibold">User Return Rate</h3>
          <p className="text-3xl font-bold">{metrics.userReturnRate}%</p>
        </div>
      </div>
      <div className="p-4 bg-white rounded shadow">
        <h3 className="mb-4 text-lg font-semibold">User Activity</h3>
        <ResponsiveContainer width="100%" height={300}>
            <BarChart data={metrics.userActivity}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="action" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="count" fill="#8884d8" name={"Total Count"} />
            </BarChart>
          </ResponsiveContainer>
      </div>
    </div>
  )
}

export default EngagementMetrics
