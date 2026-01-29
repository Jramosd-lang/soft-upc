import { MapPin, User, Code } from "lucide-react";

export default function NextSubject(){
    return(
        <div className="w-full shadow-2xl border border-[#ffffff10] relative h-fit pb-8 bg-linear-to-tr from-[#2C1A1E]/90 via-[#1b1d2e]/90 to-[#1D2933]/90 mt-6 rounded-2xl">
                    <div className="flex flex-col pt-8 gap-3 font-satoshi px-6 text-white">
                        <div className="flex items-center gap-4 mb-3">
                            <span className="bg-[#ffffff10] text-[10px] font-black px-3 py-1 rounded-2xl border uppercase tracking-wider">
                                Próxima Clase
                            </span>
                            <div className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
                                <span className="font-satoshi-mono text-xs text-gray-400">10:00 AM - 12:00 PM</span>
                            </div>
                        </div>
                        <h3 className="text-4xl font-black">
                            Arquitectura de Software Avanzada
                        </h3>
                        <div className="flex flex-wrap gap-3">
                            <div className="flex items-center text-sm px-4 py-2 bg-white/5 rounded-full border border-white/10">
                                <MapPin className="w-4 h-4 text-emerald-500 mr-2" />
                                <span className="text-gray-300 font-medium">Edificio C, Salón 304</span>
                            </div>
                            <div className="flex items-center text-sm px-4 py-2 bg-white/5 rounded-full border border-white/10">
                                <User className="w-4 h-4 text-emerald-500 mr-2" />
                                <span className="text-gray-300 font-medium">Prof. Rodríguez</span>
                            </div>
                        </div>

                        <div className="flex flex-col gap-1">
                            <p>INICIA EN:</p>
                            <div className="flex">
                                <div className="flex gap-1 text-5xl font-bold">
                                    <div className="flex p-2 justify-center items-center bg-[#12121A] rounded-2xl border border-[#ffffff20] ">
                                        <span className="">00</span>
                                    </div>: 
                                    <div className="flex p-2 justify-center items-center bg-[#12121A] rounded-2xl border border-[#ffffff20] ">
                                        <span className="">15</span>
                                    </div>: 
                                    <div className="flex p-2 justify-center items-center bg-[#12121A] rounded-2xl border border-[#ffffff20] ">
                                        <span className="">23</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="absolute right-5 bottom-5">
                            <Code className="w-30 h-30 text-[#ffffff30]" strokeWidth={3}/>
                        </div>
                    </div>
                </div>
    );
}