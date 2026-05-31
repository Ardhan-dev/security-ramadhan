import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, Link } from '@inertiajs/react';
import PrimaryButton from '@/Components/PrimaryButton';
import SecondaryButton from '@/Components/SecondaryButton';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import InputError from '@/Components/InputError';

export default function SumbanganSukarelaEdit({ sumbanganSukarela }) {
    const { data, setData, put, processing, errors } = useForm({
        jenis_sumbangan: sumbanganSukarela.jenis_sumbangan,
        detail_barang_nominal: sumbanganSukarela.detail_barang_nominal,
        bukti_transfer_atau_foto: null,
    });

    const submit = (e) => {
        e.preventDefault();
        put(route('sumbangan.update', sumbanganSukarela.id));
    };

    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Edit Sumbangan: {sumbanganSukarela.invoice_code}</h2>}
        >
            <Head title="Edit Sumbangan" />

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
                                    required
                                />
                                <InputError message={errors.detail_barang_nominal} />
                            </div>

                            <div>
                                <InputLabel value="Bukti Transfer / Foto (kosongkan jika tidak diubah)" />
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => setData('bukti_transfer_atau_foto', e.target.files[0])}
                                    className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:rounded-md file:border-0 file:bg-indigo-50 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-indigo-700 hover:file:bg-indigo-100"
                                />
                                <InputError message={errors.bukti_transfer_atau_foto} />
                                {sumbanganSukarela.bukti_transfer_atau_foto && (
                                    <p className="mt-1 text-xs text-gray-500">File sudah ada. Upload file baru untuk mengganti.</p>
                                )}
                            </div>

                            <div className="flex items-center gap-4">
                                <PrimaryButton disabled={processing}>Simpan Perubahan</PrimaryButton>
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
