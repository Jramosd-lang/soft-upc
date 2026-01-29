import "../../../index.css";
import { MessageCircle} from "lucide-react";

export default function TargetCommunity() {
    return (
        <div className="w-full flex flex-col gap-3 px-12 py-6 relative h-60 border shadow-2xl  border-[#ffffff10] rounded-2xl bg-[#171721]">
            <img className="absolute h-60 top-0 transparency-image -left-20" src="student.png" alt="" />
            <div className="w-full pl-12 place-items-center h-[80%] flex flex-col justify-center gap-4">
                <div className="flex h-fit gap-2">
                    <div className="flex rounded-full border border-[#568f64] w-10 h-10 place-items-center justify-center">
                        <MessageCircle className="text-[#568f64] w-6 h-6"/>
                    </div>
                    <button className="w-50 h-10 text-sm border-[#ffffff30] bg-[#00000030] rounded-2xl border">CHAT GENERAL</button>
                </div>
                <button className="w-50 h-10 text-sm rounded-2xl border">PROYECTOS</button>
                <button className="w-50 h-10 text-sm rounded-2xl border">EMPRENDIMIENTOS</button>
            </div>
        </div>
    );
}