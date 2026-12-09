'use client'
import { createClient } from '../database/client';
import { useState } from 'react';
export default function Servicios() {
  const supabase = createClient();

  const [cliente,setCliente] = useState("")
  const [razon,setRazon] = useState("")
  const [te,setTe] = useState("")
  const [marca,setMarca] = useState("")
  const [modelo,setModelo] = useState("")
  const [año,setAño] = useState("")
  const [matricula,setMatricula] = useState("")
  const [dueño,setDueño] = useState("")
  const [imagen,setImagen] = useState(null)

  const handleSubmit = async (e) => {
        e.preventDefault();
        const formulario = e.currentTarget;
        try {
          let rutaImagen = null;
            // 1. Subir imagen a Supabase Storage
            if (imagen) {
                const nombreArchivo = `${Date.now()}-${imagen.name.replace(/[^a-zA-Z0-9._-]/g, '-')}`;
                const { data: archivo, error: errorImagen } =
                    await supabase.storage
                        .from('imagenes')
                        .upload(nombreArchivo, imagen);
                if (errorImagen) {
                    throw errorImagen;
                }
                rutaImagen = archivo.path;
            }
        const nuevoMensaje = {
        cliente,
        razon,
        te,
        marca,
        modelo,
        año,
        matricula,
        dueño,
        imagen: rutaImagen
    };
     const { data, error } = await supabase
                .from('registros')
                .insert([nuevoMensaje])
                .select();

              if (error) {
                if (rutaImagen) {
                    await supabase.storage
                        .from('imagenes')
                        .remove([rutaImagen]);
                }
                console.error('ERROR DE SUPABASE:', error);
                alert('Error al registrar: ' + error.message);
                return;
              }

            console.log('REGISTRO GUARDADO:', data);

            alert('¡Registrado Correctamente!')

            setCliente('');
            setRazon('');
            setTe('');
            setMarca('');
            setModelo('');
            setAño('');
            setMatricula('');
            setDueño('');
            setImagen(null);
            formulario.reset();

        } catch (error) {
            console.error('ERROR:', error);
            alert('No se pudo Registrar: ' + error.message);

        }
    }
  return (
    <div className="flex flex-col flex-1 items-center bg-zinc-50 dark:bg-neutral-800 font-sans">
      <form onSubmit={handleSubmit} className='space-y-8'>
      <h1 className="text-4xl text-yellow-400 font-bold p-4">Renta de Vehículo</h1>
      <div className="bg-white flex flex-col mt-2 p-4 w-120">
        <h1 className="text-xl text-black font-bold mt-2 ml-2">Datos del Cliente</h1>
        <input className="bg-white text-black mr-2 mt-2 ml-2 border p-1" type="text" value={(cliente)} onChange={e =>setCliente(e.target.value)} placeholder="Nombre"/>
        <input className="bg-white text-black mr-2 mt-2 ml-2 border p-1" type="text" value={(razon)} onChange={e =>setRazon(e.target.value)} placeholder="Razón Social"/>
      </div>
      <div className="bg-white flex flex-col mt-2 p-4 w-120">  
        <h1 className="text-xl text-black font-bold mt-2 ml-2">Datos de las Unidades</h1>
        <input className="bg-white text-black mr-2 mt-2 ml-2 border p-1" type="text" value={(te)} onChange={e =>setTe(e.target.value)} placeholder="TE"/>
        <input className="bg-white text-black mr-2 mt-2 ml-2 border p-1" type="text" value={(marca)} onChange={e =>setMarca(e.target.value)} placeholder="Marca"/>
        <input className="bg-white text-black mr-2 mt-2 ml-2 border p-1" type="text" value={(modelo)} onChange={e =>setModelo(e.target.value)} placeholder="Modelo"/>
        <input className="bg-white text-black mr-2 mt-2 ml-2 border p-1" type="Date" value={(año)} onChange={e =>setAño(e.target.value)} />
        <input className="bg-white text-black mr-2 mt-2 ml-2 border p-1" type="text" value={(matricula)} onChange={e =>setMatricula(e.target.value)} placeholder="Matricula"/>
        <input className="bg-white text-black mr-2 mt-2 ml-2 border p-1" type="text" value={(dueño)} onChange={e =>setDueño(e.target.value)} placeholder="Dueño"/>
        <input className="bg-white text-black mr-2 mt-2 ml-2 border p-1" type="file" accept="image/*" onChange={e => setImagen(e.target.files[0] || null)}/>
        <button type="submit" 
          className="text-black bg-[#f8c532] p-1 mt-4 mr-30 ml-30 rounded-sm
          border hover:bg-black hover:text-[#f8c532]">
            Registrar
        </button>
      </div>
      </form>  
    </div>
  );
}