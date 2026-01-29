import { useState } from "react";
import SubjectBar from "./subject-bar";
import { Paperclip, X } from "lucide-react";
import * as pdfjsLib from "pdfjs-dist";

pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
    'pdfjs-dist/build/pdf.worker.min.mjs',
    import.meta.url
).toString();

export default function Schedule() {
    const [materias, setMaterias] = useState([]);
    const [loading, setLoading] = useState(false);
    const [selectedGrupos, setSelectedGrupos] = useState([]);
    const [hoveredGrupo, setHoveredGrupo] = useState(null);

    // Zonas de días - CORREGIDAS basadas en análisis real del PDF
    // 7 columnas: Lunes, Martes, Miércoles, Jueves, Viernes, Sábado, Domingo (vacío)
    const DAY_ZONES = [
        { name: 'Lunes', xMin: 69, xMax: 99 },           // DIA_0 + DIA_1 fusionadas
        { name: 'Martes', xMin: 170, xMax: 199 },        // DIA_2 + DIA_3 fusionadas
        { name: 'Miércoles', xMin: 273, xMax: 306 },     // DIA_4 + DIA_5 fusionadas
        { name: 'Jueves', xMin: 381, xMax: 413 },        // DIA_6
        { name: 'Viernes', xMin: 484, xMax: 513 },       // DIA_7
        { name: 'Sábado', xMin: 586, xMax: 613 },        // DIA_8
        { name: 'Domingo', xMin: 613, xMax: 700 }        // DIA_9 (vacío, pero incluido para completitud)
    ];

    const handleFileUpload = async (event) => {
        const file = event.target.files[0];
        if (!file) return;
        setLoading(true);

        try {
            const arrayBuffer = await file.arrayBuffer();
            const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
            let allItems = [];

            for (let i = 1; i <= pdf.numPages; i++) {
                const page = await pdf.getPage(i);
                const textContent = await page.getTextContent();
                const pageItems = textContent.items.map(item => ({
                    str: item.str.trim(),
                    x: item.transform[4],
                    y: item.transform[5],
                    page: i
                })).filter(it => it.str.length > 0);
                allItems = [...allItems, ...pageItems];
            }

            parseUPCFinal(allItems);
        } catch (error) {
            console.error(error);
            alert("Error procesando el PDF");
        } finally {
            setLoading(false);
        }
    };

    const parseUPCFinal = (items) => {
        const subjects = [];
        const subjectHeaders = items.filter(it => /Estado\s*:\s*ACTIVO/i.test(it.str));

        subjectHeaders.forEach((header, idx) => {
            const nextHeader = subjectHeaders[idx + 1];

            // Obtener items de esta materia
            const mItems = items.filter(it => {
                if (it.page < header.page) return false;
                if (nextHeader && it.page > nextHeader.page) return false;
                if (it.page === header.page && it.y > header.y + 5) return false;
                if (nextHeader && it.page === nextHeader.page && it.y < nextHeader.y - 5) return false;
                return true;
            });

            const currentMateria = {
                id: header.str.split('-')[0].trim(),
                nombre: header.str.split('-')[1]?.replace('Estado: ACTIVO', '').trim() || "Materia",
                gruposMap: {}
            };

            // NUEVA LÓGICA: Procesar TODOS los items de la materia
            // para detectar grupos en CADA columna de día
            
            // Primero, encontrar todas las instancias de grupos
            const groupInstances = []; // { numeroGrupo, dia, horaInicio, horaFin, salon, x, y }
            
            DAY_ZONES.forEach(zone => {
                const dayItems = mItems
                    .filter(it => it.x >= zone.xMin && it.x <= zone.xMax)
                    .sort((a, b) => b.y - a.y); // De arriba a abajo

                let i = 0;
                while (i < dayItems.length) {
                    const item = dayItems[i];
                    
                    // Buscar "Grupo XX"
                    const groupMatch = item.str.match(/Grup[oa]\s*[:\-]?\s*(\d+)/i);
                    if (groupMatch) {
                        const numeroGrupo = groupMatch[1].replace(/\D/g, '');
                        let horaInicio = '';
                        let horaFin = '';
                        let salon = 'N/A';

                        // Buscar horario en los siguientes items
                        for (let j = i + 1; j < dayItems.length; j++) {
                            const nextItem = dayItems[j];
                            
                            // Si encontramos otro grupo, parar
                            if (/Grup[oa]/i.test(nextItem.str)) break;
                            
                            // Buscar hora
                            const timeMatch = nextItem.str.match(/(\d{2}:\d{2})\s*-\s*(\d{2}:\d{2})/);
                            if (timeMatch) {
                                horaInicio = timeMatch[1];
                                horaFin = timeMatch[2];
                            }
                            
                            // Buscar salón
                            const isRoom = /(CAMPUS|BELLAS|AULA|P\d-|LAB|BLQ|NREF|SALA|INFORMATICA|VIDEOCONFERENCI)/i.test(nextItem.str);
                            const isNotRoom = /(NDOC|\d{2}-\d{2}-\d{4}|Estado|Reporte|Grupo)/i.test(nextItem.str);
                            if (isRoom && !isNotRoom) {
                                salon = salon === 'N/A' ? nextItem.str : `${salon} ${nextItem.str}`;
                            }
                            
                            // Si encontramos hora y salón, podemos parar
                            if (horaInicio && salon !== 'N/A') {
                                i = j;
                                break;
                            }
                        }

                        // Agregar esta instancia si tiene al menos hora
                        if (horaInicio) {
                            groupInstances.push({
                                numeroGrupo,
                                dia: zone.name,
                                horaInicio,
                                horaFin,
                                salon
                            });
                        }
                    }
                    i++;
                }
            });

            // Ahora agrupar por numeroGrupo y crear estructura final
            const gruposMap = {};
            groupInstances.forEach(instance => {
                if (!gruposMap[instance.numeroGrupo]) {
                    gruposMap[instance.numeroGrupo] = {
                        grupo: instance.numeroGrupo,
                        horarios: []
                    };
                }
                
                gruposMap[instance.numeroGrupo].horarios.push({
                    dia: instance.dia,
                    horaInicio: instance.horaInicio,
                    horaFin: instance.horaFin,
                    salon: instance.salon
                });
            });

            const sortedGroups = Object.values(gruposMap)
                .sort((a, b) => parseInt(a.grupo) - parseInt(b.grupo));

            if (sortedGroups.length > 0) {
                subjects.push({
                    id: currentMateria.id,
                    nombre: currentMateria.nombre,
                    grupos: sortedGroups
                });
            }
        });

        setMaterias(subjects);
        
        // Exponer globalmente para testing
        window.materiasGlobal = subjects;
        console.log(`✅ PDF cargado: ${subjects.length} materias encontradas`);
    };

    const handleGrupoHover = (grupo, nombre, id) => {
        if (grupo) {
            setHoveredGrupo({ grupo, nombre, id });
        } else {
            setHoveredGrupo(null);
        }
    };

    const handleGrupoClick = (grupo, nombre, id) => {
        const grupoKey = `${id}-${nombre}-${grupo.grupo}`;
        const exists = selectedGrupos.some(
            g => g.id === id && g.nombre === nombre && g.grupo.grupo === grupo.grupo
        );

        if (exists) {
            setSelectedGrupos(selectedGrupos.filter(
                g => !(g.id === id && g.nombre === nombre && g.grupo.grupo === grupo.grupo)
            ));
        } else {
            setSelectedGrupos([...selectedGrupos, { grupo, nombre, id }]);
        }
    };

    const handleClearSelection = () => {
        setSelectedGrupos([]);
        setHoveredGrupo(null);
    };

    const timeToMinutes = (timeStr) => {
        const [hours, mins] = timeStr.split(':').map(Number);
        return hours * 60 + mins;
    };

    const getRowSpan = (horaInicio, horaFin) => {
        const startMins = timeToMinutes(horaInicio);
        const endMins = timeToMinutes(horaFin);
        const durationMins = endMins - startMins;
        const rows = Math.max(0.5, durationMins / 120);
        return rows;
    };

    const getStartRow = (horaInicio) => {
        const startMins = timeToMinutes(horaInicio);
        const baseMins = 6 * 60;
        const offsetMins = startMins - baseMins;
        return Math.max(0, offsetMins / 120);
    };

    const renderTableContent = () => {
        const dayNames = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
        const startHour = 6;
        const endHour = 22;
        const blockSize = 2;

        const numRows = (endHour - startHour) / blockSize;
        const rows = Array.from({ length: numRows }).map((_, idx) => {
            const rowStartHour = startHour + idx * blockSize;
            const rowEndHour = rowStartHour + blockSize;

            return (
                <tr key={idx} className="hover:bg-[#292932]/30">
                    <td className="px-2 py-3 text-xs text-[#ffffff50] border-r border-b border-[#43434B] sticky left-0 bg-[#171721]/50">
                        {`${rowStartHour % 12 || 12}:00 - ${rowEndHour % 12 || 12}:00`}
                    </td>
                    {dayNames.map((dayName, dayIdx) => {
                        return (
                            <td
                                key={dayIdx}
                                className="px-0 py-0 border-b border-r border-[#43434B] relative"
                                style={{ minHeight: '100px', position: 'relative' }}
                            >
                                {selectedGrupos.map((grupoData, gIdx) => {
                                    const dayHorarios = grupoData.grupo.horarios?.filter(h => h.dia === dayName) || [];
                                    return dayHorarios.map((horario, hIdx) => {
                                        const startRow = getStartRow(horario.horaInicio);
                                        const rowSpan = getRowSpan(horario.horaInicio, horario.horaFin);
                                        const rowIndex = idx;

                                        if (startRow > rowIndex || startRow + rowSpan <= rowIndex) {
                                            return null;
                                        }

                                        const topOffset = (startRow - rowIndex) * 100;
                                        const height = rowSpan * 100;

                                        return (
                                            <div
                                                key={`${grupoData.id}-${grupoData.nombre}-${gIdx}-${hIdx}`}
                                                className="absolute left-0 right-0 text-center border border-white/30"
                                                style={{
                                                    top: `${topOffset}%`,
                                                    height: `${height}%`,
                                                    minHeight: '32px',
                                                    display: 'flex',
                                                    flexDirection: 'column',
                                                    justifyContent: 'center',
                                                    alignItems: 'center',
                                                    padding: '0',
                                                    backgroundColor: 'transparent',
                                                    zIndex: 1
                                                }}
                                            >
                                                <div className="text-[0.6rem] font-bold text-white truncate w-full">{grupoData.id}</div>
                                                <div className="text-[0.6rem] font-semibold text-white truncate w-full">{grupoData.nombre}</div>
                                                <div className="text-[0.55rem] text-[#ffffff70] truncate w-full">{horario.salon}</div>
                                            </div>
                                        );
                                    });
                                })}

                                {hoveredGrupo && (
                                    <>
                                        {hoveredGrupo.grupo.horarios
                                            ?.filter(h => h.dia === dayName)
                                            .map((horario, hIdx) => {
                                                const startRow = getStartRow(horario.horaInicio);
                                                const rowSpan = getRowSpan(horario.horaInicio, horario.horaFin);
                                                const rowIndex = idx;

                                                if (startRow > rowIndex || startRow + rowSpan <= rowIndex) {
                                                    return null;
                                                }

                                                const topOffset = (startRow - rowIndex) * 100;
                                                const height = rowSpan * 100;

                                                return (
                                                    <div
                                                        key={`hover-${hoveredGrupo.id}-${hoveredGrupo.nombre}-${hIdx}`}
                                                        className="absolute left-0 right-0 text-center transition-all"
                                                        style={{
                                                            top: `${topOffset}%`,
                                                            height: `${height}%`,
                                                            minHeight: '32px',
                                                            display: 'flex',
                                                            flexDirection: 'column',
                                                            justifyContent: 'center',
                                                            alignItems: 'center',
                                                            padding: '0',
                                                            backgroundColor: 'rgba(59, 130, 246, 0.35)',
                                                            border: '1px solid rgba(59, 130, 246, 0.6)',
                                                            zIndex: 2
                                                        }}
                                                    >
                                                        <div className="text-[0.6rem] font-bold text-blue-300 truncate w-full">{hoveredGrupo.id}</div>
                                                        <div className="text-[0.6rem] font-semibold text-blue-200 truncate w-full">{hoveredGrupo.nombre}</div>
                                                        <div className="text-[0.55rem] text-blue-100 truncate w-full">{horario.salon}</div>
                                                    </div>
                                                );
                                            })}
                                    </>
                                )}
                            </td>
                        );
                    })}
                </tr>
            );
        });

        return rows;
    };

    const renderEmptyTable = () => {
        const dayNames = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
        const startHour = 6;
        const endHour = 22;
        const blockSize = 2;

        const numRows = (endHour - startHour) / blockSize;

        return Array.from({ length: numRows }).map((_, idx) => {
            const rowStartHour = startHour + idx * blockSize;
            const rowEndHour = rowStartHour + blockSize;

            return (
                <tr key={idx} className="hover:bg-[#292932]/30">
                    <td className="px-2 py-3 text-xs text-[#ffffff50] border-r border-b border-[#43434B] sticky left-0 bg-[#171721]/50">
                        {`${rowStartHour % 12 || 12}:00 - ${rowEndHour % 12 || 12}:00`}
                    </td>
                    {dayNames.map((_, dayIdx) => (
                        <td key={dayIdx} className="px-0 py-0 border-b border-r border-[#43434B]" style={{ minHeight: '100px' }}></td>
                    ))}
                </tr>
            );
        });
    };

    return (
        <>
            <SubjectBar
                materias={materias}
                onGrupoHover={handleGrupoHover}
                onGrupoClick={handleGrupoClick}
                selectedGrupos={selectedGrupos}
                hoveredGrupo={hoveredGrupo}
            />

            <div className="w-screen h-screen bg-[radial-gradient(circle,_#ffffff20_1px,_transparent_1px)] bg-[length:20px_20px] flex items-center px-30 pt-30">
                <div className="fixed flex h-30 top-20 z-2 left-30">
                    <input type="file" hidden id="pdf-upload" accept="application/pdf" onChange={handleFileUpload} />
                    <label htmlFor="pdf-upload" className="cursor-pointer bg-[#171721] h-fit items-center flex gap-2 px-4 py-2 rounded-2xl border border-white/10 transition-all text-center">
                        <Paperclip className="w-5 h-5" />
                        <span className="font-satoshi-mono text-white text-xs">
                            {loading ? "Sincronizando..." : "Cargar PDF"}
                        </span>
                    </label>
                </div>

                <div className="flex fixed overflow-auto w-3/5 h-4/5 bg-[#171721]/50 backdrop-blur-md border border-[#43434B] rounded-2xl">
                    <table className="w-full border-separate border-spacing-0">
                        <thead>
                            <tr className="bg-[#1c1c27] sticky top-0 z-10">
                                <th className="w-24 py-2 text-center text-xs font-medium text-[#ffffff70] border-b border-[#43434B] sticky left-0 bg-[#1c1c27]">Hora</th>
                                <th className="px-8 py-2 text-center text-xs font-medium text-[#ffffff70] border-b border-[#43434B]">Lunes</th>
                                <th className="px-8 py-2 text-center text-xs font-medium text-[#ffffff70] border-b border-[#43434B]">Martes</th>
                                <th className="px-8 py-2 text-center text-xs font-medium text-[#ffffff70] border-b border-[#43434B]">Miércoles</th>
                                <th className="px-8 py-2 text-center text-xs font-medium text-[#ffffff70] border-b border-[#43434B]">Jueves</th>
                                <th className="px-8 py-2 text-center text-xs font-medium text-[#ffffff70] border-b border-[#43434B]">Viernes</th>
                                <th className="px-8 py-2 text-center text-xs font-medium text-[#ffffff70] border-b border-[#43434B]">Sábado</th>
                            </tr>
                        </thead>
                        <tbody>
                            {selectedGrupos.length > 0 || hoveredGrupo
                                ? renderTableContent()
                                : renderEmptyTable()}
                        </tbody>
                    </table>
                </div>

                {selectedGrupos.length > 0 && (
                    <button
                        onClick={handleClearSelection}
                        className="fixed bottom-10 right-10 bg-red-500/20 border border-red-500/50 rounded-full p-3 hover:bg-red-500/30 transition-all"
                        title="Limpiar selección"
                    >
                        <X className="w-5 h-5 text-red-400" />
                    </button>
                )}
            </div>
        </>
    );
}