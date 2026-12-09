'use client'
export default function TarjetaRegistros({registros}){

return(
    <section className="w-full">
    <table className="w-full border-collapse border border-gray-300">
        <thead>
            <tr className="bg-gray-200 text-black">
                <th className="border p-3">Id</th>
                <th className="border p-3">Kilometraje</th>
                <th className="border p-3">Descripción</th>
                <th className="border p-3">Costo</th>
                <th className="border p-3">Folio</th>
                <th className="border p-3">Fecha</th>
            </tr>
        </thead>

        <tbody>
            <tr className="text-center">
                <td className="border p-3">{registros.cve_servicios}</td>
                <td className="border p-3">{registros.kilometraje}</td>
                <td className="border p-3">{registros.descripcion}</td>
                <td className="border p-3">${registros.costo}</td>
                <td className="border p-3">{registros.folio}</td>
                <td className="border p-3">{registros.fecha}</td>
            </tr>
        </tbody>
    </table>
</section>  
)
}