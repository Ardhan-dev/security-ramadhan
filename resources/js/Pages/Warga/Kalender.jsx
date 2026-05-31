import React from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, usePage, useForm } from '@inertiajs/react';
import PrimaryButton from '@/Components/PrimaryButton';
import InputError from '@/Components/InputError';

const months = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];

export default function WargaKalender({ bookings, tahunPeriode }) {
    const { auth } = usePage().props;
    const { data, setData, post, processing, errors } = useForm({
        tanggal_masehi: '',
        waktu_makan: 'buka_puasa',
        metode_bayar: 'instant',
        alasan_komitmen: '',
    });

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
        post(route('warga.booking'));
    };

    const selectDate = (day) => {
        const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        setData('tanggal_masehi', dateStr);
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
                                        const selected = data.tanggal_masehi === `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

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

                                <div className="mt-4 flex gap-4 text-xs text-gray-500">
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
                            </div>

                            {userBookings.length > 0 && (
                                <div className="mt-4 rounded-lg bg-white p-4 shadow-sm">
                                    <h4 className="mb-2 text-sm font-semibold text-gray-700">Booking Saya:</h4>
                                    <div className="space-y-2">
                                        {userBookings.map((b) => (
                                            <div key={b.id} className="flex items-center justify-between rounded bg-gray-50 p-2 text-sm">
                                                <span>{b.tanggal_masehi} - <span className="capitalize">{b.waktu_makan}</span></span>
                                                <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                                                    b.status_booking === 'lunas' ? 'bg-green-100 text-green-800' :
                                                    b.status_booking === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                                    'bg-blue-100 text-blue-800'
                                                }`}>
                                                    {b.status_booking}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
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
                                            {data.tanggal_masehi || 'Pilih tanggal di kalender'}
                                        </p>
                                        <InputError message={errors.tanggal_masehi} />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Waktu Makan</label>
                                        <select
                                            value={data.waktu_makan}
                                            onChange={(e) => setData('waktu_makan', e.target.value)}
                                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                        >
                                            <option value="buka_puasa">Buka Puasa</option>
                                            <option value="sahur">Sahur</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Metode Bayar</label>
                                        <select
                                            value={data.metode_bayar}
                                            onChange={(e) => setData('metode_bayar', e.target.value)}
                                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                        >
                                            <option value="instant">Transfer Instant (Lock 30 Menit)</option>
                                            <option value="komitmen">Bayar Nanti / Titip ke Pengurus (Lock 24 Jam)</option>
                                        </select>
                                    </div>

                                    {data.metode_bayar === 'komitmen' && (
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700">
                                                Alasan / Janji Bayar <span className="text-red-500">*</span>
                                            </label>
                                            <textarea
                                                value={data.alasan_komitmen}
                                                onChange={(e) => setData('alasan_komitmen', e.target.value)}
                                                rows={3}
                                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                                placeholder="Contoh: Akan ditransfer nanti malam setelah gajian..."
                                            />
                                            <InputError message={errors.alasan_komitmen} />
                                        </div>
                                    )}

                                    <PrimaryButton disabled={processing || !data.tanggal_masehi} className="w-full justify-center">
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
