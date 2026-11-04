export default function Contactos() {
  return (
    <div className="flex flex-col flex-1 items-center bg-zinc-50 dark:bg-neutral-800 font-sans">
      <h1 className="text-4xl text-yellow-400 font-bold p-4">Contáctanos</h1>
      <h1 className="text-xl text-[#f1da93]">Estamos aquí para ayudarte con todas tus necesidades de transporte</h1>
      <div className="bg-[#f1da93] items-center justify-center flex flex-col mt-4 p-2 h-50 w-100 rounded-xl">
        <h1 className="text-xl text-black font-bold mt-2 ml-2">Ubicación</h1>
        <h1 className="text-xl text-black mt-2 ml-2">*Aquí irá un mapa*</h1>
        <h1 className="text-xl text-white mt-2 ml-2">222F+24, RANCHERIA, 86287 Anacleto Canabal 3ra Secc, Tab.</h1>
      </div>
      <div className="bg-[#f1da93] items-center justify-center flex flex-col mt-4 p-2 w-100 h-50 rounded-xl">  
        <h1 className="text-xl text-black font-bold mt-2 ml-2">Telefono</h1>
        <h1 className="text-xl text-black mt-2 ml-2">+52 (993) 123-4567</h1>
        <h1 className="text-xl text-white mt-2 ml-2">Lunes a Domingo: 7:00 AM - 10:00 PM</h1>
      </div>
      <div className="bg-[#f1da93] items-center justify-center flex flex-col mt-4 p-2 w-100 h-50 rounded-xl">  
        <h1 className="text-xl text-black font-bold mt-2 ml-2">Email</h1>
        <h1 className="text-xl text-black mt-2 ml-2">info@mpmtransportista.com</h1>
        <h1 className="text-xl text-white mt-2 ml-2">Respuesta en menos de 24 horas</h1>
      </div>
      <div className="bg-[#f1da93] items-center justify-center flex flex-col mt-4 p-2 w-100 h-50 rounded-xl">  
        <h1 className="text-xl text-black font-bold mt-2 ml-2">Horarios</h1>
        <h1 className="text-xl text-black mt-2 ml-2">Servicio 24/7</h1>
        <h1 className="text-xl text-white mt-2 ml-2">Reservas online disponibles todo el día.</h1>
      </div>
      <h1 className="text-4xl text-yellow-400 font-bold p-4">Nuestra Ubicación</h1>
      <h1 className="text-xl text-[#f1da93]">*Aquí irá un mapa*</h1>
    </div>
  );
}