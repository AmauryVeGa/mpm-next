import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import "@fortawesome/fontawesome-free/css/all.min.css";
import BotonLogout from './components/logout'
import RegistrarSW from "./components/swcomponent";
import { createClient } from "./database/server";

export const instant = false;

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "MPM Services",
  description: "Sistema de MPM Services",
  manifest: "/manifest.json",
};

export default async function RootLayout({ children }) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full">
        <header className="flex flex-col items-center bg-[#f1da93] text-black">
          <Link href='/' className="text-2xl font-bold border-b bg-[#f8c532] p-4">MPM Services</Link>
          <p></p>
          {user ? (
            <>
          <Link href='/consultas' className="text-base border-b p-4"><i className="fa-solid fa-database"></i> Registros</Link>
          <p></p>
          <Link href='/registros' className="text-base border-b p-4"><i className="fa-solid fa-wrench"></i> Mantenimientos</Link>
          <p></p>
          <Link href='/servicios' className="text-base border-b p-4"><i className="fa-solid fa-dollar"></i> Rentas</Link>
          <p></p>
          <BotonLogout />
          </>
           ) : (
            <>
          <Link href='/contactos' className="text-base border-b p-4"><i className="fa-solid fa-address-book"></i> Contacto</Link>
          <p></p>
          <Link href='/login' className="text-base border-b p-4"><i className="fa-solid fa-arrow-right"></i> Iniciar Sesión</Link>
          </>)}                   
        </header>
        <RegistrarSW/>
        {children}
      </body>
    </html>
  );
}
