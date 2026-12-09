export default function Contactos() {
  return (
    <div className="flex flex-col flex-1 items-center bg-zinc-50 dark:bg-neutral-800 font-sans">
      <h1 className="text-4xl text-yellow-400 font-bold p-4">Contáctanos</h1>
      <h1 className="text-xl text-[#f1da93]">Estamos aquí para ayudarte con todas tus necesidades de transporte</h1>
      <div className="bg-[#f1da93] items-center justify-center flex flex-col mt-4 p-2 h-50 w-100 rounded-xl">
        <h1 className="text-xl text-black font-bold mt-2 ml-2">Ubicación</h1>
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
      <div className="mt-4 mb-8 w-full max-w-3xl px-4">
      <iframe
        title="Ubicación de MPM Transportista"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1612.5717844369317!2d-92.97808165329889!3d18.000009057655475!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85edd70012400ff7%3A0x830908330733984a!2sMPM%20Service!5e0!3m2!1ses!2smx!4v1753974813791!5m2!1ses!2smx"
        width="100%"
        height="400"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="rounded-xl shadow-lg">
      </iframe>
</div>
    </div>
  );
}