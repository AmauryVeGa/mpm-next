'use client'
import { useState } from 'react';
import { iniciarSesion } from '../actions/Auth';
import Image from "next/image";
import camioneta from "./Camioneta.jpg";

export default function Login() {
  const [email,setEmail] = useState("")
    const [contraseña,setContraseña] = useState("")

    const handleSubmit = async (e) => {
        e.preventDefault();
        const nuevoMensaje = {
        email,
        contraseña
    };
    await iniciarSesion(email,contraseña)
    localStorage.setItem('Mensaje',JSON.stringify(nuevoMensaje));
    console.log('DATOS GUARDADOS EN LOCALSTORAGE:', nuevoMensaje);

    setEmail('');
    setContraseña('');
    }
  return (
    <div className="flex flex-col flex-1 justify-center items-center font-sans">
      <form onSubmit={handleSubmit} className='space-y-8'>
      <Image
        src={camioneta}
        alt="Camioneta"
        fill
        priority
        className="object-cover -z-10"
      />
      <div className="backdrop-blur-sm flex flex-col items-center justify-center w-120 h-90">
        <h1 className="text-4xl text-black font-bold p-1">Iniciar Sesión</h1>
        <h1 className="text-sm text-black p-1">MPM Socios Transportistas</h1>
        <input className="bg-white text-black p-1 mt-1 mb-1" type="email" value={(email)} onChange={e =>setEmail(e.target.value)} placeholder="Correo"/>
        <input className="bg-white text-black p-1 mt-1 mb-1" type="password" value={(contraseña)} onChange={e =>setContraseña(e.target.value)} placeholder="Contraseña"/>
        <button type="submit" className="p-1 mt-1 mb-1 text-black bg-[#f8c532] rounded-sm border hover:bg-black hover:text-[#f8c532]">Ingresar</button>
      </div>
      </form>
    </div>
  );
}