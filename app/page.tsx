"use client";

import { useState, useEffect } from "react";
import { generateClient } from "aws-amplify/data";
import type { Schema } from "@/amplify/data/resource";
import { Authenticator } from "@aws-amplify/ui-react";
import "@aws-amplify/ui-react/styles.css";
import { Amplify } from "aws-amplify";
import outputs from '@/amplify_outputs.json';
Amplify.configure(outputs);

import Swal from 'sweetalert2';
import 'sweetalert2/dist/sweetalert2.min.css';

const client = generateClient<Schema>();

export default function CasosApp() {
  const [casos, setCasos] = useState<Array<Schema["Caso"]["type"]>>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editData, setEditData] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [estado, setEstado] = useState("abierto");

  useEffect(() => {
    const sub = client.models.Caso.observeQuery().subscribe({
      next: (data) => setCasos([...data.items]),
    });
    return () => sub.unsubscribe();
  }, []);

  function openCreateModal() {
    setEditData(null);
    setNombre("");
    setDescripcion("");
    setEstado("abierto");
    setModalOpen(true);
  }

  function openEditModal(caso: any) {
    setEditData(caso);
    setNombre(caso.nombre);
    setDescripcion(caso.descripcion);
    setEstado(caso.estado);
    setModalOpen(true);
  }

  async function saveCaso() {
    try {
      if (editData) {
        await client.models.Caso.update({
          id: editData.id,
          nombre,
          descripcion,
          estado,
        });

        setModalOpen(false);
        await Swal.fire({
          title: '¡Caso actualizado!',
          text: 'El caso se ha actualizado correctamente.',
          icon: 'success',
          draggable: true,
        });
      } else {
        await client.models.Caso.create({
          nombre,
          descripcion,
          estado,
        });

        setModalOpen(false);
        await Swal.fire({
          title: '¡Caso creado!',
          text: 'El caso ha sido creado correctamente.',
          icon: 'success',
          draggable: true,
        });
      }
    } catch (error: any) {
      console.error(error);
      await Swal.fire({
        title: 'Error',
        text: error?.message ?? 'Ocurrió un error al guardar el caso.',
        icon: 'error',
      });
    }
  }

  async function deleteCaso(id: string) {
    try {
      const result = await Swal.fire({
        title: '¿Estás seguro? ',
        text: 'No podrás recuperar este caso.',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Sí, eliminar',
        cancelButtonText: 'Cancelar',
      });

      if (result.isConfirmed) {
        await client.models.Caso.delete({ id });
        await Swal.fire({
          title: '¡Eliminado!',
          text: 'El caso ha sido eliminado correctamente.',
          icon: 'success',
        });
      }
    } catch (error: any) {
      console.error(error);
      await Swal.fire({
        title: 'Error',
        text: error?.message ?? 'No se pudo eliminar el caso.',
        icon: 'error',
      });
    }
  }

  const filteredCasos = casos.filter(
    (caso) =>
      caso.nombre?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      caso.descripcion?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Authenticator>
      {({ user, signOut }) => (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
          {/* HEADER */}
          <header className="sticky top-0 z-50 bg-white dark:bg-slate-900 shadow-md">
            <div className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Gestión de Casos</h1>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Administre sus casos de trabajo</p>
              </div>

              <div className="flex gap-3">
                

                <button
                  className="bg-red-500 hover:bg-red-600 active:bg-red-700 text-white px-5 py-2 rounded-lg font-medium transition-all duration-200 shadow-sm hover:shadow-md"
                  onClick={signOut}
                >
                  Cerrar Sesión
                </button>
              </div>
            </div>
          </header>

          {/* CONTENT */}
          <main className="max-w-7xl mx-auto px-6 py-8">
            {/* SEARCH BAR */}
            <div className="mb-6 flex gap-x-6 justify-end">
             
              <button
                  className="bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white px-5 py-2 rounded-lg font-medium transition-all duration-200 shadow-sm hover:shadow-md"
                  onClick={openCreateModal}
                >
                  + Agregar Caso
                </button>
            </div>

            {/* TABLA */}
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg overflow-hidden">
              {filteredCasos.length === 0 ? (
                <div className="p-12 text-center">
                  <p className="text-slate-500 dark:text-slate-400 text-lg">No hay casos disponibles</p>
                </div>
              ) : (
                <table className="w-full">
                  <thead>
                    <tr className="bg-slate-100 dark:bg-slate-700 border-b border-slate-200 dark:border-slate-600">
                      <th className="px-6 py-4 text-left font-semibold text-slate-900 dark:text-white">Nombre</th>
                      <th className="px-6 py-4 text-left font-semibold text-slate-900 dark:text-white">Estado</th>
                      <th className="px-6 py-4 text-left font-semibold text-slate-900 dark:text-white">Descripción</th>
                      <th className="px-6 py-4 text-center font-semibold text-slate-900 dark:text-white">Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredCasos.map((caso) => (
                      <tr key={caso.id} className="border-b border-slate-200 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                        <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">{caso.nombre}</td>
                        <td className="px-6 py-4">
                          <span
                            className={`px-3 py-1 rounded-full text-sm font-semibold ${
                              caso.estado === "abierto"
                                ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                                : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
                            }`}
                          >
                            {caso.estado}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-slate-700 dark:text-slate-300 max-w-xs truncate">{caso.descripcion}</td>
                        <td className="px-6 py-4 flex gap-2 justify-center">
                          <button
                            className="bg-blue-500 hover:bg-blue-600 active:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
                            onClick={() => openEditModal(caso)}
                          >
                            Editar
                          </button>

                          <button
                            className="bg-red-500 hover:bg-red-600 active:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
                            onClick={() => deleteCaso(caso.id)}
                          >
                            Eliminar
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </main>

          {/* MODAL */}
          {modalOpen && (
            <div className="fixed inset-0 flex items-center justify-center bg-black/20 bg-opacity-50 backdrop-blur-sm z-50">
              <div className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-2xl w-full max-w-md">
                <h2 className="text-2xl font-bold mb-6 text-slate-900 dark:text-white">
                  {editData ? "✏️ Editar Caso" : "➕ Nuevo Caso"}
                </h2>

                <div className="space-y-5">
                  <div>
                    <label className="font-semibold block mb-2 text-slate-700 dark:text-slate-300">Nombre</label>
                    <input
                      className="border border-slate-300 dark:border-slate-600 p-3 rounded-lg w-full bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      placeholder="Nombre del caso"
                      value={nombre}
                      onChange={(e) => setNombre(e.target.value)}
                    />
                  </div>

                  <div>
                    <label className="font-semibold block mb-2 text-slate-700 dark:text-slate-300">Descripción</label>
                    <textarea
                      className="border border-slate-300 dark:border-slate-600 p-3 rounded-lg w-full bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                      placeholder="Descripción del caso"
                      rows={4}
                      value={descripcion}
                      onChange={(e) => setDescripcion(e.target.value)}
                    />
                  </div>

                  <div>
                    <label className="font-semibold block mb-2 text-slate-700 dark:text-slate-300">Estado</label>
                    <select
                      className="border border-slate-300 dark:border-slate-600 p-3 rounded-lg w-full bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      value={estado}
                      onChange={(e) => setEstado(e.target.value)}
                    >
                      <option value="abierto">Abierto</option>
                      <option value="cerrado">Cerrado</option>
                    </select>
                  </div>
                </div>

                <div className="flex justify-end gap-3 mt-7">
                  <button
                    className="bg-slate-300 hover:bg-slate-400 active:bg-slate-500 text-slate-900 px-5 py-2 rounded-lg font-medium transition-all duration-200"
                    onClick={() => setModalOpen(false)}
                  >
                    Cancelar
                  </button>
                  <button
                    className="bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white px-5 py-2 rounded-lg font-medium transition-all duration-200 shadow-sm hover:shadow-md"
                    onClick={saveCaso}
                  >
                    Guardar
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </Authenticator>
  );
}
