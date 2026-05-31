import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, Link } from '@inertiajs/react';
import PrimaryButton from '@/Components/PrimaryButton';
import SecondaryButton from '@/Components/SecondaryButton';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import InputError from '@/Components/InputError';

export default function UsersEdit({ user }) {
    const { data, setData, put, processing, errors } = useForm({
        name: user.name,
        email: user.email,
        password: '',
        password_confirmation: '',
        no_hp_whatsapp: user.no_hp_whatsapp || '',
        alamat_blok_no: user.alamat_blok_no || '',
        rt_asal: user.rt_asal || '',
        role: user.role,
    });

    const submit = (e) => {
        e.preventDefault();
        put(route('admin.users.update', user.id));
    };

    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Edit User: {user.name}</h2>}
        >
            <Head title="Edit User" />

            <div className="py-12">
                <div className="mx-auto max-w-2xl sm:px-6 lg:px-8">
                    <div className="bg-white p-6 shadow-sm sm:rounded-lg">
                        <form onSubmit={submit} className="space-y-6">
                            <div>
                                <InputLabel value="Nama Lengkap" />
                                <TextInput value={data.name} onChange={(e) => setData('name', e.target.value)} className="mt-1 w-full" required />
                                <InputError message={errors.name} />
                            </div>

                            <div>
                                <InputLabel value="Email" />
                                <TextInput type="email" value={data.email} onChange={(e) => setData('email', e.target.value)} className="mt-1 w-full" required />
                                <InputError message={errors.email} />
                            </div>

                            <div>
                                <InputLabel value="Password (kosongkan jika tidak diubah)" />
                                <TextInput type="password" value={data.password} onChange={(e) => setData('password', e.target.value)} className="mt-1 w-full" />
                                <InputError message={errors.password} />
                            </div>

                            <div>
                                <InputLabel value="Konfirmasi Password" />
                                <TextInput type="password" value={data.password_confirmation} onChange={(e) => setData('password_confirmation', e.target.value)} className="mt-1 w-full" />
                            </div>

                            <div>
                                <InputLabel value="No. HP / WhatsApp" />
                                <TextInput value={data.no_hp_whatsapp} onChange={(e) => setData('no_hp_whatsapp', e.target.value)} className="mt-1 w-full" />
                            </div>

                            <div>
                                <InputLabel value="Alamat Blok / No." />
                                <TextInput value={data.alamat_blok_no} onChange={(e) => setData('alamat_blok_no', e.target.value)} className="mt-1 w-full" />
                            </div>

                            <div>
                                <InputLabel value="RT Asal" />
                                <TextInput value={data.rt_asal} onChange={(e) => setData('rt_asal', e.target.value)} className="mt-1 w-full" />
                            </div>

                            <div>
                                <InputLabel value="Role / Hak Akses" />
                                <select
                                    value={data.role}
                                    onChange={(e) => setData('role', e.target.value)}
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                >
                                    <option value="warga">Warga</option>
                                    <option value="admin_keuangan">Bendahara</option>
                                    <option value="security">Atasan Satpam (Danru)</option>
                                    <option value="cook">Tim Konsumsi</option>
                                    <option value="admin_utama">Ketua RT</option>
                                </select>
                                <InputError message={errors.role} />
                            </div>

                            <div className="flex items-center gap-4">
                                <PrimaryButton disabled={processing}>Simpan Perubahan</PrimaryButton>
                                <Link href={route('admin.users.index')}>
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
