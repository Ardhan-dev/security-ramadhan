import React, { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, usePage, router } from '@inertiajs/react';
import PrimaryButton from '@/Components/PrimaryButton';
import InputError from '@/Components/InputError';

const months = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];

function formatRupiah(n) {
    return new Intl.NumberFormat('id-ID').format(n);
}

export default function WargaKalender({ bookings, tahunPeriode, anggaranPerSlot, jumlahPorsi, hargaPerPorsi }) {
    const { auth, errors: pageErrors } = usePage().props;
    const [tanggal, setTanggal] = useState('');
    const [sahur, setSahur] = useState(false);
    const [buka, setBuka] = useState(false);
    const [metodeBayar, setMetodeBayar] = useState('instant');
    const [alasan, setAlasan] = useState('');
    const [processing, setProcessing] = useState(false);
    const [errors, setErrors] = useState({});

    const selectedSlots = [];
    if (sahur) selectedSlots.push('sahur');
    if (buka) selectedSlots.push('buka_puasa');

    const today = new Date();
    const [currentMonth, setCurrentMonth] = React.useState(today.getMonth());
    const [currentYear, setCurrentYear] = React.useState(today.getFullYear());

    const userBookings = bookings.filter((b) => b.user_id === auth.user.id);
    const lockedDates = bookings
        .filter((b) => b.user_id !== auth.user.id && ['pending', 'reserved', 'lunas'].includes(b.status_booking))
        .map((b) => b.tanggal_masehi);

    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();

    const submitBooking = (e) => {
        e.preventDefault();
        const waktuMakan = [];
        if (sahur) waktuMakan.push('sahur');
        if (buka) waktuMakan.push('buka_puasa');
        if (waktuMakan.length === 0) return;
        setProcessing(true);
        setErrors({});
        router.post(route('warga.booking'), {
            tanggal_masehi: tanggal,
            sahur,
            buka_puasa: buka,
            metode_bayar: metodeBayar,
            alasan_komitmen: alasan,
            waktu_makan: waktuMakan,
        }, {
            onFinish: () => setProcessing(false),
            onError: (errs) => setErrors(errs),
        });
    };

    const selectDate = (day) => {
        const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        setTanggal(dateStr);
    };

    const isDateLocked = (day) => {
        const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        return lockedDates.includes(dateStr);
    };

    const isDateBookedByMe = (day) => {
        const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        return userBookings.some((b) => b.tanggal_masehi === dateStr);
    };

    const myBookingOnDate = (day) => {
        const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        return userBookings.find((b) => b.tanggal_masehi === dateStr);
    };

    const prevMonth = () => {
        if (currentMonth === 0) {
            setCurrentMonth(11);
            setCurrentYear(currentYear - 1);
        } else {
            setCurrentMonth(currentMonth - 1);
        }
    };

    const nextMonth = () => {
        if (currentMonth === 11) {
            setCurrentMonth(0);
            setCurrentYear(currentYear + 1);
        } else {
            setCurrentMonth(currentMonth + 1);
        }
    };

    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Kalender Katering Ramadan {tahunPeriode}</h2>}
        >
            <Head title="Kalender Booking" />

            <div className="py-12">
                <div className="mx-auto max-w-5xl sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                        <div className="lg:col-span-2">
                            <div className="rounded-lg bg-white p-6 shadow-sm">
                                <div className="mb-4 flex items-center justify-between">
                                    <button onClick={prevMonth} className="rounded-lg px-3 py-1 text-gray-600 hover:bg-gray-100">
                                        &larr;
                                    </button>
                                    <h3 className="text-lg font-semibold">{months[currentMonth]} {currentYear}</h3>
                                    <button onClick={nextMonth} className="rounded-lg px-3 py-1 text-gray-600 hover:bg-gray-100">
                                        &rarr;
                                    </button>
                                </div>

                                <div className="grid grid-cols-7 gap-1 text-center text-sm font-medium text-gray-500">
                                    {['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'].map((d) => (
                                        <div key={d} className="py-2">{d}</div>
                                    ))}
                                </div>

                                <div className="grid grid-cols-7 gap-1 text-center">
                                    {Array.from({ length: firstDayOfMonth }).map((_, i) => (
                                        <div key={`empty-${i}`} />
                                    ))}
                                    {Array.from({ length: daysInMonth }).map((_, i) => {
                                        const day = i + 1;
                                        const locked = isDateLocked(day);
                                        const mine = isDateBookedByMe(day);
                                        const myBooking = myBookingOnDate(day);
                                        const selected = tanggal === `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

                                        return (
                                            <button
                                                key={day}
                                                disabled={locked && !mine}
                                                onClick={() => selectDate(day)}
                                                className={`relative rounded-lg p-3 text-sm transition ${
                                                    selected
                                                        ? 'bg-indigo-600 text-white'
                                                        : mine
                                                            ? 'bg-green-100 text-green-800'
                                                            : locked
                                                                ? 'cursor-not-allowed bg-red-50 text-red-300'
                                                                : 'hover:bg-indigo-50'
                                                }`}
                                            >
                                                {day}
                                                {myBooking && (
                                                    <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-green-500" />
                                                )}
                                            </button>
                                        );
                                    })}
                                </div>

                    <div className="mt-4 flex flex-wrap gap-4 text-xs text-gray-500">
                        <div className="flex items-center gap-1">
                            <div className="h-3 w-3 rounded bg-green-100" /> Tersedia
                        </div>
                        <div className="flex items-center gap-1">
                            <div className="h-3 w-3 rounded bg-red-50" /> Terisi
                        </div>
                        <div className="flex items-center gap-1">
                            <div className="h-3 w-3 rounded bg-indigo-600" /> Dipilih
                        </div>
                        <div className="flex items-center gap-1">
                            <div className="h-3 w-3 rounded-full bg-green-500" /> Booking saya
                        </div>
                    </div>

                    <div className="mt-4 rounded-lg bg-indigo-50 p-3 text-sm text-indigo-800">
                        <span className="font-bold">Rp {formatRupiah(anggaranPerSlot)}</span> per slot
                        ({jumlahPorsi} satpam aktif &times; Rp {formatRupiah(hargaPerPorsi)}/porsi)
                    </div>
                            </div>

                            {userBookings.length > 0 && (
                                <div className="mt-4 space-y-3">
                                    <h4 className="text-sm font-semibold text-gray-700">Booking Saya ({userBookings.length})</h4>
                                    {userBookings.map((b) => (
                                        <div key={b.id} className={`rounded-lg border-l-4 p-3 text-sm shadow-sm ${
                                            b.status_booking === 'lunas' ? 'border-l-green-500 bg-green-50' :
                                            b.status_booking === 'pending' ? 'border-l-yellow-500 bg-yellow-50' :
                                            b.status_booking === 'reserved' ? 'border-l-blue-500 bg-blue-50' :
                                            'border-l-gray-300 bg-gray-50'
                                        }`}>
                                            <div className="flex items-center justify-between">
                                                <div className="font-bold text-gray-900">{b.invoice_code}</div>
                                                <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                                                    b.status_booking === 'lunas' ? 'bg-green-200 text-green-800' :
                                                    b.status_booking === 'pending' ? 'bg-yellow-200 text-yellow-800' :
                                                    b.status_booking === 'reserved' ? 'bg-blue-200 text-blue-800' :
                                                    'bg-gray-200 text-gray-600'
                                                }`}>
                                                    {b.status_booking}
                                                </span>
                                            </div>
                                            <div className="mt-1 text-xs text-gray-600">
                                                {b.tanggal_masehi} — <span className="font-semibold capitalize">{b.waktu_makan}</span>
                                                {b.nominal_dana && ` — Rp ${Number(b.nominal_dana).toLocaleString('id-ID')}`}
                                            </div>
                                            {b.status_booking === 'pending' && (
                                                <form
                                                    onSubmit={(e) => {
                                                        e.preventDefault();
                                                        const file = e.target.querySelector('input[type=file]').files[0];
                                                        if (!file) return;
                                                        router.post(route('transaksi.upload-bukti', b.id), { bukti_transfer: file });
                                                    }}
                                                    className="mt-2 flex items-center gap-2"
                                                >
                                                    <input type="file" accept="image/jpeg,image/png,image/jpg"
                                                        className="text-xs text-gray-600 file:mr-2 file:rounded file:border-0 file:bg-white file:px-3 file:py-1 file:text-xs file:font-medium file:text-indigo-700 file:shadow-sm file:ring-1 file:ring-gray-300"
                                                        required />
                                                    <button type="submit"
                                                        className="rounded-md bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white shadow-sm hover:bg-indigo-700">
                                                        Upload Bukti
                                                    </button>
                                                </form>
                                            )}
                                            {b.bukti_transfer && (
                                                <p className="mt-1 text-xs text-green-600">✓ Bukti transfer sudah diupload</p>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div>
                            <div className="rounded-lg bg-white p-6 shadow-sm">
                                <h3 className="mb-4 text-lg font-semibold">Form Pemesanan</h3>
                                <form onSubmit={submitBooking} className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Tanggal</label>
                                        <p className="mt-1 rounded-md bg-gray-50 px-3 py-2 text-sm text-gray-900">
                                            {tanggal || 'Pilih tanggal di kalender'}
                                        </p>
                                        <InputError message={errors.tanggal_masehi} />
                                    </div>

                                    {tanggal && (
                                        <div className="rounded-lg bg-green-50 p-3 text-center text-sm font-bold text-green-800">
                                            Rp {formatRupiah(anggaranPerSlot)} (untuk {jumlahPorsi} satpam)
                                        </div>
                                    )}

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Waktu Makan</label>
                                        <div className="mt-2 flex gap-4">
                                            <label className="flex cursor-pointer items-center gap-2 rounded-lg border bg-white px-4 py-3 text-sm font-medium hover:bg-indigo-50 has-[:checked]:border-indigo-500 has-[:checked]:bg-indigo-50">
                                                <input
                                                    type="checkbox"
                                                    checked={sahur}
                                                    onChange={(e) => setSahur(e.target.checked)}
                                                    className="h-4 w-4 rounded border-gray-300 text-indigo-600"
                                                />
                                                Sahur
                                            </label>
                                            <label className="flex cursor-pointer items-center gap-2 rounded-lg border bg-white px-4 py-3 text-sm font-medium hover:bg-orange-50 has-[:checked]:border-orange-500 has-[:checked]:bg-orange-50">
                                                <input
                                                    type="checkbox"
                                                    checked={buka}
                                                    onChange={(e) => setBuka(e.target.checked)}
                                                    className="h-4 w-4 rounded border-gray-300 text-orange-600"
                                                />
                                                Buka Puasa
                                            </label>
                                        </div>
                                        {selectedSlots.length > 0 && (
                                            <p className="mt-2 text-xs text-gray-500">
                                                Total: Rp {(anggaranPerSlot * selectedSlots.length).toLocaleString('id-ID')}
                                                ({selectedSlots.length} slot &times; Rp {anggaranPerSlot.toLocaleString('id-ID')})
                                            </p>
                                        )}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Metode Bayar</label>
                                        <select
                                            value={metodeBayar}
                                            onChange={(e) => setMetodeBayar(e.target.value)}
                                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                        >
                                            <option value="instant">Transfer Instant (Lock 30 Menit)</option>
                                            <option value="komitmen">Bayar Nanti / Titip ke Pengurus (Lock 24 Jam)</option>
                                        </select>
                                    </div>

                                    {metodeBayar === 'komitmen' && (
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700">
                                                Alasan / Janji Bayar <span className="text-red-500">*</span>
                                            </label>
                                            <textarea
                                                value={alasan}
                                                onChange={(e) => setAlasan(e.target.value)}
                                                rows={3}
                                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                                placeholder="Contoh: Akan ditransfer nanti malam setelah gajian..."
                                            />
                                            <InputError message={errors.alasan_komitmen} />
                                        </div>
                                    )}

                                    <PrimaryButton disabled={processing || !tanggal || selectedSlots.length === 0} className="w-full justify-center">
                                        {processing ? 'Memproses...' : 'Pesan Sekarang'}
                                    </PrimaryButton>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
