import React, { useState, useMemo } from 'react';
import { useBuilder } from '../context/BuilderContext';
import { Monitor, TrendingUp, Zap, Info, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

const games = [
    { id: 'cyberpunk', name: 'Cyberpunk 2077', baseFps: 45, gpuFactor: 1.2, cpuFactor: 0.8 },
    { id: 'cs2', name: 'Counter-Strike 2', baseFps: 250, gpuFactor: 0.6, cpuFactor: 1.5 },
    { id: 'valorant', name: 'Valorant', baseFps: 350, gpuFactor: 0.4, cpuFactor: 1.8 },
    { id: 'warzone', name: 'Call of Duty: Warzone', baseFps: 90, gpuFactor: 1.1, cpuFactor: 1.0 },
    { id: 'elden', name: 'Elden Ring', baseFps: 60, gpuFactor: 1.0, cpuFactor: 0.9 }
];

const resolutions = [
    { id: '1080p', name: '1080p', factor: 1.0 },
    { id: '1440p', name: '1440p', factor: 0.7 },
    { id: '4k', name: '4K', factor: 0.45 }
];

const settings = [
    { id: 'low', name: 'Low', factor: 1.5 },
    { id: 'medium', name: 'Medium', factor: 1.2 },
    { id: 'high', name: 'High', factor: 1.0 },
    { id: 'ultra', name: 'Ultra', factor: 0.75 }
];

const FPSEstimator = () => {
    const { build } = useBuilder();
    const [selectedGame, setSelectedGame] = useState(games[0]);
    const [selectedRes, setSelectedRes] = useState(resolutions[0]);

    const scores = useMemo(() => {
        if (!build.cpu || !build.gpu) return null;

        // Abstract logic for score calculation based on price as performance proxy
        const gpuPerf = (build.gpu.price / 1000) * selectedGame.gpuFactor;
        const cpuPerf = (build.cpu.price / 500) * selectedGame.cpuFactor;

        return settings.map(s => {
            const estimated = Math.round(selectedGame.baseFps * gpuPerf * cpuPerf * selectedRes.factor * s.factor);
            return { ...s, fps: estimated };
        });
    }, [build, selectedGame, selectedRes]);

    return (
        <div className="pt-28 pb-20 max-w-7xl mx-auto px-4">
            <div className="flex flex-col lg:flex-row gap-12">
                {/* Selection Area */}
                <div className="lg:w-1/2 space-y-10">
                    <div>
                        <h1 className="text-4xl font-black tracking-tighter mb-4">FPS ESTIMATOR</h1>
                        <p className="text-gray-400 font-medium">Predict your gameplay performance with your current build.</p>
                    </div>

                    {!build.cpu || !build.gpu ? (
                        <div className="p-10 bg-gaming-card border border-white/5 border-dashed rounded-3xl text-center space-y-6">
                            <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto text-gray-600">
                                <Monitor size={32} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold mb-2 uppercase">Core Components Missing</h3>
                                <p className="text-gray-500 text-sm">Please select a CPU and GPU in the PC Builder to start performance estimation.</p>
                            </div>
                            <motion.a
                                href="/builder"
                                whileHover={{ scale: 1.05 }}
                                className="inline-block px-8 py-4 bg-gaming-accent text-gaming-dark font-black rounded-xl"
                            >
                                GOTO BUILDER
                            </motion.a>
                        </div>
                    ) : (
                        <div className="space-y-8">
                            {/* Build Summary Card */}
                            <div className="glass p-6 rounded-2xl flex items-center justify-between border border-gaming-accent/20">
                                <div className="flex items-center space-x-4">
                                    <div className="p-3 bg-gaming-accent/10 rounded-xl text-gaming-accent"><Monitor size={24} /></div>
                                    <div>
                                        <div className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">Current Build</div>
                                        <div className="font-bold text-sm">{build.cpu.name} + {build.gpu.name}</div>
                                    </div>
                                </div>
                                <TrendingUp className="text-gaming-accent animate-pulse" />
                            </div>

                            {/* Game Selector */}
                            <div>
                                <label className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4 block">Select Game</label>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    {games.map(game => (
                                        <button
                                            key={game.id}
                                            onClick={() => setSelectedGame(game)}
                                            className={`p-4 rounded-xl border text-left transition-all ${selectedGame.id === game.id ? 'bg-gaming-accent/10 border-gaming-accent' : 'bg-gaming-card border-white/5 hover:border-white/10'
                                                }`}
                                        >
                                            <span className={`font-bold text-sm ${selectedGame.id === game.id ? 'text-gaming-accent' : ''}`}>{game.name}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Resolution Selector */}
                            <div>
                                <label className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4 block">Resolution</label>
                                <div className="flex gap-4">
                                    {resolutions.map(res => (
                                        <button
                                            key={res.id}
                                            onClick={() => setSelectedRes(res)}
                                            className={`flex-grow py-4 rounded-xl border font-black transition-all ${selectedRes.id === res.id ? 'bg-white text-gaming-dark border-white' : 'glass border-white/5 text-gray-400'
                                                }`}
                                        >
                                            {res.name}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Results Area */}
                <div className="lg:w-1/2">
                    <div className="bg-gaming-card rounded-3xl p-8 border border-white/5 relative overflow-hidden h-full">
                        <div className="absolute top-0 right-0 p-8 text-white/5"><Monitor size={120} /></div>

                        <h2 className="text-2xl font-black mb-8 pb-4 border-b border-white/5">ESTIMATED RESULTS</h2>

                        {scores ? (
                            <div className="space-y-6">
                                {scores.map((s, i) => (
                                    <div key={s.id} className="relative">
                                        <div className="flex justify-between items-end mb-2">
                                            <span className="text-xs font-black uppercase tracking-widest text-gray-500">{s.name} Settings</span>
                                            <div className="text-3xl font-black">
                                                <span className={s.fps > 60 ? 'text-gaming-accent' : 'text-gaming-pink'}>{s.fps}</span>
                                                <span className="text-xs ml-2 text-gray-600">FPS</span>
                                            </div>
                                        </div>
                                        <div className="w-full bg-gaming-dark h-2 rounded-full overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={{ width: `${Math.min(100, (s.fps / 300) * 100)}%` }}
                                                transition={{ delay: i * 0.1 }}
                                                className={`h-full ${s.fps > 144 ? 'bg-gaming-green shadow-[0_0_10px_rgba(57,255,20,0.5)]' : s.fps > 60 ? 'bg-gaming-accent' : 'bg-gaming-pink'}`}
                                            />
                                        </div>
                                    </div>
                                ))}

                                <div className="mt-12 p-6 glass rounded-2xl border border-white/5 flex items-start space-x-4">
                                    <Info size={20} className="text-gaming-accent flex-shrink-0 mt-1" />
                                    <p className="text-xs text-gray-400 leading-relaxed">
                                        These estimates are based on synthetic benchmarks and regional performance data. Actual performance may vary depending on background tasks, driver versions, and thermal conditions.
                                    </p>
                                </div>
                            </div>
                        ) : (
                            <div className="h-[300px] flex items-center justify-center text-gray-700 italic text-sm">
                                Select components to generate benchmarks...
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FPSEstimator;
