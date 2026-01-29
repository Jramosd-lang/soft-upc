export default function PendingTasks() {
    return (
        <>
            <div className="w-[95%] relative h-fit pb-8 mt-6 rounded-2xl">
                <div className="flex flex-col pt-3 font-satoshi text-white">
                    <div className="flex items-center gap-4 mb-3">
                        <span className="bg-[#ffffff10] text-[10px] font-black px-3 py-1 rounded-2xl border uppercase tracking-wider">
                            Tareas Pendientes
                        </span>
                        <div className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
                            <span className="font-satoshi-mono text-xs text-gray-400">3 tareas por entregar</span>
                        </div>
                    </div>
                    <div className="flex flex-col gap-2">
                        <div className="flex justify-between items-center bg-[#00000040] p-4 rounded-2xl border border-[#ffffff10]">
                            <div className="flex flex-col">
                                <span className="font-bold text-lg">Arquitectura de Software</span>
                                <span className="text-sm text-gray-400 font-satoshi-mono">Entrega: 22 de Marzo, 11:59 PM</span>
                            </div>
                            <button className="px-4 py-2 bg-emerald-500/10 text-emerald-500 rounded-full border border-emerald-500/20 hover:bg-emerald-500/20 transition-all">Entregar</button>
                        </div>

                        <div className="flex justify-between items-center bg-[#00000040] p-4 rounded-2xl border border-[#ffffff10]">
                            <div className="flex flex-col">
                                <span className="font-bold text-lg">Sistemas Operativos</span>
                                <span className="text-sm text-gray-400 font-satoshi-mono">Entrega: 23 de Marzo, 11:59 PM</span>
                            </div>
                            <button className="px-4 py-2 bg-emerald-500/10 text-emerald-500 rounded-full border border-emerald-500/20 hover:bg-emerald-500/20 transition-all">Entregar</button>
                        </div>

                        <div className="flex justify-between items-center bg-[#00000040] p-4 rounded-2xl border border-[#ffffff10]">
                            <div className="flex flex-col">
                                <span className="font-bold text-lg">Ingeniería de Software II</span>
                                <span className="text-sm text-gray-400 font-satoshi-mono">Entrega: 24 de Marzo, 11:59 PM</span>
                            </div>
                            <button className="px-4 py-2 bg-emerald-500/10 text-emerald-500 rounded-full border border-emerald-500/20 hover:bg-emerald-500/20 transition-all">Entregar</button>
                        </div>

                        <div className="flex justify-between items-center bg-[#00000040] p-4 rounded-2xl border border-[#ffffff10]">
                            <div className="flex flex-col">
                                <span className="font-bold text-lg">Bases de Datos II</span>
                                <span className="text-sm text-gray-400 font-satoshi-mono">Entrega: 25 de Marzo, 11:59 PM</span>
                            </div>
                            <button className="px-4 py-2 bg-emerald-500/10 text-emerald-500 rounded-full border border-emerald-500/20 hover:bg-emerald-500/20 transition-all">Entregar</button>
                        </div>

                        <div className="flex justify-between items-center bg-[#00000040] p-4 rounded-2xl border border-[#ffffff10]">
                            <div className="flex flex-col">
                                <span className="font-bold text-lg">Redes de Computadores</span>
                                <span className="text-sm text-gray-400 font-satoshi-mono">Entrega: 26 de Marzo, 11:59 PM</span>
                            </div>
                            <button className="px-4 py-2 bg-emerald-500/10 text-emerald-500 rounded-full border border-emerald-500/20 hover:bg-emerald-500/20 transition-all">Entregar</button>
                        </div>

                        <div className="flex justify-between items-center bg-[#00000040] p-4 rounded-2xl border border-[#ffffff10]">
                            <div className="flex flex-col">
                                <span className="font-bold text-lg">Inteligencia Artificial</span>
                                <span className="text-sm text-gray-400 font-satoshi-mono">Entrega: 27 de Marzo, 11:59 PM</span>
                            </div>
                            <button className="px-4 py-2 bg-emerald-500/10 text-emerald-500 rounded-full border border-emerald-500/20 hover:bg-emerald-500/20 transition-all">Entregar</button>
                        </div>

                        <div className="flex justify-between items-center bg-[#00000040] p-4 rounded-2xl border border-[#ffffff10]">
                            <div className="flex flex-col">
                                <span className="font-bold text-lg">Seguridad Informática</span>
                                <span className="text-sm text-gray-400 font-satoshi-mono">Entrega: 28 de Marzo, 11:59 PM</span>
                            </div>
                            <button className="px-4 py-2 bg-emerald-500/10 text-emerald-500 rounded-full border border-emerald-500/20 hover:bg-emerald-500/20 transition-all">Entregar</button>
                        </div>

                    </div>
                </div>
            </div>
        </>
    );
}