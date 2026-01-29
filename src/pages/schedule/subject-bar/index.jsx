import { useState } from 'react';
import { ChevronRight, ChevronDown, Book, Search, X } from 'lucide-react';

export default function SubjectBar({
    materias,
    onGrupoHover,
    onGrupoClick,
    selectedGrupos,
    hoveredGrupo
}) {
    const [expandedSubjects, setExpandedSubjects] = useState(new Set());
    const [searchTerm, setSearchTerm] = useState('');

    const toggleSubject = (subjectId) => {
        const newExpanded = new Set(expandedSubjects);
        if (newExpanded.has(subjectId)) {
            newExpanded.delete(subjectId);
        } else {
            newExpanded.add(subjectId);
        }
        setExpandedSubjects(newExpanded);
    };

    const isGrupoSelected = (grupo, materiaNombre, materiaId) => {
        return selectedGrupos.some(
            g => g.id === materiaId && g.nombre === materiaNombre && g.grupo.grupo === grupo.grupo
        );
    };

    const isGrupoHovered = (grupo, materiaNombre, materiaId) => {
        return (
            hoveredGrupo &&
            hoveredGrupo.grupo.grupo === grupo.grupo &&
            hoveredGrupo.nombre === materiaNombre &&
            hoveredGrupo.id === materiaId
        );
    };

    // Filtrar materias basado en búsqueda
    const filteredMaterias = materias.filter(materia => {
        const searchLower = searchTerm.toLowerCase();
        return (
            materia.id.toLowerCase().includes(searchLower) ||
            materia.nombre.toLowerCase().includes(searchLower)
        );
    });

    if (!materias || materias.length === 0) {
        return (
            <div className="fixed right-25 bottom-20 w-80 bg-[#171721] border top-25 rounded-2xl border-[#43434B] p-6">
                <div className="flex items-center gap-2 mb-6">
                    <Book className="w-6 h-6 text-[#ffffff70]" />
                    <h2 className="text-xl font-bold text-white">Materias</h2>
                </div>
                <div className="text-center text-[#ffffff50] mt-20">
                    <p>No hay materias cargadas</p>
                    <p className="text-sm mt-2">Sube un PDF para comenzar</p>
                </div>
            </div>
        );
    }

    return (
        <div className="fixed right-25 pb-4 bottom-20 rounded-2xl top-25 w-80 bg-[#171721] overflow-hidden border border-[#43434B] flex flex-col">
            {/* Header fijo */}
            <div className="p-6 pb-4 shrink-0">
                <div className="flex items-center gap-2 mb-4">
                    <Book className="w-6 h-6 text-[#ffffff70]" />
                    <h2 className="text-xl font-bold text-white">Materias</h2>
                    <span className="ml-auto text-sm text-[#ffffff50] bg-[#292932] px-2 py-1 rounded">
                        {filteredMaterias.length}
                    </span>
                </div>

                {/* Barra de búsqueda */}
                <div className="relative">
                    <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                        <Search className="w-4 h-4 text-[#ffffff50]" />
                    </div>
                    <input
                        type="text"
                        placeholder="Buscar materia..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-[#292932] text-white placeholder-[#ffffff30] text-sm pl-9 pr-9 py-2 rounded-lg border border-[#43434B] focus:outline-none focus:border-blue-500 transition-colors"
                    />
                    {searchTerm && (
                        <button
                            onClick={() => setSearchTerm('')}
                            className="absolute right-3 top-1/2 transform -translate-y-1/2 hover:text-[#ffffff70]"
                        >
                            <X className="w-4 h-4 text-[#ffffff50]" />
                        </button>
                    )}
                </div>
            </div>

            {/* Contenedor con scroll */}
            <div className="flex-1 overflow-y-auto px-6 pb-6">
                {filteredMaterias.length === 0 ? (
                    <div className="text-center text-[#ffffff50] mt-8">
                        <Search className="w-8 h-8 mx-auto mb-2 opacity-50" />
                        <p className="text-sm">No se encontraron materias</p>
                    </div>
                ) : (
                    <div className="space-y-2">
                        {filteredMaterias.map((materia) => {
                            const isExpanded = expandedSubjects.has(materia.id);

                            return (
                                <div key={materia.id} className="border border-[#43434B] rounded-lg overflow-hidden">
                                    {/* Header de la materia */}
                                    <button
                                        onClick={() => toggleSubject(materia.id)}
                                        className="w-full p-3 flex items-start gap-2 hover:bg-[#292932] transition-colors text-left"
                                    >
                                        <div className="mt-1">
                                            {isExpanded ? (
                                                <ChevronDown className="w-4 h-4 text-[#ffffff70]" />
                                            ) : (
                                                <ChevronRight className="w-4 h-4 text-[#ffffff70]" />
                                            )}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2">
                                                <span className="text-xs font-mono text-[#ffffff70] bg-[#292932] px-2 py-0.5 rounded">
                                                    {materia.id}
                                                </span>
                                                <span className="text-xs text-[#ffffff50]">
                                                    {materia.grupos.length} grupo{materia.grupos.length !== 1 ? 's' : ''}
                                                </span>
                                            </div>
                                            <p className="text-sm text-white mt-1 font-medium leading-tight">
                                                {materia.nombre}
                                            </p>
                                        </div>
                                    </button>

                                    {/* Lista de grupos */}
                                    {isExpanded && (
                                        <div className="bg-[#1c1c27] px-3 pb-3">
                                            {materia.grupos.map((grupo, idx) => {
                                                const isSelected = isGrupoSelected(grupo, materia.nombre, materia.id);
                                                const isHovered = isGrupoHovered(grupo, materia.nombre, materia.id);

                                                return (
                                                    <div
                                                        key={idx}
                                                        className="mt-2 border border-[#43434B] rounded overflow-hidden"
                                                        onMouseEnter={() => onGrupoHover(grupo, materia.nombre, materia.id)}
                                                        onMouseLeave={() => onGrupoHover(null, null, null)}
                                                    >
                                                        {/* Header del grupo */}
                                                        <button
                                                            onClick={() => onGrupoClick(grupo, materia.nombre, materia.id)}
                                                            className={`w-full p-2 flex items-center gap-2 transition-colors text-left ${
                                                                isSelected
                                                                    ? 'bg-blue-500/20 hover:bg-blue-500/30'
                                                                    : 'hover:bg-[#292932]'
                                                            }`}
                                                        >
                                                            <span className={`text-xs font-medium ${isSelected ? 'text-blue-400' : 'text-white'}`}>
                                                                Grupo {grupo.grupo}
                                                            </span>
                                                            <span className="ml-auto text-xs text-[#ffffff50]">
                                                                {grupo.horarios.length}
                                                            </span>
                                                        </button>

                                                        {/* Resumen rápido de horarios */}
                                                        <div className="px-2 py-2 text-xs text-[#ffffff50] space-y-1">
                                                            {grupo.horarios.slice(0, 3).map((horario, hIdx) => (
                                                                <div key={hIdx} className="text-[#ffffff40]">
                                                                    <span className="font-semibold text-[#ffffff60]">{horario.dia}</span> - {horario.salon}
                                                                </div>
                                                            ))}
                                                            {grupo.horarios.length > 3 && (
                                                                <div className="text-[#ffffff40]">+{grupo.horarios.length - 3} más</div>
                                                            )}
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}