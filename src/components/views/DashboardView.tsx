import React from 'react';
import { Wallet, TrendingUp, Award, Activity } from 'lucide-react';

interface DashboardViewProps {
    onNavigate: (tab: any) => void;
}

const DashboardView: React.FC<DashboardViewProps> = ({ onNavigate }) => {
    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">

            {/* Top Metrics Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
                    <div className="p-4 bg-brand-blue/10 rounded-xl text-brand-blue">
                        <Wallet size={28} />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500 font-medium">Virtual Portfolio</p>
                        <h3 className="text-2xl font-bold text-gray-800">RM 10,000.00</h3>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
                    <div className="p-4 bg-brand-green/10 rounded-xl text-brand-green">
                        <Award size={28} />
                    </div>
                    <div className="w-full">
                        <div className="flex justify-between items-center mb-1">
                            <p className="text-sm text-gray-500 font-medium">Literacy Level: Novice</p>
                            <span className="text-xs font-bold text-brand-green">Lvl 2</span>
                        </div>
                        <div className="w-full bg-gray-100 rounded-full h-2.5">
                            <div className="bg-brand-green h-2.5 rounded-full" style={{ width: '45%' }}></div>
                        </div>
                        <p className="text-xs text-gray-400 mt-1">450 / 1000 XP to next level</p>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
                    <div className="p-4 bg-purple-100 rounded-xl text-purple-600">
                        <Activity size={28} />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500 font-medium">Recent Backtests</p>
                        <h3 className="text-2xl font-bold text-gray-800">3 W / 1 L</h3>
                        <p className="text-xs text-emerald-600 font-medium mt-1">+12.4% Avg Return</p>
                    </div>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-bold text-gray-800">Your Active Strategies</h3>
                        <button
                            onClick={() => onNavigate('algoBuilder')}
                            className="text-sm text-brand-blue font-medium hover:underline"
                        >
                            Create New
                        </button>
                    </div>

                    <div className="space-y-4">
                        <div className="p-4 border border-gray-100 rounded-xl hover:shadow-md transition-shadow cursor-pointer group">
                            <div className="flex justify-between items-center">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-brand-blue font-bold">
                                        MA
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-800 group-hover:text-brand-blue transition-colors">MA Crossover - Maybank</h4>
                                        <p className="text-xs text-gray-500">Last run: 2 days ago</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <span className="inline-block px-2 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-md">
                                        +4.2%
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="p-4 border border-gray-100 rounded-xl hover:shadow-md transition-shadow cursor-pointer group">
                            <div className="flex justify-between items-center">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center text-orange-500 font-bold">
                                        RS
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-800 group-hover:text-brand-blue transition-colors">RSI Reversal - Tenaga</h4>
                                        <p className="text-xs text-gray-500">Last run: 5 days ago</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <span className="inline-block px-2 py-1 bg-red-100 text-red-700 text-xs font-bold rounded-md">
                                        -1.5%
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="p-8 border-2 border-dashed border-gray-200 rounded-xl text-center">
                            <TrendingUp className="mx-auto text-gray-400 mb-2" size={32} />
                            <h4 className="font-medium text-gray-700">Ready to test a new idea?</h4>
                            <p className="text-sm text-gray-500 mb-4">Build an algorithm without writing code.</p>
                            <button
                                onClick={() => onNavigate('algoBuilder')}
                                className="px-6 py-2 bg-brand-blue text-white rounded-lg font-medium hover:bg-brand-blue/90 transition-colors shadow-sm"
                            >
                                Go to Algo Builder
                            </button>
                        </div>
                    </div>
                </div>

                <div className="bg-gradient-to-br from-brand-blue to-indigo-900 p-8 rounded-2xl shadow-lg border border-transparent text-white relative overflow-hidden flex flex-col justify-between">
                    <div className="absolute top-0 right-0 p-8 opacity-10">
                        <TrendingUp size={120} />
                    </div>
                    <div>
                        <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-medium mb-4">
                            Daily Mission
                        </span>
                        <h3 className="text-2xl font-bold mb-2">Understand Moving Averages</h3>
                        <p className="text-blue-100 max-w-sm">
                            Learn how the 50-day and 200-day moving averages interact to signal trend reversals.
                        </p>
                    </div>

                    <div className="mt-8">
                        <button className="px-6 py-3 bg-brand-green text-white rounded-xl font-bold hover:bg-emerald-400 transition-colors shadow-[0_4px_14px_0_rgba(16,185,129,0.39)]">
                            Start Lesson (+50 XP)
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardView;
