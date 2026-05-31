import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, Link } from '@inertiajs/react';
import PrimaryButton from '@/Components/PrimaryButton';
import SecondaryButton from '@/Components/SecondaryButton';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import InputError from '@/Components/InputError';

export default function PengumumanEdit({ pengumuman }) {
    const { data, setData, put, processing, errors } = useForm({
        judul: pengumuman.judul,
        isi_pengumuman: pengumuman.isi_pengumuman,
        is_active: pengumuman.is_active,
    });

    const submit = (e) => {
        e.preventDefault();
        put(route('admin.pengumuman.update', pengumuman.id));
    };

    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Edit Pengumuman</h2>}
        >
            <Head title="Edit Pengumuman" />

            <div className="py-12">
                <div className="mx-auto max-w-2xl sm:px-6 lg:px-8">
                    <div className="bg-white p-6 shadow-sm sm:rounded-lg">
                        <form onSubmit={submit} className="space-y-6">
                            <div>
                                <InputLabel value="Judul Pengumuman" />
                                <TextInput value={data.judul} onChange={(e) => setData('judul', e.target.value)} className="mt-1 w-full" required />
                                <InputError message={errors.judul} />
                            </div>

                            <div>
                                <InputLabel value="Isi Pengumuman" />
                                <textarea
                                    value={data.isi_pengumuman}
                                    onChange={(e) => setData('isi_pengumuman', e.target.value)}
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                    rows="6"
                                    required
                                />
                                <InputError message={errors.isi_pengumuman} />
                            </div>

                            <div>
                                <label className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        checked={data.is_active}
                                        onChange={(e) => setData('is_active', e.target.checked)}
                                        className="rounded border-gray-300 text-indigo-600 shadow-sm focus:ring-indigo-500"
                                    />
                                    <span className="text-sm text-gray-700">Aktif (ditampilkan ke warga)</span>
                                </label>
                            </div>

                            <div className="flex items-center gap-4">
                                <PrimaryButton disabled={processing}>Simpan Perubahan</PrimaryButton>
                                <Link href={route('admin.pengumuman.index')}>
                                    <SecondaryButton type="button">Batal</SecondaryButton>
                                </Link>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
