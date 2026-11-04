export default function Servicios() {
  return (
    <div className="flex flex-col flex-1 items-center bg-zinc-50 dark:bg-neutral-800 font-sans">
      <h1 className="text-4xl text-yellow-400 font-bold p-4">Clientes</h1>
      <div className="bg-white flex flex-col mt-2 p-4 w-120">
        <h1 className="text-xl text-black font-bold mt-2 ml-2">Registro de Clientes</h1>
        <input className="bg-white text-black mr-2 mt-2 ml-2 border p-1" type="text" placeholder="Nombre"/>
        <input className="bg-white text-black mr-2 mt-2 ml-2 border p-1" type="text" placeholder="Razón Social"/>
      </div>
      <h1 className="text-4xl text-yellow-400 font-bold p-4">Servicios</h1>
      <div className="bg-white flex flex-col mt-2 p-4 w-120">  
        <h1 className="text-xl text-black font-bold mt-2 ml-2">Registro de Servicios</h1>
        <input className="bg-white text-black mr-2 mt-2 ml-2 border p-1" type="text" placeholder="Nombre del Servicio"/>
      </div>
      <h1 className="text-4xl text-yellow-400 font-bold p-4">Unidades</h1>
      <div className="bg-white flex flex-col mt-2 p-4 w-120">  
        <h1 className="text-xl text-black font-bold mt-2 ml-2">Registro de Unidades</h1>
        <input className="bg-white text-black mr-2 mt-2 ml-2 border p-1" type="text" placeholder="TE"/>
        <input className="bg-white text-black mr-2 mt-2 ml-2 border p-1" type="text" placeholder="Marca"/>
        <input className="bg-white text-black mr-2 mt-2 ml-2 border p-1" type="text" placeholder="Modelo"/>
        <input className="bg-white text-black mr-2 mt-2 ml-2 border p-1" type="Date"/>
        <input className="bg-white text-black mr-2 mt-2 ml-2 border p-1" type="text" placeholder="Matricula"/>
        <input className="bg-white text-black mr-2 mt-2 ml-2 border p-1" type="text" placeholder="Dueño"/>
        <button type="submit" 
          className="text-black bg-[#f8c532] p-1 mt-4 mr-30 ml-30 rounded-sm
          border hover:bg-black hover:text-[#f8c532]">
            Registrar
        </button>
      </div>  
    </div>
  );
}