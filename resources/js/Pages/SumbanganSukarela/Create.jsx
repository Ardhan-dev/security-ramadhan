import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, Link } from '@inertiajs/react';
import PrimaryButton from '@/Components/PrimaryButton';
import SecondaryButton from '@/Components/SecondaryButton';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import InputError from '@/Components/InputError';

export default function SumbanganSukarelaCreate() {
    const { data, setData, post, processing, errors } = useForm({
        jenis_sumbangan: '',
        detail_barang_nominal: '',
        bukti_transfer_atau_foto: null,
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('sumbangan.store'));
    };

    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Tambah Sumbangan Sukarela</h2>}
        >
            <Head title="Tambah Sumbangan" />

            <div className="py-12">
                <div className="mx-auto max-w-2xl sm:px-6 lg:px-8">
                    <div className="bg-white p-6 shadow-sm sm:rounded-lg">
                        <form onSubmit={submit} className="space-y-6">
                            <div>
                                <InputLabel value="Jenis Sumbangan" />
                                <select
                                    value={data.jenis_sumbangan}
                                    onChange={(e) => setData('jenis_sumbangan', e.target.value)}
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                    required
                                >
                                    <option value="">Pilih jenis</option>
                                    <option value="Uang Tunai">Uang Tunai</option>
                                    <option value="Bahan Makanan">Bahan Makanan</option>
                                    <option value="Minuman">Minuman</option>
                                    <option value="Lainnya">Lainnya</option>
                                </select>
                                <InputError message={errors.jenis_sumbangan} />
                            </div>

                            <div>
                                <InputLabel value="Detail Barang / Nominal" />
                                <textarea
                                    value={data.detail_barang_nominal}
                                    onChange={(e) => setData('detail_barang_nominal', e.target.value)}
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                    rows="3"
                                    placeholder="Contoh: Rp 50.000 atau 10 bungkus nasi kotak"
                                    required
                                />
                                <InputError message={errors.detail_barang_nominal} />
                            </div>

                            <div>
                                <InputLabel value="Bukti Transfer / Foto" />
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => setData('bukti_transfer_atau_foto', e.target.files[0])}
                                    className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:rounded-md file:border-0 file:bg-indigo-50 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-indigo-700 hover:file:bg-indigo-100"
                                />
                                <InputError message={errors.bukti_transfer_atau_foto} />
                            </div>

                            <div className="flex items-center gap-4">
                                <PrimaryButton disabled={processing}>Simpan</PrimaryButton>
                                <Link href={route('sumbangan.index')}>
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
