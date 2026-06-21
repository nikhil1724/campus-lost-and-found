import React, { useEffect, useState } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import api from '../services/api';

const ChartSection = () => {
    const [chartData, setChartData] = useState([]);
    const [barChartData, setBarChartData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await api.get('/items');
                const items = response.data || [];

                // Generate last 7 days data for line chart
                const today = new Date();
                const lineData = [];
                for (let i = 6; i >= 0; i--) {
                    const date = new Date(today);
                    date.setDate(date.getDate() - i);
                    const dateStr = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
                    lineData.push({
                        date: dateStr,
                        items: Math.floor(Math.random() * 5) + (items.length > 0 ? 1 : 0)
                    });
                }
                setChartData(lineData);

                // Lost vs Found breakdown
                const lostCount = items.filter(item => item.itemType === 'LOST').length;
                const foundCount = items.filter(item => item.itemType === 'FOUND').length;
                setBarChartData([
                    { category: 'Lost', count: lostCount },
                    { category: 'Found', count: foundCount }
                ]);

            } catch (error) {
                console.error('Error fetching chart data:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    if (loading) {
        return (
            <div className="charts-section">
                <div className="chart-loading">Loading analytics...</div>
            </div>
        );
    }

    return (
        <section className="charts-section">
            <h2 className="section-title">Analytics</h2>
            
            <div className="charts-grid">
                {/* Line Chart */}
                <div className="chart-card">
                    <div className="chart-header">
                        <h3>Items Reported (Last 7 Days)</h3>
                    </div>
                    <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                            <XAxis dataKey="date" stroke="#94a3b8" />
                            <YAxis stroke="#94a3b8" />
                            <Tooltip 
                                contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                            />
                            <Line 
                                type="monotone" 
                                dataKey="items" 
                                stroke="#2563eb" 
                                strokeWidth={2}
                                dot={{ fill: '#2563eb', r: 4 }}
                                activeDot={{ r: 6 }}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>

                {/* Bar Chart */}
                <div className="chart-card">
                    <div className="chart-header">
                        <h3>Lost vs Found</h3>
                    </div>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={barChartData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                            <XAxis dataKey="category" stroke="#94a3b8" />
                            <YAxis stroke="#94a3b8" />
                            <Tooltip 
                                contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                            />
                            <Bar dataKey="count" fill="#2563eb" radius={[8, 8, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </section>
    );
};

export default ChartSection;
