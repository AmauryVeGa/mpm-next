export default function Consultas() {
  return (
    <div className="flex flex-col flex-1 items-center bg-zinc-50 dark:bg-neutral-800 font-sans">
      <h1 className="text-4xl text-yellow-400 font-bold p-4">Ultimos Servicios Registrados</h1>
      <h1 className="text-xl text-white self-start ml-50">Buscar: <input className="bg-white text-black" type="text"/></h1>
      <h1 className="text-xl text-[#f1da93] p-4">*Aquí irán los registros de la bd*</h1>
    </div>
  );
}