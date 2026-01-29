import "../../index.css";
import {Search, Bell, User2} from "lucide-react";
export default function Header(){
    return(
        <header className="flex fixed py-6 w-screen z-1 backdrop-blur-[1px] bg-linear-to-t from-[#12121A00] to-[#12121A] pl-25 pr-5">
            <div className="flex mr-auto ml-4">
                <div className="bg-[#1F1F2B] border-l border-t border-b border-[#ffffff30] w-10 h-10 rounded-l-2xl flex items-center justify-center">
                    <Search className=""/>
                </div>
                <input type="text" placeholder="Busca aqui documentos o cursos..." className="pl-8 font-satoshi-mono bg-[#1F1F2B] border-r border-t border-b border-[#ffffff30] w-85 h-10 rounded-r-2xl" />
            </div>
            <div className="flex gap-2 h-full items-center w-fit">
                <div className="flex flex-col align-bottom  w-fit">
                    <p className="text-xs text-[#656678] font-satoshi-mono">PERIODO 2026-1</p>
                    <span className="font-bold text-[#FEFEFE] font-satoshi">Jeferson Ramos</span>
                </div>
                <div className="flex justify-center items-center h-10 w-10 rounded-full border border-[#ffffff10] bg-[#12121A]">
                    <Bell/>
                </div>
                <div className="flex justify-center items-center h-10 w-10 rounded-full border border-[#ffffff10] bg-[#12121A]">
                    <User2/>
                </div>
            </div>
        </header>
    );
}