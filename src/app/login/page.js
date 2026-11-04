import Image from "next/image";
import camioneta from "./Camioneta.jpg";
import Link from "next/link";

export default function Login() {
  return (
    <div className="flex flex-col flex-1 justify-center items-center font-sans">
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
        <input className="bg-white text-black p-1 mt-1 mb-1" type="email" placeholder="Correo"/>
        <input className="bg-white text-black p-1 mt-1 mb-1" type="password" placeholder="Contraseña"/>
        <Link href="/" className="p-1 mt-1 mb-1 text-black bg-[#f8c532] rounded-sm border hover:bg-black hover:text-[#f8c532]">Ingresar</Link>
        <Link href="/contrasena" className="p-1 text-blue-600 hover:text-blue-300">¿Haz olvidado la contraseña?</Link>
      </div>
    </div>
  );
}