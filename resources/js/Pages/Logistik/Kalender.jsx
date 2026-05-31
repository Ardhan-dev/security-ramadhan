import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router } from '@inertiajs/react';
import { useState } from 'react';

function formatRupiah(n) {
    return new Intl.NumberFormat('id-ID').format(n);
}

const logistikBadge = {
    proses_dapur: 'bg-orange-100 text-orange-700',
    siap_antar: 'bg-blue-100 text-blue-700',
    dalam_perjalanan: 'bg-purple-100 text-purple-700',
    diterima_di_pos: 'bg-green-100 text-green-700',
};

export default function LogistikKalender({ days, tahunPeriode, anggaranPerSlot, jumlahPorsi, role }) {
    const isSecurity = role === 'security';
    const isAdmin = role === 'admin_utama' || role === 'admin_keuangan';

    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Kalender Logistik Ramadan {tahunPeriode}</h2>}
        >
            <Head title="Kalender Logistik" />

            <div className="py-8">
                <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                    {!isSecurity && (
                        <div className="mb-6 rounded-lg bg-blue-50 p-4 text-sm text-blue-700">
                          Anggaran default: <span className="font-bold">Rp {formatRupiah(anggaranPerSlot)}/slot</span>
                          {' '}({jumlahPorsi} porsi &times; Rp {formatRupiah(anggaranPerSlot / jumlahPorsi)}/porsi)
                        </div>
                    )}

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                        {days.map((day) => {
                            const sahur = day.sahur;
                            const buka = day.buka_puasa;
                            const sahurDone = sahur?.status_logistik === 'diterima_di_pos';
                            const bukaDone = buka?.status_logistik === 'diterima_di_pos';
                            const bothDone = sahurDone && bukaDone;
                            const someBooked = day.is_booked;

                            let dayBorder = 'border-gray-200';
                            if (bothDone) dayBorder = 'border-green-500';
                            else if (someBooked) dayBorder = 'border-emerald-400';

                            return (
                                <div
                                    key={day.hari_ramadhan}
                                    className={`rounded-xl border-2 ${dayBorder} bg-white shadow-sm`}
                                >
                                    <div className="border-b border-gray-100 bg-gray-50 px-4 py-3 text-center">
                                        <span className="text-lg font-extrabold text-gray-800">
                                            Hari #{day.hari_ramadhan}
                                        </span>
                                        {bothDone && (
                                            <span className="ml-2 text-sm font-bold text-green-600">✓ Selesai</span>
                                        )}
                                        <div className="mt-0.5 text-xs font-medium text-gray-500">
                                            {day.hari_name}, {day.tanggal}
                                        </div>
                                    </div>

                                    <div className="divide-y divide-gray-100">
                                        <MealSection
                                            label="SAHUR"
                                            icon="🌅"
                                            color="border-l-indigo-500"
                                            bg="bg-indigo-50"
                                            booking={sahur}
                                            isSecurity={isSecurity}
                                            isAdmin={isAdmin}
                                            done={sahurDone}
                                            defaultNominal={anggaranPerSlot}
                                        />
                                        <MealSection
                                            label="BUKA"
                                            icon="🌇"
                                            color="border-l-orange-500"
                                            bg="bg-orange-50"
                                            booking={buka}
                                            isSecurity={isSecurity}
                                            isAdmin={isAdmin}
                                            done={bukaDone}
                                            defaultNominal={anggaranPerSlot}
                                        />
                                    </div>

                                    {!someBooked && (
                                        <div className="px-4 py-3 text-center text-xs text-gray-400">
                                            Belum ada booking
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}

function MealSection({ label, icon, color, bg, booking, isSecurity, isAdmin, done, defaultNominal }) {
    const [editing, setEditing] = useState(false);
    const [value, setValue] = useState('');

    const nominal = booking ? booking.nominal_dana : defaultNominal;

    const startEdit = () => {
        if (!booking || !isAdmin || done) return;
        setValue(String(nominal));
        setEditing(true);
    };

    const save = () => {
        const newVal = parseInt(value.replace(/\D/g, ''), 10);
        if (isNaN(newVal) || newVal < 1000) {
            setEditing(false);
            return;
        }
        router.patch(route('logistik.update-nominal', booking.id), {
            nominal_dana: newVal,
        }, {
            preserveScroll: true,
            onFinish: () => setEditing(false),
        });
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') save();
        if (e.key === 'Escape') setEditing(false);
    };

    return (
        <div className={`border-l-4 ${color} ${booking ? bg : ''} px-4 py-3`}>
            <div className="mb-1 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wide text-gray-500">
                    {icon} {label}
                </span>
                <div className="flex items-center gap-1.5">
                    {editing ? (
                        <input
                            autoFocus
                            type="text"
                            value={value}
                            onChange={(e) => setValue(e.target.value)}
                            onBlur={save}
                            onKeyDown={handleKeyDown}
                            className="w-24 rounded border border-indigo-300 px-1 py-0.5 text-xs text-right font-bold text-indigo-700 focus:outline-none focus:ring-1 focus:ring-indigo-400"
                        />
                    ) : (
                        <span className="flex items-center gap-1">
                            {isAdmin && booking && !done && (
                                <button
                                    onClick={startEdit}
                                    className="rounded bg-indigo-100 px-2 py-0.5 text-[10px] font-bold text-indigo-700 hover:bg-indigo-200"
                                    title="Ubah nominal"
                                >
                                    Rp {formatRupiah(nominal)} ✏️
                                </button>
                            )}
                            {(!isAdmin || !booking || done) && (
                                <span className="text-[10px] font-bold text-gray-500">
                                    Rp {formatRupiah(nominal)}
                                </span>
                            )}
                        </span>
                    )}
                    {done && (
                        <span className="text-[10px] font-bold text-green-600">✓ Diterima</span>
                    )}
                    {booking && !done && booking.status_logistik && (
                        <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                            logistikBadge[booking.status_logistik] || 'bg-gray-100 text-gray-600'
                        }`}>
                            {booking.status_logistik.replace(/_/g, ' ')}
                        </span>
                    )}
                </div>
            </div>

            {booking ? (
                <div className="space-y-1 text-[11px] leading-tight">
                    <div className="font-semibold text-gray-800">
                        {booking.user_name}
                    </div>
                    {!isSecurity && (
                        <div className="text-gray-400">{booking.invoice_code}</div>
                    )}
                    {booking.nama_pos && (
                        <div className="font-medium text-indigo-600">
                            {booking.nama_pos}
                        </div>
                    )}
                    {booking.keterangan_lokasi && (
                        <div className="italic text-gray-500">
                            {booking.keterangan_lokasi}
                        </div>
                    )}
                </div>
            ) : (
                <div className="text-[11px] text-gray-400">Kosong (Rp {formatRupiah(nominal)} default)</div>
            )}
        </div>
    );
}
