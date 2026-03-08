import React, { useMemo } from 'react';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceDot
} from 'recharts';
import { TrendingUp, AlertCircle, CheckCircle2 } from 'lucide-react';

const mockData = [
    { date: 'Jan 01', price: 8.50 },
    { date: 'Jan 08', price: 8.42 },
    { date: 'Jan 15', price: 8.65, action: 'buy' },
    { date: 'Jan 22', price: 8.90 },
    { date: 'Jan 29', price: 9.15 },
    { date: 'Feb 05', price: 9.30, action: 'sell' },
    { date: 'Feb 12', price: 9.05 },
    { date: 'Feb 19', price: 8.80, action: 'buy' },
    { date: 'Feb 26', price: 8.95 },
    { date: 'Mar 05', price: 9.40 },
    { date: 'Mar 12', price: 9.60, action: 'sell' },
    { date: 'Mar 19', price: 9.50 },
];

const BacktestArenaView: React.FC = () => {
    // Generate dots for buy/sell markers
    const actionDots = mockData.filter(d => d.action).map(d => ({
        ...d,
        fill: d.action === 'buy' ? '#10b981' : '#ef4444',
        label: d.action === 'buy' ? 'B' : 'S'
    }));

    const CustomTooltip = ({ active, payload, label }: any) => {
        if (active && payload && payload.length) {
            const data = payload[0].payload;
            return (
                <div className="bg-white p-3 border border-gray-100 shadow-lg rounded-xl">
                    <p className="text-sm text-gray-500 font-medium mb-1">{label}</p>
                    <p className="text-brand-blue font-bold">RM {data.price.toFixed(2)}</p>
                    {data.action && (
                        <div className={`mt-2 text-xs font-bold px-2 py-1 inline-block rounded ${data.action === 'buy' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                            }`}>
                            {data.action === 'buy' ? 'EXECUTED BUY' : 'EXECUTED SELL'}
                        </div>
                    )}
                </div>
            );
        }
        return null;
    };

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">

            {/* Metrics Header */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <p className="text-sm text-gray-500 font-medium mb-1">Total Return</p>
                    <h3 className="text-3xl font-bold text-emerald-500 flex items-center gap-2">
                        +12.4% <TrendingUp size={24} />
                    </h3>
                    <p className="text-xs text-gray-400 mt-2">Vs Market (KLCI): +4.1%</p>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <p className="text-sm text-gray-500 font-medium mb-1">Max Drawdown</p>
                    <h3 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
                        -3.2%
                    </h3>
                    <p className="text-xs text-brand-green mt-2 flex items-center gap-1 font-medium">
                        <CheckCircle2 size={12} /> Safe levels maintained
                    </p>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <p className="text-sm text-gray-500 font-medium mb-1">Total Trades</p>
                    <h3 className="text-3xl font-bold text-gray-800">
                        4
                    </h3>
                    <p className="text-xs text-gray-400 mt-2">2 Buys, 2 Sells</p>
                </div>
            </div>

            {/* Interactive Chart Area */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-6">
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h3 className="text-lg font-bold text-gray-800">Performance Chart: MAYBANK (1155)</h3>
                        <p className="text-sm text-gray-500">Jan 1, 2024 - Mar 19, 2024</p>
                    </div>
                    <div className="flex gap-4">
                        <div className="flex items-center gap-2 text-xs font-medium text-gray-600">
                            <span className="w-3 h-3 rounded-full bg-brand-green inline-block"></span> Buy Signal
                        </div>
                        <div className="flex items-center gap-2 text-xs font-medium text-gray-600">
                            <span className="w-3 h-3 rounded-full bg-red-500 inline-block"></span> Sell Signal
                        </div>
                    </div>
                </div>

                <div className="h-[400px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={mockData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                            <defs>
                                <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#1e3a8a" stopOpacity={0.1} />
                                    <stop offset="95%" stopColor="#1e3a8a" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} dy={10} />
                            <YAxis domain={['auto', 'auto']} axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} dx={-10} prefix="RM " />
                            <Tooltip content={<CustomTooltip />} />
                            <Area
                                type="monotone"
                                dataKey="price"
                                stroke="#1e3a8a"
                                strokeWidth={3}
                                fillOpacity={1}
                                fill="url(#colorPrice)"
                            />
                            {/* Plotting Buy/Sell Markers Customly since Recharts doesn't have native varied scatter on Area natively without combo chart easily */}
                            {actionDots.map((dot, index) => (
                                <ReferenceDot
                                    key={index}
                                    x={dot.date}
                                    y={dot.price}
                                    r={6}
                                    fill={dot.fill}
                                    stroke="#fff"
                                    strokeWidth={2}
                                />
                            ))}
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* AI Analysis Quick View */}
            <div className="bg-blue-50 border border-blue-100 p-6 rounded-2xl flex items-start gap-4">
                <div className="p-3 bg-brand-blue rounded-xl text-white mt-1 shadow-sm">
                    <AlertCircle size={20} />
                </div>
                <div>
                    <h4 className="font-bold text-brand-blue mb-1">AI Automated Review</h4>
                    <p className="text-sm text-gray-700 leading-relaxed max-w-3xl">
                        Excellent execution! Your algorithm correctly identified the dip in late January due to broader market noise, and capitalized on the subsequent rebound. To improve, consider adding a trailing stop-loss to secure profits more effectively during the March peak.
                    </p>
                </div>
            </div>

        </div>
    );
};

export default BacktestArenaView;
