import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, router } from '@inertiajs/react';
import PrimaryButton from '@/Components/PrimaryButton';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import { useState } from 'react';

export default function PengaturanSistemIndex({ settings }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        key: '',
        value: '',
        keterangan: '',
    });

    const [editingId, setEditingId] = useState(null);
    const [editForm, setEditForm] = useState({ value: '', keterangan: '' });

    const submit = (e) => {
        e.preventDefault();
        post(route('admin.pengaturan-sistem.store'), {
            onSuccess: () => reset(),
        });
    };

    const startEdit = (setting) => {
        setEditingId(setting.id);
        setEditForm({ value: setting.value, keterangan: setting.keterangan || '' });
    };

    const cancelEdit = () => {
        setEditingId(null);
        setEditForm({ value: '', keterangan: '' });
    };

    const saveEdit = (id) => {
        router.put(route('admin.pengaturan-sistem.update', id), editForm, {
            onSuccess: () => cancelEdit(),
        });
    };

    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Pengaturan Sistem</h2>}
        >
            <Head title="Pengaturan Sistem" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="mb-6 rounded-lg bg-white p-6 shadow-sm">
                        <h3 className="mb-4 text-lg font-medium">Tambah Pengaturan Baru</h3>
                        <form onSubmit={submit} className="grid grid-cols-1 gap-4 md:grid-cols-3">
                            <div>
                                <InputLabel value="Key" />
                                <TextInput value={data.key} onChange={(e) => setData('key', e.target.value)} className="mt-1 w-full" required />
                            </div>
                            <div>
                                <InputLabel value="Value" />
                                <TextInput value={data.value} onChange={(e) => setData('value', e.target.value)} className="mt-1 w-full" required />
                            </div>
                            <div>
                                <InputLabel value="Keterangan" />
                                <TextInput value={data.keterangan} onChange={(e) => setData('keterangan', e.target.value)} className="mt-1 w-full" />
                            </div>
                            <div className="md:col-span-3">
                                <PrimaryButton disabled={processing}>Simpan</PrimaryButton>
                            </div>
                        </form>
                    </div>

                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Key</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Value</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Keterangan</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200 bg-white">
                                {settings.map((setting) => (
                                    <tr key={setting.id} className="hover:bg-gray-50">
                                        <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-gray-900">{setting.key}</td>
                                        <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">
                                            {editingId === setting.id ? (
                                                <TextInput
                                                    value={editForm.value}
                                                    onChange={(e) => setEditForm({ ...editForm, value: e.target.value })}
                                                    className="w-full"
                                                />
                                            ) : (
                                                setting.value
                                            )}
                                        </td>
                                        <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">
                                            {editingId === setting.id ? (
                                                <TextInput
                                                    value={editForm.keterangan}
                                                    onChange={(e) => setEditForm({ ...editForm, keterangan: e.target.value })}
                                                    className="w-full"
                                                />
                                            ) : (
                                                setting.keterangan || '-'
                                            )}
                                        </td>
                                        <td className="whitespace-nowrap px-6 py-4 text-sm">
                                            {editingId === setting.id ? (
                                                <>
                                                    <button
                                                        onClick={() => saveEdit(setting.id)}
                                                        className="mr-2 text-green-600 hover:text-green-900 font-medium"
                                                    >
                                                        Simpan
                                                    </button>
                                                    <button
                                                        onClick={cancelEdit}
                                                        className="text-gray-600 hover:text-gray-900"
                                                    >
                                                        Batal
                                                    </button>
                                                </>
                                            ) : (
                                                <>
                                                    <button
                                                        onClick={() => startEdit(setting)}
                                                        className="mr-3 text-indigo-600 hover:text-indigo-900"
                                                    >
                                                        Edit
                                                    </button>
                                                    <button
                                                        onClick={() => {
                                                            if (confirm('Hapus pengaturan ini?')) {
                                                                router.delete(route('admin.pengaturan-sistem.destroy', setting.id));
                                                            }
                                                        }}
                                                        className="text-red-600 hover:text-red-900"
                                                    >
                                                        Hapus
                                                    </button>
                                                </>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                                {settings.length === 0 && (
                                    <tr>
                                        <td colSpan="4" className="px-6 py-10 text-center text-sm text-gray-500">
                                            Belum ada pengaturan.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
