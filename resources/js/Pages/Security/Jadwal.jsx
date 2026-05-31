import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, usePage, router } from '@inertiajs/react';

const logistikColors = {
    proses_dapur: 'bg-orange-100 text-orange-800 border-orange-300',
    siap_antar: 'bg-blue-100 text-blue-800 border-blue-300',
    dalam_perjalanan: 'bg-purple-100 text-purple-800 border-purple-300',
    diterima_di_pos: 'bg-green-100 text-green-800 border-green-300',
};

export default function SecurityJadwal({ transaksi }) {
    const confirmTerima = (t) => {
        if (!confirm(`Konfirmasi penerimaan untuk ${t.invoice_code}?`)) return;
        router.patch(route('transaksi.terima', t.id), {
            titik_pengambilan: t.titik_pengambilan || 'di_pos_satpam',
        });
    };

    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Jadwal Penerimaan Makanan</h2>}
        >
            <Head title="Jadwal Security" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="mb-4 rounded-lg bg-yellow-50 p-4 text-sm text-yellow-800">
                        Mode Lapangan: Tekan tombol besar <strong>[PICK UP]</strong> atau <strong>[DITERIMA]</strong> untuk konfirmasi.
                    </div>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {transaksi.data.map((t) => (
                            <div
                                key={t.id}
                                className={`rounded-lg border-2 p-5 shadow-sm ${
                                    t.waktu_diterima_di_pos
                                        ? 'border-green-400 bg-green-50'
                                        : 'border-gray-200 bg-white'
                                }`}
                            >
                                <div className="mb-3 flex items-start justify-between">
                                    <div>
                                        <div className="text-lg font-bold text-gray-900">{t.invoice_code}</div>
                                        <div className="text-sm text-gray-500">{t.tanggal_masehi}</div>
                                    </div>
                                    <span className={`rounded-full px-3 py-1 text-xs font-bold capitalize ${
                                        t.waktu_makan === 'sahur' ? 'bg-indigo-100 text-indigo-800' : 'bg-orange-100 text-orange-800'
                                    }`}>
                                        {t.waktu_makan}
                                    </span>
                                </div>

                                <div className="mb-3 space-y-1 text-sm">
                                    <div><span className="font-medium">Warga:</span> {t.user?.name || '-'}</div>
                                    <div><span className="font-medium">Alamat:</span> {t.user?.alamat_blok_no || '-'}</div>
                                    <div><span className="font-medium">Nominal:</span> Rp {Number(t.nominal_dana).toLocaleString()}</div>
                                    <div>
                                        <span className="font-medium">Status:</span>{' '}
                                        <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                                            t.status_booking === 'lunas' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                                        }`}>
                                            {t.status_booking}
                                        </span>
                                    </div>
                                    {t.status_logistik && (
                                        <div>
                                            <span className="font-medium">Logistik:</span>{' '}
                                            <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${logistikColors[t.status_logistik]?.split(' ')[0] + ' ' + logistikColors[t.status_logistik]?.split(' ')[1] || ''}`}>
                                                {t.status_logistik.replace(/_/g, ' ')}
                                            </span>
                                        </div>
                                    )}
                                </div>

                                <div className="flex gap-2">
                                    {!t.waktu_diterima_di_pos && (
                                        <>
                                            <button
                                                onClick={() => confirmTerima(t)}
                                                className="flex-1 rounded-lg bg-green-600 py-3 text-base font-bold text-white shadow-lg transition hover:bg-green-700 active:scale-95"
                                            >
                                                PICK UP
                                            </button>
                                            <button
                                                onClick={() => confirmTerima(t)}
                                                className="flex-1 rounded-lg bg-blue-600 py-3 text-base font-bold text-white shadow-lg transition hover:bg-blue-700 active:scale-95"
                                            >
                                                DITERIMA
                                            </button>
                                        </>
                                    )}
                                    {t.waktu_diterima_di_pos && (
                                        <div className="w-full rounded-lg bg-green-100 py-3 text-center text-sm font-medium text-green-700">
                                            Sudah diterima {t.waktu_diterima_di_pos}
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}

                        {transaksi.data.length === 0 && (
                            <div className="col-span-full rounded-lg bg-white py-10 text-center text-gray-500">
                                Tidak ada jadwal untuk hari ini.
                            </div>
                        )}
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
