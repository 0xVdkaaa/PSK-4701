import { Link, useNavigate } from 'react-router-dom';
import { showToast } from '../utils/toastHelper';
import { getCurrentUser, hasPermission } from '../utils/permissions';
import Button from './Button';

export default function Sidebar({ open = false, onClose = () => {} }) {
    const navigate = useNavigate();
    // TUGAS 9 - Menu sidebar disesuaikan dengan permission user yang login
    const currentUser = getCurrentUser();

    const handleLogout = () => {
        localStorage.removeItem('user');
        localStorage.removeItem('psk_token');
        showToast.success('Berhasil logout!');
        navigate('/');
    };

    // Daftar menu beserta permission yang dibutuhkan untuk melihatnya
    const menus = [
        { to: '/admin/dashboard', label: 'Dashboard', permission: null },
        { to: '/admin/mahasiswa', label: 'Data Mahasiswa', permission: 'mahasiswa.view' },
        { to: '/admin/dosen', label: 'Data Dosen', permission: 'dosen.view' },
        { to: '/admin/matkul', label: 'Mata Kuliah', permission: 'matkul.view' },
        { to: '/admin/kelas', label: 'Kelas', permission: 'kelas.view' },
        { to: '/admin/user', label: 'Manajemen User', permission: 'user.view' },
    ];

    return (
        // HP: sidebar jadi drawer yang bisa dibuka/tutup (tombol hamburger
        // di AdminLayout). Desktop (lg ke atas): sidebar tetap di tempat.
        <div className={`fixed inset-y-0 left-0 z-40 w-64 shrink-0 bg-gray-900 text-white flex flex-col h-screen shadow-xl transition-transform duration-200 lg:static lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}>
            {/* Header Sidebar */}
            <div className="p-6 flex items-center justify-between border-b border-gray-700">
                <h2 className="text-2xl font-extrabold text-blue-400">Admin<span className="text-white">Panel</span></h2>
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Tutup menu"
                    className="lg:hidden text-gray-300 hover:text-white text-2xl leading-none px-2"
                >
                    &times;
                </button>
            </div>

            {/* Info user yang login + role-nya (Tugas 9) */}
            {currentUser && (
                <div className="px-6 py-4 border-b border-gray-700">
                    <p className="font-semibold">{currentUser.name}</p>
                    <p className="text-xs text-gray-400">{currentUser.email}</p>
                    <span className="inline-block mt-2 px-2 py-0.5 rounded bg-blue-600 text-xs font-semibold">
                        Role: {currentUser.role ?? 'Belum diatur'}
                    </span>
                </div>
            )}

            {/* Menu Navigasi - hanya menu yang permission-nya dimiliki user */}
            <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
                {menus
                    .filter((menu) => !menu.permission || hasPermission(currentUser, menu.permission))
                    .map((menu) => (
                        <Link
                            key={menu.to}
                            to={menu.to}
                            onClick={onClose}
                            className="block py-3 px-4 rounded-lg transition duration-200 hover:bg-blue-600 hover:text-white font-medium"
                        >
                            {menu.label}
                        </Link>
                    ))}
            </nav>

            {/* Tombol Logout di Bawah */}
            <div className="p-4 border-t border-gray-700">
                <Button 
                    onClick={handleLogout} 
                    className="w-full bg-red-600 hover:bg-red-700 py-2.5 font-bold rounded-lg transition duration-200"
                >
                    Logout
                </Button>
            </div>
        </div>
    );
}