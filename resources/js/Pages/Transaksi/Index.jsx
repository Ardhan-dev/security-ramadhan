import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { usePage } from '@inertiajs/react';

const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800',
    reserved: 'bg-blue-100 text-blue-800',
    lunas: 'bg-green-100 text-green-800',
    expired: 'bg-red-100 text-red-800',
    dibatalkan: 'bg-gray-100 text-gray-800',
};

const logistikColors = {
    proses_dapur: 'bg-orange-100 text-orange-800',
    siap_antar: 'bg-blue-100 text-blue-800',
    dalam_perjalanan: 'bg-purple-100 text-purple-800',
    diterima_di_pos: 'bg-green-100 text-green-800',
};

export default function TransaksiIndex({ transaksi }) {
    const { auth } = usePage().props;
    const isAdmin = auth.user.role === 'admin_utama' || auth.user.role === 'admin_keuangan';

    const handleFilter = (e) => {
        e.preventDefault();
        const form = new FormData(e.target);
        router.get(route('keuangan.transaksi.index'), Object.fromEntries(form));
    };

    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Data Transaksi</h2>}
        >
            <Head title="Transaksi" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <form onSubmit={handleFilter} className="mb-4 flex flex-wrap items-end gap-3">
                        <div>
                            <label className="mb-1 block text-xs text-gray-500">Tanggal</label>
                            <TextInput name="tanggal_masehi" type="date" className="w-40" />
                        </div>
                        <div>
                            <label className="mb-1 block text-xs text-gray-500">Status</label>
                            <select
                                name="status_booking"
                                className="rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                            >
                                <option value="">Semua Status</option>
                                <option value="pending">Pending</option>
                                <option value="reserved">Reserved</option>
                                <option value="lunas">Lunas</option>
                                <option value="expired">Expired</option>
                                <option value="dibatalkan">Dibatalkan</option>
                            </select>
                        </div>
                        <div>
                            <label className="mb-1 block text-xs text-gray-500">Tahun</label>
                            <TextInput name="tahun_periode" placeholder="2027" className="w-24" defaultValue="2027" />
                        </div>
                        <PrimaryButton type="submit">Filter</PrimaryButton>
                        {isAdmin && (
                            <>
                                <a
                                    href={route('keuangan.export.transaksi.csv', { tahun_periode: 2027 })}
                                    className="rounded-lg bg-green-600 px-4 py-2 text-sm text-white hover:bg-green-700"
                                >
                                    Export CSV
                                </a>
                                <a
                                    href={route('keuangan.export.transaksi.pdf', { tahun_periode: 2027 })}
                                    className="rounded-lg bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700"
                                >
                                    Export PDF
                                </a>
                            </>
                        )}
                    </form>

                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Invoice</th>
                                    <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Warga</th>
                                    <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Tanggal</th>
                                    <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Waktu</th>
                                    <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Nominal</th>
                                    <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Status</th>
                                    <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Logistik</th>
                                    <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200 bg-white">
                                {transaksi.data.map((t) => (
                                    <tr key={t.id} className="hover:bg-gray-50">
                                        <td className="whitespace-nowrap px-4 py-4 text-sm font-medium text-gray-900">{t.invoice_code}</td>
                                        <td className="whitespace-nowrap px-4 py-4 text-sm text-gray-500">{t.user?.name || '-'}</td>
                                        <td className="whitespace-nowrap px-4 py-4 text-sm text-gray-500">{t.tanggal_masehi}</td>
                                        <td className="whitespace-nowrap px-4 py-4 text-sm capitalize text-gray-500">{t.waktu_makan}</td>
                                        <td className="whitespace-nowrap px-4 py-4 text-sm text-gray-500">Rp {Number(t.nominal_dana).toLocaleString()}</td>
                                        <td className="whitespace-nowrap px-4 py-4 text-sm">
                                            <span className={`rounded-full px-2 py-1 text-xs font-medium ${statusColors[t.status_booking] || ''}`}>
                                                {t.status_booking}
                                            </span>
                                        </td>
                                        <td className="whitespace-nowrap px-4 py-4 text-sm">
                                            {t.status_logistik ? (
                                                <span className={`rounded-full px-2 py-1 text-xs font-medium ${logistikColors[t.status_logistik] || ''}`}>
                                                    {t.status_logistik.replace(/_/g, ' ')}
                                                </span>
                                            ) : (
                                                <span className="text-gray-400">-</span>
                                            )}
                                        </td>
                                        <td className="whitespace-nowrap px-4 py-4 text-sm">
                                            <Link href={route('keuangan.transaksi.show', t.id)} className="text-indigo-600 hover:text-indigo-900">
                                                Detail
                                            </Link>
                                        </td>
                                    </tr>
                                ))}
                                {transaksi.data.length === 0 && (
                                    <tr>
                                        <td colSpan="8" className="px-4 py-10 text-center text-sm text-gray-500">
                                            Belum ada transaksi.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {transaksi.links && (
                        <div className="mt-4 flex justify-center gap-1">
                            {transaksi.links.map((link, i) => (
                                <button
                                    key={i}
                                    onClick={() => router.get(link.url)}
                                    disabled={!link.url}
                                    className={`rounded px-3 py-1 text-sm ${
                                        link.active
                                            ? 'bg-indigo-600 text-white'
                                            : link.url
                                                ? 'bg-white text-gray-700 hover:bg-gray-100'
                                                : 'cursor-not-allowed bg-gray-100 text-gray-400'
                                    }`}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
