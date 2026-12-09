'use client'

import { cerrarSesion } from '../actions/Auth'

export default function BotonLogout() {

    const handleLogout = async () => {
        await cerrarSesion()
    }

    return (
        <button
            onClick={handleLogout}
            className="text-base border-b p-4"><i className="fa-solid fa-arrow-left"></i>
            Cerrar sesión
        </button>
    )
}
