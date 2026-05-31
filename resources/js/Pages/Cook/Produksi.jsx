import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, usePage, router } from '@inertiajs/react';

const logistikSteps = ['proses_dapur', 'siap_antar', 'dalam_perjalanan', 'diterima_di_pos'];

const logistikLabels = {
    proses_dapur: 'Proses Dapur',
    siap_antar: 'Siap Antar',
    dalam_perjalanan: 'Dalam Perjalanan',
    diterima_di_pos: 'Diterima di Pos',
};

const waktuMakanColors = {
    sahur: 'bg-indigo-100 text-indigo-800',
    buka_puasa: 'bg-orange-100 text-orange-800',
};

export default function CookProduksi({ transaksi }) {
    const updateLogistik = (t, status) => {
        if (!confirm(`Ubah status logistik ${t.invoice_code} menjadi "${logistikLabels[status]}"?`)) return;
        router.patch(route('transaksi.logistik', t.id), { status_logistik: status });
    };

    const stepIndex = (status) => logistikSteps.indexOf(status);

    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Dashboard Produksi Dapur</h2>}
        >
            <Head title="Produksi Dapur" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="mb-4 grid grid-cols-4 gap-3">
                        {logistikSteps.map((step) => {
                            const count = transaksi.data.filter((t) => t.status_logistik === step).length;
                            return (
                                <div key={step} className="rounded-lg bg-white p-4 text-center shadow">
                                    <div className="text-2xl font-bold text-gray-900">{count}</div>
                                    <div className="text-sm text-gray-500">{logistikLabels[step]}</div>
                                </div>
                            );
                        })}
                    </div>

                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Invoice</th>
                                    <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Warga</th>
                                    <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Alamat</th>
                                    <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Waktu</th>
                                    <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Titik Ambil</th>
                                    <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Status Logistik</th>
                                    <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200 bg-white">
                                {transaksi.data.map((t) => (
                                    <tr key={t.id} className="hover:bg-gray-50">
                                        <td className="whitespace-nowrap px-4 py-4 text-sm font-medium text-gray-900">{t.invoice_code}</td>
                                        <td className="whitespace-nowrap px-4 py-4 text-sm text-gray-500">{t.user?.name || '-'}</td>
                                        <td className="whitespace-nowrap px-4 py-4 text-sm text-gray-500">{t.user?.alamat_blok_no || '-'}</td>
                                        <td className="whitespace-nowrap px-4 py-4 text-sm">
                                            <span className={`rounded-full px-2 py-1 text-xs font-medium ${waktuMakanColors[t.waktu_makan]}`}>
                                                {t.waktu_makan}
                                            </span>
                                        </td>
                                        <td className="whitespace-nowrap px-4 py-4 text-sm capitalize text-gray-500">
                                            {t.titik_pengambilan ? t.titik_pengambilan.replace(/_/g, ' ') : '-'}
                                        </td>
                                        <td className="whitespace-nowrap px-4 py-4 text-sm">
                                            <select
                                                value={t.status_logistik || 'proses_dapur'}
                                                onChange={(e) => updateLogistik(t, e.target.value)}
                                                className="rounded-md border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                            >
                                                {logistikSteps.map((step) => (
                                                    <option key={step} value={step}>
                                                        {logistikLabels[step]}
                                                    </option>
                                                ))}
                                            </select>
                                        </td>
                                        <td className="whitespace-nowrap px-4 py-4 text-sm">
                                            <div className="flex items-center gap-1">
                                                {logistikSteps.map((step, i) => (
                                                    <div
                                                        key={step}
                                                        className={`h-2 w-5 rounded ${
                                                            stepIndex(t.status_logistik) >= i
                                                                ? 'bg-indigo-500'
                                                                : 'bg-gray-200'
                                                        }`}
                                                    />
                                                ))}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {transaksi.data.length === 0 && (
                                    <tr>
                                        <td colSpan="7" className="px-4 py-10 text-center text-sm text-gray-500">
                                            Belum ada produksi untuk hari ini.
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
