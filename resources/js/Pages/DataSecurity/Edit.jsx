import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, Link } from '@inertiajs/react';
import PrimaryButton from '@/Components/PrimaryButton';
import SecondaryButton from '@/Components/SecondaryButton';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import InputError from '@/Components/InputError';

export default function DataSecurityEdit({ dataSecurity }) {
    const { data, setData, put, processing, errors } = useForm({
        nama_security: dataSecurity.nama_security,
        no_hp: dataSecurity.no_hp || '',
        is_active: dataSecurity.is_active,
        catatan_kesehatan_alergi: dataSecurity.catatan_kesehatan_alergi || '',
    });

    const submit = (e) => {
        e.preventDefault();
        put(route('admin.data-security.update', dataSecurity.id));
    };

    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Edit Security: {dataSecurity.nama_security}</h2>}
        >
            <Head title="Edit Security" />

            <div className="py-12">
                <div className="mx-auto max-w-2xl sm:px-6 lg:px-8">
                    <div className="bg-white p-6 shadow-sm sm:rounded-lg">
                        <form onSubmit={submit} className="space-y-6">
                            <div>
                                <InputLabel value="Nama Security" />
                                <TextInput value={data.nama_security} onChange={(e) => setData('nama_security', e.target.value)} className="mt-1 w-full" required />
                                <InputError message={errors.nama_security} />
                            </div>

                            <div>
                                <InputLabel value="No. HP" />
                                <TextInput value={data.no_hp} onChange={(e) => setData('no_hp', e.target.value)} className="mt-1 w-full" />
                                <InputError message={errors.no_hp} />
                            </div>

                            <div>
                                <InputLabel value="Catatan Kesehatan / Alergi" />
                                <textarea
                                    value={data.catatan_kesehatan_alergi}
                                    onChange={(e) => setData('catatan_kesehatan_alergi', e.target.value)}
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                    rows="3"
                                />
                                <InputError message={errors.catatan_kesehatan_alergi} />
                            </div>

                            <div>
                                <label className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        checked={data.is_active}
                                        onChange={(e) => setData('is_active', e.target.checked)}
                                        className="rounded border-gray-300 text-indigo-600 shadow-sm focus:ring-indigo-500"
                                    />
                                    <span className="text-sm text-gray-700">Aktif</span>
                                </label>
                            </div>

                            <div className="flex items-center gap-4">
                                <PrimaryButton disabled={processing}>Simpan Perubahan</PrimaryButton>
                                <Link href={route('admin.data-security.index')}>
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
