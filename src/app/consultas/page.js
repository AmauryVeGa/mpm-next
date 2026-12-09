import TarjetaRegistros from "../components/tarjetaregistros"
import { createClient } from "../database/server";

export const instant = false;

async function getMantenimiento() {
const supabase = await createClient()

const { data: mantenimiento, error } = await supabase
.from('servicios')
.select('cve_servicios, kilometraje, descripcion, costo, folio, fecha');

if(error) {
    console.error('Error al obtener productos:', error.message);
    return[];
}
return mantenimiento
}
export default async function Consultas() {
  const info = await getMantenimiento();
  return (
    <div className="flex flex-col flex-1 items-center bg-zinc-50 dark:bg-neutral-800 font-sans">
      <h1 className="text-4xl text-yellow-400 font-bold p-4">Ultimos Servicios Registrados</h1>
      {info.map((pr)=>
        <TarjetaRegistros key={pr.cve_servicios+1} registros={pr}/>       
      )}
    </div>
  );
}