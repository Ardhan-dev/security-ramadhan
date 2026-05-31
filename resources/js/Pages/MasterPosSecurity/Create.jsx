import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, Link } from '@inertiajs/react';
import PrimaryButton from '@/Components/PrimaryButton';
import SecondaryButton from '@/Components/SecondaryButton';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import InputError from '@/Components/InputError';
import MapPicker from '@/Components/MapPicker';

export default function MasterPosSecurityCreate() {
    const { data, setData, post, processing, errors } = useForm({
        nama_pos: '',
        latitude: '',
        longitude: '',
        keterangan_lokasi: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('admin.master-pos.store'));
    };

    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Tambah Pos Security</h2>}
        >
            <Head title="Tambah Pos Security" />

            <div className="py-12">
                <div className="mx-auto max-w-4xl sm:px-6 lg:px-8">
                    <div className="bg-white p-6 shadow-sm sm:rounded-lg">
                        <form onSubmit={submit} className="space-y-6">
                            <div>
                                <InputLabel value="Nama Pos" />
                                <TextInput value={data.nama_pos} onChange={(e) => setData('nama_pos', e.target.value)} className="mt-1 w-full" required />
                                <InputError message={errors.nama_pos} />
                            </div>

                            <div>
                                <InputLabel value="Pilih Lokasi di Peta" />
                                <MapPicker
                                    latitude={data.latitude}
                                    longitude={data.longitude}
                                    onLatChange={(v) => setData('latitude', v)}
                                    onLngChange={(v) => setData('longitude', v)}
                                />
                                <InputError message={errors.latitude} />
                                <InputError message={errors.longitude} />
                            </div>

                            <div>
                                <InputLabel value="Keterangan Lokasi" />
                                <textarea
                                    value={data.keterangan_lokasi}
                                    onChange={(e) => setData('keterangan_lokasi', e.target.value)}
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                    rows="3"
                                    placeholder="Contoh: Pos utama pintu masuk perumahan"
                                />
                                <InputError message={errors.keterangan_lokasi} />
                            </div>

                            <div className="flex items-center gap-4">
                                <PrimaryButton disabled={processing}>Simpan</PrimaryButton>
                                <Link href={route('admin.master-pos.index')}>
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
