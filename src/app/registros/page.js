export default function Registros() {
  return (
    <div className="flex flex-col flex-1 items-center bg-zinc-50 dark:bg-neutral-800 font-sans">
      <h1 className="text-4xl text-yellow-400 font-bold p-4">Registro de Mantenimientos</h1>
      <div className="bg-white flex flex-col mt-2 w-250 h-190">
        <h1 className="text-xl text-black font-bold mt-2 ml-2">Numero Economico</h1>
        <input className="bg-white text-black mr-2 mt-2 ml-2 border p-1" type="text" placeholder="Unidad"/>
        <h1 className="text-xl text-black font-bold mt-2 ml-2">Dueño</h1>
        <input className="bg-white text-black mr-2 mt-2 ml-2 border p-1" type="text" placeholder="Dueño"/>
        <h1 className="text-xl text-black font-bold mt-2 ml-2">Kilometraje</h1>
        <input className="bg-white text-black mr-2 mt-2 ml-2 border p-1" type="text" placeholder="Kilometraje Actual"/>
        <h1 className="text-xl text-black font-bold mt-2 ml-2">Cliente</h1>
        <input className="bg-white text-black mr-2 mt-2 ml-2 border p-1" type="text" placeholder="Cliente"/>
        <h1 className="text-xl text-black font-bold mt-2 ml-2">Refacciones</h1>
        <input className="bg-white text-black mr-2 mt-2 ml-2 border p-1" type="text" placeholder="Refacción"/>
        <h1 className="text-xl text-black font-bold mt-2 ml-2">Descripción</h1>
        <input className="bg-white text-black mr-2 mt-2 ml-2 border p-1" type="text" placeholder="Descripción del Servicio"/>
        <h1 className="text-xl text-black font-bold mt-2 ml-2">Costo</h1>
        <input className="bg-white text-black mr-2 mt-2 ml-2 border p-1" type="text" placeholder="Costo"/>
        <h1 className="text-xl text-black font-bold mt-2 ml-2">Folio</h1>
        <input className="bg-white text-black mr-2 mt-2 ml-2 border p-1" type="text" placeholder="Folio de Factura"/>
        <h1 className="text-xl text-black font-bold mt-2 ml-2">Fecha</h1>
        <input className="bg-white text-black mr-2 mt-2 ml-2 border p-1" type="Date"/>
        <button type="submit" 
          className="text-black bg-[#f8c532] p-1 mr-100 ml-100 mt-4 rounded-sm
          border hover:bg-black hover:text-[#f8c532]">
            Registrar
        </button>
      </div>
    </div>
  );
}