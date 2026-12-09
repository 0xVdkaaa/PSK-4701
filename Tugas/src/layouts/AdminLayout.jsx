import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
// ... import lain (kayak Header/Footer kalau ada)

export default function AdminLayout() { // <-- { children } nya dihapus
    // HP: sidebar disembunyikan, dibuka lewat tombol hamburger di bar atas.
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="flex min-h-screen bg-gray-100">
            {/* Overlay gelap saat drawer terbuka di HP */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-30 lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}
            <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
            {/* min-w-0 penting: tanpa ini tabel lebar bisa memaksa halaman
                ikut melebar di HP walau tabelnya sudah overflow-x-auto. */}
            <div className="flex-1 flex flex-col min-w-0">
                {/* Bar atas khusus HP */}
                <header className="lg:hidden sticky top-0 z-20 bg-white border-b flex items-center gap-3 px-4 py-3">
                    <button
                        type="button"
                        onClick={() => setSidebarOpen(true)}
                        aria-label="Buka menu"
                        className="text-2xl leading-none px-2 py-1 rounded hover:bg-gray-100"
                    >
                        &#9776;
                    </button>
                    <span className="font-extrabold text-blue-600 text-lg">Admin<span className="text-gray-900">Panel</span></span>
                </header>
                <main className="flex-1 p-4 sm:p-6 min-w-0">
                    <Outlet /> {/* <-- children diganti jadi Outlet */}
                </main>
            </div>
        </div>
    );
}
