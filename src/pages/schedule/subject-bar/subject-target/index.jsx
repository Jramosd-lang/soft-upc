import { Circle } from "lucide-react";

export default function SubjectTarget({estado, materia, grupo}) {
    return (
        <div className="rounded-2xl transition duration-300 hover:shadow-[#0D8C5F50] hover:shadow-[0px_0px_5px_3px] hover:border-[#0D8C5F] px-4 bg-[#191921] py-2 border h-fit border-[#ffffff10] flex flex-col">
            <div className="flex justify-between items-center">
                <p className="font-satoshi-mono text-[#ffffff70] text-[12px] cursor-pointer">{materia.carrera}</p>
                {estado === "activo" ? (<Circle className="h-3 w-3 text-white inline-block mr-2" />) : null}
            </div>
            <p className="text-xs mb-3 font-semibold">{materia.nombre}</p>
            <div className="flex">
                <p className="text-[10px] text-[#ffffff70]">Grupo: </p>
                <p className="text-[10px] text-[#ffffff70] ml-1">{grupo ? grupo : "No asignado"}</p>
            </div>
            <div className="flex items-center">
                <Circle className="h-3 w-3 inline-block mr-2" />
                <p className="text-[10px] text-[#ffffff70]">Disponible</p>
            </div>
        </div>
    );
}