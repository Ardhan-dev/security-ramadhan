import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router, usePage } from '@inertiajs/react';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';

export default function SumbanganSukarelaIndex({ sumbangan }) {
    const { auth } = usePage().props;
    const isAdmin = auth.user.role === 'admin_utama' || auth.user.role === 'admin_keuangan';

    const handleSearch = (e) => {
        e.preventDefault();
        const form = new FormData(e.target);
        router.get(route('sumbangan.index'), Object.fromEntries(form));
    };

    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Sumbangan Sukarela</h2>}
        >
            <Head title="Sumbangan Sukarela" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="mb-4 flex items-center justify-between">
                        <form onSubmit={handleSearch} className="flex gap-2">
                            <TextInput name="search" placeholder="Cari invoice/jenis..." className="w-64" />
                            <PrimaryButton type="submit">Cari</PrimaryButton>
                        </form>
                        <div className="flex gap-2">
                            {isAdmin && (
                                <>
                                    <a
                                        href={route('export.sumbangan.csv')}
                                        className="rounded-lg bg-green-600 px-4 py-2 text-sm text-white hover:bg-green-700"
                                    >
                                        Export CSV
                                    </a>
                                    <a
                                        href={route('export.sumbangan.pdf')}
                                        className="rounded-lg bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700"
                                    >
                                        Export PDF
                                    </a>
                                </>
                            )}
                            <Link
                                href={route('sumbangan.create')}
                                className="rounded-lg bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700"
                            >
                                + Tambah Sumbangan
                            </Link>
                        </div>
                    </div>

                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Invoice</th>
                                    {isAdmin && <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Warga</th>}
                                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Jenis</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Detail</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Verifikasi</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200 bg-white">
                                {sumbangan.data.map((item) => (
                                    <tr key={item.id} className="hover:bg-gray-50">
                                        <td className="whitespace-nowrap px-6 py-4 text-sm font-mono text-gray-900">{item.invoice_code}</td>
                                        {isAdmin && <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">{item.user?.name || '-'}</td>}
                                        <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">{item.jenis_sumbangan}</td>
                                        <td className="max-w-xs truncate px-6 py-4 text-sm text-gray-500">{item.detail_barang_nominal}</td>
                                        <td className="whitespace-nowrap px-6 py-4 text-sm">
                                            <span className={`rounded-full px-2 py-1 text-xs font-medium ${item.is_verified ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                                                {item.is_verified ? 'Terverifikasi' : 'Pending'}
                                            </span>
                                        </td>
                                        <td className="whitespace-nowrap px-6 py-4 text-sm">
                                            <Link
                                                href={route('sumbangan.edit', item.id)}
                                                className="mr-2 text-indigo-600 hover:text-indigo-900"
                                            >
                                                Edit
                                            </Link>
                                            {isAdmin && (
                                                <button
                                                    onClick={() => {
                                                        if (confirm(`${item.is_verified ? 'Batalkan verifikasi' : 'Verifikasi'} sumbangan ini?`)) {
                                                            router.patch(route('sumbangan.verify', item.id));
                                                        }
                                                    }}
                                                    className="mr-2 text-green-600 hover:text-green-900"
                                                >
                                                    {item.is_verified ? 'Batal Verif' : 'Verifikasi'}
                                                </button>
                                            )}
                                            <button
                                                onClick={() => {
                                                    if (confirm('Hapus sumbangan ini?')) {
                                                        router.delete(route('sumbangan.destroy', item.id));
                                                    }
                                                }}
                                                className="text-red-600 hover:text-red-900"
                                            >
                                                Hapus
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                                {sumbangan.data.length === 0 && (
                                    <tr>
                                        <td colSpan={isAdmin ? "6" : "5"} className="px-6 py-10 text-center text-sm text-gray-500">
                                            Belum ada sumbangan.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {sumbangan.links && (
                        <div className="mt-4 flex justify-center gap-1">
                            {sumbangan.links.map((link, i) => (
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
