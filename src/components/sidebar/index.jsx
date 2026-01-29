import { Settings, Grid2x2, BookOpenCheck, GraduationCap, Calendar, MessageCircle, BarChart } from "lucide-react";
import "../../index.css";
import {Link} from "react-router";

export default function Sidebar  (){
    return(
        <nav className="flex flex-col z-2 items-center py-8 fixed left-5 rounded-full border-[#ffffff10] shadow-2xl border top-6 bg-[#171721] w-16 bottom-6">
            <div className="flex shadow-[0_0_10px_10px_#0D8C5F20] mb-auto items-center justify-center w-9 h-9 rounded-xl font-bold bg-[#0D8C5F] ">
                <p className=" h-fit">U</p>
            </div>
            <div className="flex-col justify-center items-center mt-10 gap-2 flex">
                <Link to="/home" className="category"><Grid2x2/></Link>
                <Link to="/courses" className="category"><GraduationCap/></Link>
                <Link to="/calendar" className="category"><Calendar/></Link>
                <Link to="/messages" className="category"><MessageCircle/></Link>
                <Link to="/statistics" className="category"><BarChart/></Link>
                <Link to="/library" className="category"><BookOpenCheck/></Link>
            </div>
            <div className="flex flex-col gap-5 items-center mt-auto justify-center">
                <li className="category"><Settings/></li>
                <div className="w-9 h-9 rounded-full border border-[#ffffff10] bg-[#12121A]">
                    
                </div>
            </div>

            
        </nav>
    );
}