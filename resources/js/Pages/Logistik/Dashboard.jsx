import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router } from '@inertiajs/react';

const statusLabels = {
    proses_dapur: 'Proses Dapur',
    siap_antar: 'Siap Antar',
    dalam_perjalanan: 'Dalam Perjalanan',
    diterima_di_pos: 'Diterima',
};

const statusColors = {
    proses_dapur: 'border-orange-300 bg-orange-50',
    siap_antar: 'border-blue-300 bg-blue-50',
    dalam_perjalanan: 'border-purple-300 bg-purple-50',
    diterima_di_pos: 'border-green-400 bg-green-50',
};

const badgeColors = {
    sahur: 'bg-indigo-600',
    buka_puasa: 'bg-orange-600',
};

function formatRupiah(n) {
    return new Intl.NumberFormat('id-ID').format(n);
}

export default function LogistikDashboard({ items, posList, role, today, hariRamadhan, activeSecurity, anggaranPerSlot, jumlahPorsi }) {
    const title = role === 'cook' ? 'Dapur - Siapkan Makanan' : 'Satpam - Terima Makanan';
    const sub = hariRamadhan ? `Hari Ramadhan ke-${hariRamadhan}` : `Hari ini (${today})`;

    const posMap = {};
    posList.forEach((p) => { posMap[p.id] = p.nama_pos; });

    const labelItem = (item) => role === 'security' ? `pesanan dari ${item.user?.name || 'warga'}` : item.invoice_code;

    const handleSiapkan = (item) => {
        if (!confirm(`Tandai ${item.invoice_code} sebagai SIAP ANTAR?`)) return;
        router.patch(route('logistik.cook-siapkan', item.id));
    };

    const handleTerima = (item) => {
        if (!confirm(`Konfirmasi ${labelItem(item)} SUDAH DITERIMA di pos?`)) return;
        router.patch(route('logistik.satpam-terima', item.id));
    };

    const grouped = { sahur: [], buka_puasa: [] };
    items.forEach((item) => {
        if (grouped[item.waktu_makan]) grouped[item.waktu_makan].push(item);
    });

    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-semibold leading-tight text-gray-800">{title}</h2>}
        >
            <Head title={title} />

            <div className="py-8">
                <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                    <div className="mb-6 rounded-lg bg-white p-4 shadow-sm">
                        <p className="text-sm text-gray-500">{sub}</p>
                        <div className="mt-2 flex gap-2">
                            <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
                                {items.length} item
                            </span>
                            <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-medium text-yellow-700">
                                {items.filter((i) => i.status_logistik === 'proses_dapur').length} proses dapur
                            </span>
                            <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
                                {items.filter((i) => i.status_logistik === 'siap_antar').length} siap antar
                            </span>
                            {role !== 'security' && (
                                <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-medium text-indigo-700">
                                    {jumlahPorsi} porsi &times; Rp{formatRupiah(anggaranPerSlot)}
                                </span>
                            )}
                        </div>
                    </div>

                    {role === 'cook' && activeSecurity?.length > 0 && (
                        <div className="mb-6 rounded-lg border border-yellow-300 bg-yellow-50 p-4">
                            <h3 className="mb-2 text-sm font-bold text-yellow-800">Catatan Satpam Aktif ({jumlahPorsi} orang):</h3>
                            <div className="flex flex-wrap gap-2">
                                {activeSecurity.map((s) => (
                                    <span
                                        key={s.id}
                                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                                            s.catatan_kesehatan_alergi
                                                ? 'bg-red-100 text-red-700 ring-1 ring-red-300'
                                                : 'bg-green-100 text-green-700'
                                        }`}
                                        title={s.catatan_kesehatan_alergi || 'Tidak ada alergi'}
                                    >
                                        {s.nama_security}
                                        {s.catatan_kesehatan_alergi && ' ⚠️'}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    {['sahur', 'buka_puasa'].map((waktu) => (
                        <div key={waktu} className="mb-8">
                            <div className={`mb-3 inline-block rounded-lg px-4 py-2 text-sm font-bold text-white ${badgeColors[waktu]}`}>
                                WAKTU {waktu === 'sahur' ? 'SAHUR' : 'BUKA PUASA'}
                            </div>

                            {grouped[waktu].length === 0 && (
                                <div className="rounded-lg border-2 border-dashed border-gray-300 bg-white p-8 text-center text-sm text-gray-400">
                                    Belum ada slot untuk waktu ini.
                                </div>
                            )}

                            <div className="grid grid-cols-1 gap-4">
                                {grouped[waktu].map((item) => {
                                    const sudahDiterima = item.status_logistik === 'diterima_di_pos';
                                    return (
                                        <div
                                            key={item.id}
                                            className={`rounded-xl border-2 p-5 shadow-md transition hover:shadow-lg ${
                                                statusColors[item.status_logistik] || 'border-gray-200 bg-white'
                                            } ${sudahDiterima ? 'opacity-80' : ''}`}
                                        >
                                            <div className="mb-3 flex items-start justify-between">
                                                <div>
                                                    <div className="flex items-center gap-2">
                                                        <span className="text-lg font-bold text-gray-900">
                                                            {role === 'security' ? `Pesanan ${item.user?.name || '-'}` : item.invoice_code}
                                                        </span>
                                                        {item.hari_ramadhan && (
                                                            <span className="rounded-full bg-gray-200 px-2 py-0.5 text-xs font-medium text-gray-600">
                                                                H-{item.hari_ramadhan}
                                                            </span>
                                                        )}
                                                    </div>
                                                    <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm text-gray-600">
                                                        <span>Oleh: {item.user?.name || '-'}</span>
                                                        {item.lokasi_pos && (
                                                            <span>Pos: {item.lokasi_pos.nama_pos}</span>
                                                        )}
                                                    </div>
                                                </div>
                                                <span className={`rounded-full px-3 py-1 text-xs font-bold text-white ${
                                                    item.waktu_makan === 'sahur' ? 'bg-indigo-600' : 'bg-orange-600'
                                                }`}>
                                                    {item.waktu_makan === 'sahur' ? 'SAHUR' : 'BUKA'}
                                                </span>
                                            </div>

                                            <div className="mb-4">
                                                <div className="flex items-center gap-2 text-sm">
                                                    <span className="font-medium text-gray-700">Status Logistik:</span>
                                                    <span className={`rounded-md px-2 py-0.5 text-xs font-semibold ${
                                                        item.status_logistik === 'proses_dapur' ? 'bg-orange-200 text-orange-800' :
                                                        item.status_logistik === 'siap_antar' ? 'bg-blue-200 text-blue-800' :
                                                        item.status_logistik === 'dalam_perjalanan' ? 'bg-purple-200 text-purple-800' :
                                                        item.status_logistik === 'diterima_di_pos' ? 'bg-green-200 text-green-800' : ''
                                                    }`}>
                                                        {statusLabels[item.status_logistik] || item.status_logistik}
                                                    </span>
                                                </div>
                                                {item.waktu_diterima_di_pos && (
                                                    <p className="mt-1 text-xs text-green-600">
                                                        Diterima: {item.waktu_diterima_di_pos}
                                                    </p>
                                                )}
                                            </div>

                                            {!sudahDiterima && role === 'cook' && item.status_logistik === 'proses_dapur' && (
                                                <button
                                                    onClick={() => handleSiapkan(item)}
                                                    className="w-full rounded-xl bg-blue-600 py-4 text-lg font-bold text-white shadow-lg transition hover:bg-blue-700 active:scale-[0.98]"
                                                >
                                                    SIAPKAN & KIRIM
                                                </button>
                                            )}

                                            {!sudahDiterima && role === 'security' && item.status_logistik !== 'proses_dapur' && (
                                                <button
                                                    onClick={() => handleTerima(item)}
                                                    className="w-full rounded-xl bg-green-600 py-4 text-lg font-bold text-white shadow-lg transition hover:bg-green-700 active:scale-[0.98]"
                                                >
                                                    KONFIRMASI TERIMA
                                                </button>
                                            )}

                                            {role === 'security' && item.status_logistik === 'proses_dapur' && (
                                                <div className="w-full rounded-xl bg-gray-200 py-4 text-center text-sm font-medium text-gray-500">
                                                    Masih dalam proses dapur...
                                                </div>
                                            )}

                                            {sudahDiterima && (
                                                <div className="w-full rounded-xl bg-green-100 py-4 text-center text-sm font-bold text-green-700">
                                                    SUDAH DITERIMA
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    ))}

                    {items.length === 0 && (
                        <div className="rounded-xl border-2 border-dashed border-gray-300 bg-white p-12 text-center">
                            <p className="text-lg font-medium text-gray-500">Tidak ada jadwal distribusi hari ini.</p>
                            <p className="mt-2 text-sm text-gray-400">Belum ada slot yang di-book warga untuk hari ini.</p>
                        </div>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
