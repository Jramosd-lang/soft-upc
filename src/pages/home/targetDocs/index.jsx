import { File, Award } from "lucide-react";

export default function TargetDocs() {
    return (
        <div className="bg-[#171721] shadow-2xl h-fit border border-[#ffffff10] rounded-2xl w-full">
            <div className="px-3 border border-[#ffffff30] absolute top-4 left-4 py-1 w-fit rounded-2xl bg-[#ffffff20] flex justify-center items-center">
                <h4>Nuevos documentos</h4>
            </div>
            <div className="flex flex-col px-2 mt-20">
                <div className="w-full h-25 bg-[#00000040] border border-[#ffffff10] rounded-2xl mb-2 p-6 flex items-start">
                    <div className="p-2 flex rounded-xl bg-[#ffffff20] mr-4">
                        <File className="w-6 h-6" />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-white/40 text-xs">Hace 12 minutos</span>
                        <span className="text-white font-satoshi ">Calendario 2026 - 1</span>
                        <span className="text-sm">PDF - 5,2 mb</span>
                    </div>
                </div>
                <div className="w-full bg-[#00000040] border border-emerald-500/20 rounded-2xl mb-4 p-6 flex items-center group hover:bg-emerald-500/5 transition-all">
                    <div className="p-3 flex rounded-xl bg-emerald-500/10 text-emerald-500 mr-4 border border-emerald-500/20">
                        <Award className="w-6 h-6" />
                    </div>
                    <div className="flex flex-col grow">
                        <div className="flex justify-between items-center">
                            <span className="text-emerald-500/60 text-[10px] font-satoshi-mono uppercase tracking-widest">Documento Verificado</span>
                            <span className="text-white/20 text-xs italic font-satoshi-mono">Firmado digitalmente</span>
                        </div>
                        <span className="text-white font-satoshi font-bold text-lg">Certificado de Excelencia Académica</span>
                        <span className="text-white/40 text-sm">PDF • 1.2 MB • Emitido por Rectoría</span>
                    </div>
                </div>
            </div>
        </div>
    );
}