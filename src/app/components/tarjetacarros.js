'use client'
import { createClient } from '../database/client';
import Image from "next/image"
export default function TarjetaCarros({carros}){
const supabase = createClient();

const { data } = supabase.storage
    .from('imagenes')
    .getPublicUrl(carros.imagen);
    console.log(data.publicUrl);

return(
    <section className="w-full">
    <table className="w-full border-collapse border border-gray-300">
        <thead>
            <tr className="bg-gray-200 text-black">
                <th className="border p-3">Imagen</th>
                <th className="border p-3">Marca</th>
                <th className="border p-3">Modelo</th>
                <th className="border p-3">Año</th>
                <th className="border p-3">Matricula</th>
            </tr>
        </thead>

        <tbody>
            <tr className="text-center">
                <td><Image
                src={data.publicUrl}
                width={300}
                height={300}
                alt="Product"/></td> 
                <td className="border p-3">{carros.marca}</td>
                <td className="border p-3">{carros.modelo}</td>
                <td className="border p-3">{carros.año}</td>
                <td className="border p-3">{carros.matricula}</td>
            </tr>
        </tbody>
    </table>
</section>  
)
}