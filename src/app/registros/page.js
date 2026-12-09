'use client'
import { createClient } from '../database/client';
import { useState } from 'react';
export default function Registros() {
  const supabase = createClient();

  const [kilometraje,setKilometraje] = useState("")
  const [descripcion,setDescripcion] = useState("")
  const [costo,setCosto] = useState("")
  const [folio,setFolio] = useState("")
  const [fecha,setFecha] = useState("")

  const handleSubmit = async (e) => {
        e.preventDefault();
        const formulario = e.currentTarget;
        try {
        const nuevoMensaje = {
        kilometraje,
        descripcion,  
        costo,
        folio,
        fecha
    };
     const { data, error } = await supabase
                .from('servicios')
                .insert([nuevoMensaje])
                .select();

              if (error) {
                console.error('ERROR DE SUPABASE:', error);
                alert('Error al registrar: ' + error.message);
                return;
              }

            console.log('REGISTRO GUARDADO:', data);

            alert('¡Registrado Correctamente!')

            setKilometraje('');
            setDescripcion('');
            setCosto('');
            setFolio('');
            setFecha('');
            formulario.reset();

        } catch (error) {
            console.error('ERROR:', error);
            alert('No se pudo Registrar: ' + error.message);

        }
    }
  return (
    <div className="flex flex-col flex-1 items-center bg-zinc-50 dark:bg-neutral-800 font-sans">
      <form onSubmit={handleSubmit} className='space-y-8'>
      <h1 className="text-4xl text-yellow-400 font-bold p-4">Registro de Mantenimientos</h1>
      <div className="bg-white flex flex-col mt-2 w-250 h-115">
        <h1 className="text-xl text-black font-bold mt-2 ml-2">Kilometraje del Vehículo</h1>
        <input className="bg-white text-black mr-2 mt-2 ml-2 border p-1" type="text" value={(kilometraje)} onChange={e =>setKilometraje(e.target.value)} placeholder="Kilometraje Actual"/>
        <h1 className="text-xl text-black font-bold mt-2 ml-2">Descripción del Servicio</h1>
        <input className="bg-white text-black mr-2 mt-2 ml-2 border p-1" type="text" value={(descripcion)} onChange={e =>setDescripcion(e.target.value)} placeholder="Descripción del Servicio"/>
        <h1 className="text-xl text-black font-bold mt-2 ml-2">Costo</h1>
        <input className="bg-white text-black mr-2 mt-2 ml-2 border p-1" type="text" value={(costo)} onChange={e =>setCosto(e.target.value)} placeholder="Costo"/>
        <h1 className="text-xl text-black font-bold mt-2 ml-2">Folio</h1>
        <input className="bg-white text-black mr-2 mt-2 ml-2 border p-1" type="text" value={(folio)} onChange={e =>setFolio(e.target.value)} placeholder="Folio de Factura"/>
        <h1 className="text-xl text-black font-bold mt-2 ml-2">Fecha del Servicio</h1>
        <input className="bg-white text-black mr-2 mt-2 ml-2 border p-1" type="Date" value={(fecha)} onChange={e =>setFecha(e.target.value)}/>
        <button type="submit" className="text-black 
        bg-[#f8c532] p-1 mr-100 ml-100 mt-4 rounded-sm 
        border hover:bg-black hover:text-[#f8c532]">
            Registrar
        </button>
      </div>
      </form>
    </div>
  );
}