import React, { useState } from 'react';
import { Play } from 'lucide-react';

interface AlgoBuilderViewProps {
    onRunBacktest: () => void;
}

const AlgoBuilderView: React.FC<AlgoBuilderViewProps> = ({ onRunBacktest }) => {
    const [asset, setAsset] = useState('MAYBANK (1155)');
    const [indicator, setIndicator] = useState('MA Crossover');
    const [risk, setRisk] = useState(5);

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-4xl">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="bg-slate-50 border-b border-gray-100 p-6">
                    <h3 className="text-lg font-bold text-gray-800">Algorithm Sandbox</h3>
                    <p className="text-sm text-gray-500 mt-1">
                        Build your trading rules by selecting parameters below. No coding required.
                    </p>
                </div>

                <div className="p-8 space-y-8">
                    {/* Step 1: Asset Selection */}
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-3">1. Select Asset (Bursa Malaysia)</label>
                        <select
                            value={asset}
                            onChange={(e) => setAsset(e.target.value)}
                            className="w-full md:w-1/2 p-3 border border-gray-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent transition-all"
                        >
                            <option>MAYBANK (1155)</option>
                            <option>TENAGA (5347)</option>
                            <option>PBBANK (1295)</option>
                            <option>CIMB (1023)</option>
                        </select>
                    </div>

                    {/* Step 2: Strategy / Indicator */}
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-3">2. Choose Core Strategy</label>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {[
                                { id: 'MA Crossover', title: 'Moving Average Crossover', desc: 'Buy when short MA crosses above long MA.' },
                                { id: 'RSI Reversal', title: 'RSI Overbought/Oversold', desc: 'Buy when RSI < 30, Sell when RSI > 70.' },
                                { id: 'MACD Trend', title: 'MACD Momentum', desc: 'Buy on positive momentum shifts.' },
                                { id: 'Bollinger', title: 'Bollinger Bands Bounce', desc: 'Mean reversion strategy.' },
                            ].map((strat) => (
                                <div
                                    key={strat.id}
                                    onClick={() => setIndicator(strat.id)}
                                    className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${indicator === strat.id
                                            ? 'border-brand-blue bg-blue-50'
                                            : 'border-gray-100 hover:border-gray-200'
                                        }`}
                                >
                                    <h4 className={`font-bold ${indicator === strat.id ? 'text-brand-blue' : 'text-gray-700'}`}>
                                        {strat.title}
                                    </h4>
                                    <p className="text-xs text-gray-500 mt-1">{strat.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Step 3: Risk Management Slider */}
                    <div>
                        <div className="flex justify-between items-end mb-3">
                            <label className="block text-sm font-bold text-gray-700">3. Set Risk Preference</label>
                            <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded-md">
                                {risk < 4 ? 'Conservative' : risk > 7 ? 'Aggressive' : 'Moderate'} (Level {risk})
                            </span>
                        </div>

                        <input
                            type="range"
                            min="1"
                            max="10"
                            value={risk}
                            onChange={(e) => setRisk(parseInt(e.target.value))}
                            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-brand-blue"
                        />
                        <div className="flex justify-between text-xs text-gray-400 mt-2">
                            <span>Low Risk / Lower Reward</span>
                            <span>High Risk / Higher Reward</span>
                        </div>
                    </div>

                </div>

                {/* Action Bar */}
                <div className="bg-gray-50 border-t border-gray-100 p-6 flex items-center justify-between">
                    <div className="text-sm text-gray-500 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-green-500 inline-block"></span>
                        Ready to test on historical data
                    </div>
                    <button
                        onClick={onRunBacktest}
                        className="flex items-center gap-2 px-8 py-3 bg-brand-green text-white font-bold rounded-xl hover:bg-emerald-500 transition-all shadow-[0_4px_14px_0_rgba(16,185,129,0.39)] hover:shadow-[0_6px_20px_rgba(16,185,129,0.23)] hover:-translate-y-0.5"
                    >
                        <Play size={18} fill="currentColor" />
                        Run Backtest
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AlgoBuilderView;
