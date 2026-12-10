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
    <section className="w-full max-w-sm">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200 hover:shadow-xl transition-shadow mb-4">

                {/* Imagen del carro */}
                <div className="relative w-full h-56">
                    <Image
                        src={data.publicUrl}
                        fill
                        alt={`${carros.marca} ${carros.modelo}`}
                        className="object-cover"
                    />
                </div>

                {/* Información del carro */}
                <div className="p-5">

                    <h2 className="text-xl font-bold text-gray-800 mb-2">
                        {carros.marca} {carros.modelo}
                    </h2>

                    <div className="space-y-3 text-gray-600">

                        <div className="flex justify-between">
                            <span className="font-semibold">Año:</span>
                            <span>{carros.año}</span>
                        </div>

                        <div className="flex justify-between">
                            <span className="font-semibold">Matrícula:</span>
                            <span>{carros.matricula}</span>
                        </div>

                    </div>

                </div>
            </div>
        </section>  
)
}