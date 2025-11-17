"use client";

import React, { useEffect, useState } from "react";
import { Caso, EstadoCaso } from "../types/Caso";
import Button from './Button';

type Props = {
  open: boolean;
  initialData?: Caso | null;
  onClose: () => void;
  onSave: (data: Caso) => Promise<void> | void;
  isLoading: boolean;
};

export default function CasoModal({ open, initialData, onClose, onSave, isLoading }: Props) {
  // Campos controlados del formulario; se reinician cada vez que el modal abre
  const [form, setForm] = useState<Caso>({
    nombre: "",
    descripcion: "",
    estado: EstadoCaso.ABIERTO,
  });
  const { nombre, descripcion, estado } = form;
  const [errors, setErrors] = useState<{ nombre?: string; descripcion?: string }>({});

  useEffect(() => {
    if (open) {
      setForm({
        nombre: initialData?.nombre ?? "",
        descripcion: initialData?.descripcion ?? "",
        estado: initialData?.estado ?? EstadoCaso.ABIERTO,
      });
      setErrors({});
    }
  }, [open, initialData]);

  if (!open) return null;

  function validate() {
    const e: typeof errors = {};
    if (!nombre || nombre.trim().length < 3) e.nombre = "El nombre debe tener al menos 3 caracteres.";
    if (!descripcion || descripcion.trim().length < 5) e.descripcion = "La descripción debe tener al menos 5 caracteres.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!validate()) return;
    // onSave se delega al contenedor para decidir si crea o actualiza
    await onSave({ nombre: nombre.trim(), descripcion: descripcion.trim(), estado });
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/20 bg-opacity-50 backdrop-blur-sm z-50 p-4">
      <div className="bg-white dark:bg-slate-800 p-4 sm:p-6 rounded-xl shadow-2xl w-full max-w-md">
        <h2 className="text-xl sm:text-2xl font-bold mb-4 text-slate-900 dark:text-white">
          {initialData ? "Editar Caso" : "Nuevo Caso"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="font-semibold block mb-2 text-slate-700 dark:text-slate-300">Nombre</label>
            <input
              className={`border p-3 rounded-lg w-full bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${errors.nombre ? "border-red-400" : "border-slate-300"}`}
              placeholder="Nombre del caso"
              value={nombre}
              onChange={(e) => setForm({ ...form, nombre: e.target.value })}
              disabled={isLoading}
            />
            {errors.nombre && <p className="text-xs text-red-600 mt-1">{errors.nombre}</p>}
          </div>

          <div>
            <label className="font-semibold block mb-2 text-slate-700 dark:text-slate-300">Descripción</label>
            <textarea
              className={`border p-3 rounded-lg w-full bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none ${errors.descripcion ? "border-red-400" : "border-slate-300"}`}
              placeholder="Descripción del caso"
              rows={4}
              value={descripcion}
              onChange={(e) => setForm({ ...form, descripcion: e.target.value })}
              disabled={isLoading}
            />
            {errors.descripcion && <p className="text-xs text-red-600 mt-1">{errors.descripcion}</p>}
          </div>

          <div>
            <label className="font-semibold block mb-2 text-slate-700 dark:text-slate-300">Estado</label>
            <select
              className="border border-slate-300 dark:border-slate-600 p-3 rounded-lg w-full bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              value={estado}
              onChange={(e) => setForm({ ...form, estado: e.target.value as EstadoCaso })}
              disabled={isLoading}
            >
              <option value={EstadoCaso.ABIERTO}>Abierto</option>
              <option value={EstadoCaso.CERRADO}>Cerrado</option>
            </select>
          </div>

          <div className="flex flex-col sm:flex-row justify-end gap-2 sm:gap-3 mt-4">
            <Button type="button" variant="secondary" onClick={onClose} disabled={isLoading} className="w-full sm:w-auto">
              Cancelar
            </Button>

            <Button type="submit" variant="primary" disabled={isLoading} className="w-full sm:w-auto">
              {isLoading ? "Guardando..." : "Guardar"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
