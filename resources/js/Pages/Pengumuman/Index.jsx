import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';

export default function PengumumanIndex({ pengumuman }) {
    const handleSearch = (e) => {
        e.preventDefault();
        const form = new FormData(e.target);
        router.get(route('admin.pengumuman.index'), Object.fromEntries(form));
    };

    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Pengumuman</h2>}
        >
            <Head title="Pengumuman" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="mb-4 flex items-center justify-between">
                        <form onSubmit={handleSearch} className="flex gap-2">
                            <TextInput name="search" placeholder="Cari judul..." className="w-64" />
                            <PrimaryButton type="submit">Cari</PrimaryButton>
                        </form>
                        <Link
                            href={route('admin.pengumuman.create')}
                            className="rounded-lg bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700"
                        >
                            + Tambah Pengumuman
                        </Link>
                    </div>

                    <div className="space-y-4">
                        {pengumuman.data.map((item) => (
                            <div key={item.id} className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                                <div className="p-6">
                                    <div className="mb-2 flex items-center justify-between">
                                        <h3 className="text-lg font-semibold text-gray-900">{item.judul}</h3>
                                        <div className="flex items-center gap-2">
                                            <span className={`rounded-full px-2 py-1 text-xs font-medium ${item.is_active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                                {item.is_active ? 'Aktif' : 'Nonaktif'}
                                            </span>
                                        </div>
                                    </div>
                                    <p className="mb-3 whitespace-pre-line text-sm text-gray-600">{item.isi_pengumuman}</p>
                                    <div className="flex items-center justify-between text-xs text-gray-400">
                                        <span>Oleh: {item.user?.name || '-'}</span>
                                        <span>{item.created_at}</span>
                                    </div>
                                    <div className="mt-3 flex gap-2">
                                        <Link
                                            href={route('admin.pengumuman.edit', item.id)}
                                            className="text-sm text-indigo-600 hover:text-indigo-900"
                                        >
                                            Edit
                                        </Link>
                                        <button
                                            onClick={() => {
                                                if (confirm(`${item.is_active ? 'Nonaktifkan' : 'Aktifkan'} pengumuman ini?`)) {
                                                    router.patch(route('admin.pengumuman.toggle', item.id));
                                                }
                                            }}
                                            className="text-sm text-yellow-600 hover:text-yellow-900"
                                        >
                                            {item.is_active ? 'Nonaktifkan' : 'Aktifkan'}
                                        </button>
                                        <button
                                            onClick={() => {
                                                if (confirm('Hapus pengumuman ini?')) {
                                                    router.delete(route('admin.pengumuman.destroy', item.id));
                                                }
                                            }}
                                            className="text-sm text-red-600 hover:text-red-900"
                                        >
                                            Hapus
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                        {pengumuman.data.length === 0 && (
                            <div className="rounded-lg bg-white py-10 text-center text-sm text-gray-500 shadow-sm">
                                Belum ada pengumuman.
                            </div>
                        )}
                    </div>

                    {pengumuman.links && (
                        <div className="mt-4 flex justify-center gap-1">
                            {pengumuman.links.map((link, i) => (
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
