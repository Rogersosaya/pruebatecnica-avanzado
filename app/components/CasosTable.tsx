"use client";

import React from "react";
import { Caso, EstadoCaso } from "../types/Caso";
import Button from './Button';

type Props = {
  casos: Caso[];
  onEdit: (caso: Caso) => void;
  onDelete: (id: string) => void;
  isLoading: boolean;
  isFetching?: boolean;
};

export default function CasosTable({ casos, onEdit, onDelete, isLoading, isFetching }: Props) {
  // La tabla muestra tres estados: cargando, vacío o listado
  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg overflow-hidden">
      {isFetching ? (
        <div className="p-6 sm:p-12 text-center">
          <p className="text-slate-500 dark:text-slate-400 text-base sm:text-lg">Cargando casos...</p>
        </div>
      ) : casos.length === 0 ? (
        <div className="p-6 sm:p-12 text-center">
          <p className="text-slate-500 dark:text-slate-400 text-base sm:text-lg">No hay casos disponibles</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-max">
            <thead>
              <tr className="bg-slate-100 dark:bg-slate-700 border-b border-slate-200 dark:border-slate-600 sticky top-0">
                <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-xs sm:text-sm font-semibold text-slate-900 dark:text-white whitespace-nowrap">Nombre</th>
                <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-xs sm:text-sm font-semibold text-slate-900 dark:text-white whitespace-nowrap">Estado</th>
                <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-xs sm:text-sm font-semibold text-slate-900 dark:text-white whitespace-nowrap hidden md:table-cell">Descripción</th>
                <th className="px-3 sm:px-6 py-3 sm:py-4 text-center text-xs sm:text-sm font-semibold text-slate-900 dark:text-white whitespace-nowrap">Acciones</th>
              </tr>
            </thead>
            <tbody>
            {casos.map((caso) => (
              <tr key={caso.id} className="border-b border-slate-200 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                <td className="px-3 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm font-medium text-slate-900 dark:text-white">{caso.nombre}</td>
                <td className="px-3 sm:px-6 py-3 sm:py-4">
                  <span
                    className={`px-2 sm:px-3 py-1 rounded-full text-xs font-semibold ${
                      caso.estado === EstadoCaso.ABIERTO
                        ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                        : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
                    }`}
                  >
                    {caso.estado}
                  </span>
                </td>
                <td className="px-3 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm text-slate-700 dark:text-slate-300 max-w-xs truncate hidden md:table-cell">{caso.descripcion}</td>
                <td className="px-3 sm:px-6 py-3 sm:py-4 flex gap-1 sm:gap-2 justify-center flex-wrap">
                  <Button onClick={() => onEdit(caso)} disabled={isLoading} className="text-xs sm:text-sm px-2 sm:px-4 py-1 sm:py-2">
                    Editar
                  </Button>

                  <Button variant="danger" onClick={() => onDelete(caso.id!)} disabled={isLoading} className="text-xs sm:text-sm px-2 sm:px-4 py-1 sm:py-2">
                    Eliminar
                  </Button>
                </td>
              </tr>
            ))}
            </tbody>
        </table>
        </div>
      )}
    </div>
  );
}
