"use client";

import { useState, useEffect } from "react";
import { Amplify } from "aws-amplify";
import outputs from "@/amplify_outputs.json";
import { generateClient } from "aws-amplify/data";
import type { Schema } from "@/amplify/data/resource";

import Swal from 'sweetalert2';
import 'sweetalert2/dist/sweetalert2.min.css';
import CasoModal from './CasoModal';
import CasosTable from './CasosTable';
import Button from './Button';
import { Caso, EstadoCaso } from "../types/Caso";


// Cliente DataStore generado por Amplify para ejecutar operaciones en el modelo Caso
const client = generateClient<Schema>();

export default function Casos() {
  const [casos, setCasos] = useState<Caso[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editData, setEditData] = useState<Caso | null>(null);

  const [isLoading, setIsLoading] = useState(false);
  const [loadingCasos, setLoadingCasos] = useState(true);

  useEffect(() => {
    // observeQuery escucha cambios en tiempo real y mantiene la tabla sincronizada
    setLoadingCasos(true);
    const sub = client.models.Caso.observeQuery().subscribe({
      next: (data) => {
        const items = data.items;
        const casos = items.map((item) => ({
          id: item.id!,
          nombre: item.nombre,
          descripcion: item.descripcion,
          estado: item.estado as EstadoCaso,
          createdAt: item.createdAt, 
        })).sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );;
        setCasos(casos);
        setLoadingCasos(false);
      },
      error: () => setLoadingCasos(false),
    });
    return () => sub.unsubscribe();
  }, []);

  

  function openCreateModal() {
    setEditData(null);
    setModalOpen(true);
  }

  function openEditModal(caso: Caso) {
    setEditData(caso);
    setModalOpen(true);
  }


  async function saveCaso(data?: Caso) {
    try {
      setIsLoading(true);
      if (editData) {
        // Si hay editData, se trata de una edición y se envía el id al update
        await client.models.Caso.update({
          id: editData.id!,
          nombre: data?.nombre ?? editData.nombre,
          descripcion: data?.descripcion ?? editData.descripcion,
          estado: data?.estado ?? editData.estado,
        });

        setModalOpen(false);
        await Swal.fire({
          title: '¡Caso actualizado!',
          text: 'El caso se ha actualizado correctamente.',
          icon: 'success',
          draggable: true,
          confirmButtonColor: 'var(--color-primary)',
        });
      } else {
        // En modo creación basta con enviar los campos requeridos
        await client.models.Caso.create({
          nombre: data!.nombre,
          descripcion: data!.descripcion,
          estado: data!.estado,
        });

        setModalOpen(false);
        await Swal.fire({
          title: '¡Caso creado!',
          text: 'El caso ha sido creado correctamente.',
          icon: 'success',
          draggable: true,
          confirmButtonColor: 'var(--color-primary)',
        });
      }
    } catch (error: any) {
      console.error(error);
      await Swal.fire({
        title: 'Error',
        text: error?.message ?? 'Ocurrió un error al guardar el caso.',
        icon: 'error',
        confirmButtonColor: 'var(--color-primary)',
      });
    } finally {
      setIsLoading(false);
    }
  }

  async function deleteCaso(id: string) {
    try {
      const result = await Swal.fire({
        title: '¿Estás seguro? ',
        text: 'No podrás recuperar este caso.',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: 'var(--color-primary)',
        cancelButtonColor: 'var(--color-danger)',
        confirmButtonText: 'Sí, eliminar',
        cancelButtonText: 'Cancelar',
      });

      if (result.isConfirmed) {
        // Amplify elimina por id y observeQuery quitará el registro del estado
        await client.models.Caso.delete({ id });
        await Swal.fire({
          title: '¡Eliminado!',
          text: 'El caso ha sido eliminado correctamente.',
          icon: 'success',
          confirmButtonColor: 'var(--color-primary)',
        });
      }
    } catch (error:  any) {
      console.error(error);
      await Swal.fire({
        title: 'Error',
        text: error?.message ?? 'No se pudo eliminar el caso.',
        icon: 'error',
        confirmButtonColor: 'var(--color-primary)',
      });
    }
  }


  return (
    <>
      

      <main className="max-w-7xl mx-auto  sm:px-6 py-6 sm:py-8">
        <div className="mb-4 sm:mb-6 flex gap-3 sm:gap-x-6 justify-end">
          <Button
            onClick={openCreateModal}
            disabled={isLoading}
            className="text-sm sm:text-base px-3 sm:px-5 py-2 sm:py-2"
          >
            + Agregar Caso
          </Button>
        </div>

        <CasosTable casos={casos} onEdit={openEditModal} onDelete={deleteCaso} isLoading={isLoading} isFetching={loadingCasos} />
      </main>

      <CasoModal
        open={modalOpen}
        initialData={editData}
        onClose={() => setModalOpen(false)}
        onSave={saveCaso}
        isLoading={isLoading}
      />
    </>
  );
}
