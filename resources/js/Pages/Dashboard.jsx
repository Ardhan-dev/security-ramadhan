import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, usePage, Link } from '@inertiajs/react';

const roleConfig = {
    admin_utama: {
        title: 'Dashboard Ketua RT',
        links: [
            { href: route('admin.users.index'), label: 'Kelola User', color: 'bg-blue-500' },
            { href: route('admin.data-security.index'), label: 'Data Security', color: 'bg-teal-500' },
            { href: route('admin.master-pos.index'), label: 'Master Pos', color: 'bg-cyan-500' },
            { href: route('admin.pengumuman.index'), label: 'Pengumuman', color: 'bg-purple-500' },
            { href: route('keuangan.transaksi.index'), label: 'Semua Transaksi', color: 'bg-green-500' },
            { href: route('sumbangan.index'), label: 'Sumbangan', color: 'bg-pink-500' },
            { href: route('admin.pengaturan-sistem.index'), label: 'Pengaturan Sistem', color: 'bg-gray-500' },
            { href: route('logistik.kalender'), label: 'Kalender Logistik', color: 'bg-indigo-500' },
        ],
    },
    admin_keuangan: {
        title: 'Dashboard Bendahara',
        links: [
            { href: route('keuangan.transaksi.index'), label: 'Verifikasi Transaksi', color: 'bg-green-500' },
            { href: route('sumbangan.index'), label: 'Sumbangan', color: 'bg-pink-500' },
        ],
    },
    security: {
        title: 'Dashboard Danru Security',
        links: [
            { href: route('security.jadwal'), label: 'Logistik Hari Ini', color: 'bg-yellow-500' },
            { href: route('logistik.kalender'), label: 'Kalender Logistik', color: 'bg-indigo-500' },
        ],
    },
    cook: {
        title: 'Dashboard Tim Konsumsi',
        links: [
            { href: route('cook.produksi'), label: 'Logistik Hari Ini', color: 'bg-orange-500' },
            { href: route('logistik.kalender'), label: 'Kalender Logistik', color: 'bg-indigo-500' },
        ],
    },
    warga: {
        title: 'Dashboard Warga',
        links: [
            { href: route('warga.kalender'), label: 'Pesan Slot Katering', color: 'bg-indigo-500' },
            { href: route('sumbangan.create'), label: 'Donasi Sukarela', color: 'bg-pink-500' },
        ],
    },
};

function formatRupiah(n) {
    return new Intl.NumberFormat('id-ID').format(n);
}

const statCards = (stats) => {
    if (!stats) return [];
    return Object.entries(stats).map(([key, value]) => {
        const label = key.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
        const display = key === 'total_dana'
            ? `Rp ${formatRupiah(value)}`
            : String(value);
        return { label, value: display };
    });
};

export default function Dashboard() {
    const { auth, stats } = usePage().props;
    const user = auth.user;
    const config = roleConfig[user.role] || {};
    const cards = statCards(stats);

    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-semibold leading-tight text-gray-800">{config.title}</h2>}
        >
            <Head title="Dashboard" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {cards.map((card) => (
                            <div key={card.label} className="rounded-lg bg-white p-6 shadow">
                                <div className="text-3xl font-bold text-gray-900">{card.value}</div>
                                <div className="mt-1 text-sm font-medium text-gray-500">{card.label}</div>
                            </div>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {config.links.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={`${link.color} rounded-lg p-6 text-white shadow transition hover:opacity-90`}
                            >
                                <div className="text-lg font-semibold">{link.label}</div>
                                <div className="mt-1 text-sm opacity-80">Klik untuk membuka</div>
                            </Link>
                        ))}
                    </div>

                    <div className="mt-6 rounded-lg bg-white p-6 shadow">
                        <p className="text-gray-600">
                            Selamat datang, <span className="font-semibold">{user.name}</span>.
                            Anda login sebagai <span className="font-medium capitalize">{user.role.replace(/_/g, ' ')}</span>.
                        </p>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
