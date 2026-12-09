import TarjetaCarros from "./components/tarjetacarros"
import { createClient } from "./database/server";

export const instant = false;

async function getCarros() {
const supabase = await createClient()

const { data: carros, error } = await supabase
.from('registros')
.select('marca, modelo, año, matricula, imagen');

if(error) {
    console.error('Error al obtener productos:', error.message);
    return[];
}
return carros
}
export default async function Home() {
    const info = await getCarros();
  return (
    <div className="flex flex-col flex-1 items-center bg-zinc-50 dark:bg-neutral-800 font-sans">
      <h1 className="text-4xl text-yellow-400 font-bold p-4">Unidades en Renta</h1>
      {info.map((pr)=>
        <TarjetaCarros key={pr.cve_registros+1} carros={pr}/>       
      )}
    </div>
  );
}