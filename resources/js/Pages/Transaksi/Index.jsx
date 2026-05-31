import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { usePage } from '@inertiajs/react';

const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800 ring-yellow-300',
    reserved: 'bg-blue-100 text-blue-800 ring-blue-300',
    lunas: 'bg-green-100 text-green-800 ring-green-300',
    expired: 'bg-red-100 text-red-800 ring-red-300',
    dibatalkan: 'bg-gray-100 text-gray-800 ring-gray-300',
};

const logistikLabels = {
    proses_dapur: 'Proses Dapur',
    siap_antar: 'Siap Antar',
    dalam_perjalanan: 'Dalam Perjalanan',
    diterima_di_pos: 'Diterima',
};

const waktuMakanBadge = {
    sahur: 'bg-indigo-600',
    buka_puasa: 'bg-orange-600',
};

export default function TransaksiIndex({ transaksi, filters = {} }) {
    const { auth } = usePage().props;
    const isAdmin = auth.user.role === 'admin_utama' || auth.user.role === 'admin_keuangan';
    const role = auth.user.role;

    const handleFilter = (e) => {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(e.target));
        Object.keys(data).forEach(key => { if (!data[key]) delete data[key]; });
        const params = new URLSearchParams(data).toString();
        router.get(route('keuangan.transaksi.index') + (params ? '?' + params : ''));
    };

    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Data Transaksi</h2>}
        >
            <Head title="Transaksi" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <form onSubmit={handleFilter} className="mb-6 flex flex-wrap items-end gap-3 rounded-lg bg-white p-4 shadow-sm">
                        <div>
                            <label className="mb-1 block text-xs font-medium text-gray-500">Tanggal</label>
                            <TextInput name="tanggal_masehi" type="date" className="w-40" defaultValue={filters.tanggal_masehi || ''} />
                        </div>
                        <div>
                            <label className="mb-1 block text-xs font-medium text-gray-500">Status</label>
                            <select
                                name="status_booking"
                                defaultValue={filters.status_booking || ''}
                                className="rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                            >
                                <option value="">Semua Status</option>
                                <option value="pending">Pending</option>
                                <option value="reserved">Reserved</option>
                                <option value="lunas">Lunas</option>
                                <option value="expired">Expired</option>
                                <option value="dibatalkan">Dibatalkan</option>
                            </select>
                        </div>
                        <div>
                            <label className="mb-1 block text-xs font-medium text-gray-500">Tahun</label>
                            <TextInput name="tahun_periode" placeholder="2027" className="w-24" defaultValue={filters.tahun_periode || '2027'} />
                        </div>
                        <PrimaryButton type="submit">Filter</PrimaryButton>
                        {isAdmin && (
                            <>
                                <a href={route('keuangan.export.transaksi.csv', { tahun_periode: 2027 })}
                                    className="rounded-lg bg-green-600 px-4 py-2 text-sm text-white hover:bg-green-700">Export CSV</a>
                                <a href={route('keuangan.export.transaksi.pdf', { tahun_periode: 2027 })}
                                    className="rounded-lg bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700">Export PDF</a>
                            </>
                        )}
                    </form>

                    <div className="space-y-3">
                        {transaksi.data.map((t) => (
                            <div key={t.id} className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md">
                                <div className="flex flex-wrap items-start justify-between gap-3">
                                    <div className="flex items-start gap-4">
                                        <div className={`rounded-lg px-3 py-2 text-center text-white ${waktuMakanBadge[t.waktu_makan] || 'bg-gray-600'}`}>
                                            <div className="text-xs font-bold uppercase leading-tight">
                                                {t.waktu_makan === 'sahur' ? 'Sahur' : 'Buka'}
                                            </div>
                                            <div className="text-lg font-black leading-none">{t.hari_ramadhan}</div>
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-2">
                                                <span className="text-base font-bold text-gray-900">{t.invoice_code}</span>
                                                <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ${statusColors[t.status_booking] || ''}`}>
                                                    {t.status_booking}
                                                </span>
                                            </div>
                                            <div className="mt-1 grid grid-cols-[auto_1fr] gap-x-4 gap-y-0.5 text-sm text-gray-600">
                                                <span className="text-gray-400">Warga:</span>
                                                <span className="font-medium text-gray-800">{t.user?.name || '-'}</span>
                                                <span className="text-gray-400">Alamat:</span>
                                                <span>{t.user?.alamat_blok_no || '-'} {t.user?.rt_asal ? `(${t.user.rt_asal})` : ''}</span>
                                                <span className="text-gray-400">Tanggal:</span>
                                                <span>{t.tanggal_masehi}</span>
                                                {t.lokasi_pos && (
                                                    <>
                                                        <span className="text-gray-400">Pos Tujuan:</span>
                                                        <span>{t.lokasi_pos.nama_pos}</span>
                                                    </>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-lg font-bold text-gray-900">
                                            Rp {Number(t.nominal_dana).toLocaleString('id-ID')}
                                        </div>
                                        <div className="text-xs text-gray-400">{t.metode_bayar}</div>
                                    </div>
                                </div>

                                {t.status_logistik && (
                                    <div className="mt-4 flex items-center gap-3 border-t border-gray-100 pt-3">
                                        {['proses_dapur', 'siap_antar', 'dalam_perjalanan', 'diterima_di_pos'].map((step, i) => {
                                            const currentIdx = ['proses_dapur', 'siap_antar', 'dalam_perjalanan', 'diterima_di_pos'].indexOf(t.status_logistik);
                                            const done = i <= currentIdx;
                                            return (
                                                <div key={step} className="flex items-center gap-1.5 text-xs">
                                                    <div className={`h-2 w-2 rounded-full ${done ? 'bg-indigo-500' : 'bg-gray-200'}`} />
                                                    <span className={done ? 'font-medium text-indigo-700' : 'text-gray-400'}>
                                                        {logistikLabels[step]}
                                                    </span>
                                                    {i < 3 && <span className="text-gray-300">→</span>}
                                                </div>
                                            );
                                        })}
                                    </div>
                                )}

                                <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-gray-100 pt-3">
                                    <Link href={route('keuangan.transaksi.show', t.id)}
                                        className="rounded-md bg-indigo-50 px-3 py-1.5 text-xs font-medium text-indigo-700 hover:bg-indigo-100">
                                        Detail
                                    </Link>
                                    {isAdmin && ['pending', 'reserved'].includes(t.status_booking) && (
                                        <button
                                            onClick={() => {
                                                if (confirm(`Verifikasi pembayaran ${t.invoice_code}?`)) {
                                                    router.patch(route('transaksi.verifikasi', t.id));
                                                }
                                            }}
                                            className="rounded-md bg-green-50 px-3 py-1.5 text-xs font-medium text-green-700 hover:bg-green-100"
                                        >
                                            Verifikasi Bayar
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                        {transaksi.data.length === 0 && (
                            <div className="rounded-xl border-2 border-dashed border-gray-300 bg-white p-12 text-center text-sm text-gray-500">
                                Belum ada transaksi.
                            </div>
                        )}
                    </div>

                    {transaksi.links && (
                        <div className="mt-6 flex justify-center gap-1">
                            {transaksi.links.map((link, i) => (
                                <button
                                    key={i}
                                    onClick={() => router.get(link.url)}
                                    disabled={!link.url}
                                    className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                                        link.active
                                            ? 'bg-indigo-600 text-white shadow'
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
