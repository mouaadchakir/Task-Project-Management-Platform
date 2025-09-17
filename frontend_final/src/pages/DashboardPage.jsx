import React, { useState, useEffect } from 'react';
import { getDashboardStats } from '../services/api';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const DashboardPage = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await getDashboardStats();
      setStats(response.data);
    } catch (error) {
      console.error('Failed to fetch dashboard stats:', error);
    }
  };

  const chartData = stats ? [
    { name: 'To Do', count: stats.tasks_by_status.todo },
    { name: 'In Progress', count: stats.tasks_by_status['in-progress'] },
    { name: 'Done', count: stats.tasks_by_status.done },
  ] : [];

  return (
    <div className="container mx-auto">
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      {stats ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-4 rounded shadow">
            <h2 className="text-xl font-bold">Total Projects</h2>
            <p className="text-3xl">{stats.projects_count}</p>
          </div>
          <div className="bg-white p-4 rounded shadow">
            <h2 className="text-xl font-bold">Total Tasks</h2>
            <p className="text-3xl">{stats.tasks_count}</p>
          </div>
          <div className="md:col-span-2 bg-white p-4 rounded shadow">
            <h2 className="text-xl font-bold mb-4">Tasks by Status</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="count" fill="#8884d8" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      ) : (
        <p>Loading stats...</p>
      )}
    </div>
  );
};

export default DashboardPage;
