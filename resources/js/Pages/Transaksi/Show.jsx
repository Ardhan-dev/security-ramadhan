import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, usePage } from '@inertiajs/react';

export default function TransaksiShow({ transaksi }) {
    const { auth } = usePage().props;

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">
                        Detail Transaksi: {transaksi.invoice_code}
                    </h2>
                    <Link
                        href={route('keuangan.transaksi.index')}
                        className="text-sm text-indigo-600 hover:text-indigo-900"
                    >
                        &larr; Kembali
                    </Link>
                </div>
            }
        >
            <Head title={`Transaksi ${transaksi.invoice_code}`} />

            <div className="py-12">
                <div className="mx-auto max-w-3xl sm:px-6 lg:px-8">
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <div className="border-b border-gray-200 px-6 py-4">
                            <h3 className="text-lg font-medium text-gray-900">Informasi Transaksi</h3>
                        </div>
                        <div className="grid grid-cols-2 gap-4 p-6">
                            <div>
                                <span className="text-sm font-medium text-gray-500">Kode Invoice</span>
                                <p className="text-gray-900">{transaksi.invoice_code}</p>
                            </div>
                            <div>
                                <span className="text-sm font-medium text-gray-500">Status Booking</span>
                                <p className="capitalize text-gray-900">{transaksi.status_booking}</p>
                            </div>
                            <div>
                                <span className="text-sm font-medium text-gray-500">Warga</span>
                                <p className="text-gray-900">{transaksi.user?.name || '-'}</p>
                            </div>
                            <div>
                                <span className="text-sm font-medium text-gray-500">Alamat</span>
                                <p className="text-gray-900">{transaksi.user?.alamat_blok_no || '-'} {transaksi.user?.rt_asal ? `(${transaksi.user.rt_asal})` : ''}</p>
                            </div>
                            <div>
                                <span className="text-sm font-medium text-gray-500">Tanggal</span>
                                <p className="text-gray-900">{transaksi.tanggal_masehi}</p>
                            </div>
                            <div>
                                <span className="text-sm font-medium text-gray-500">Waktu Makan</span>
                                <p className="capitalize text-gray-900">{transaksi.waktu_makan}</p>
                            </div>
                            <div>
                                <span className="text-sm font-medium text-gray-500">Nominal Dana</span>
                                <p className="text-gray-900">Rp {Number(transaksi.nominal_dana).toLocaleString('id-ID')}</p>
                            </div>
                            <div>
                                <span className="text-sm font-medium text-gray-500">Metode Bayar</span>
                                <p className="capitalize text-gray-900">{transaksi.metode_bayar}</p>
                            </div>
                            <div>
                                <span className="text-sm font-medium text-gray-500">Tahun Periode</span>
                                <p className="text-gray-900">{transaksi.tahun_periode}</p>
                            </div>
                            <div>
                                <span className="text-sm font-medium text-gray-500">Titik Pengambilan</span>
                                <p className="text-gray-900">{transaksi.titik_pengambilan ? transaksi.titik_pengambilan.replace(/_/g, ' ') : '-'}</p>
                            </div>
                            <div>
                                <span className="text-sm font-medium text-gray-500">Status Logistik</span>
                                <p className="text-gray-900">{transaksi.status_logistik ? transaksi.status_logistik.replace(/_/g, ' ') : '-'}</p>
                            </div>
                            {transaksi.bukti_transfer && (
                                <div className="col-span-2">
                                    <span className="text-sm font-medium text-gray-500">Bukti Transfer</span>
                                    <div className="mt-2">
                                        <img
                                            src={`/storage/${transaksi.bukti_transfer}`}
                                            alt="Bukti Transfer"
                                            className="max-h-64 rounded border"
                                        />
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="mt-6 overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <div className="border-b border-gray-200 px-6 py-4">
                            <h3 className="text-lg font-medium text-gray-900">Informasi Operasional</h3>
                        </div>
                        <div className="grid grid-cols-2 gap-4 p-6">
                            <div>
                                <span className="text-sm font-medium text-gray-500">Dikonfirmasi Oleh</span>
                                <p className="text-gray-900">{transaksi.konfirmator?.name || '-'}</p>
                            </div>
                            <div>
                                <span className="text-sm font-medium text-gray-500">Petugas Lapangan</span>
                                <p className="text-gray-900">{transaksi.petugasSecurity?.nama_security || '-'}</p>
                            </div>
                            <div>
                                <span className="text-sm font-medium text-gray-500">Lokasi Pos</span>
                                <p className="text-gray-900">{transaksi.lokasiPos?.nama_pos || '-'}</p>
                            </div>
                            <div>
                                <span className="text-sm font-medium text-gray-500">Waktu Diterima</span>
                                <p className="text-gray-900">{transaksi.waktu_diterima_di_pos || '-'}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
