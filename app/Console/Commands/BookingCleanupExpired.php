<?php

namespace App\Console\Commands;

use App\Models\AuditLog;
use App\Models\TransaksiDanJadwal;
use Carbon\Carbon;
use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;

#[Signature('booking:cleanup-expired')]
#[Description('Hapus booking yang sudah expired dan belum dikonfirmasi')]
class BookingCleanupExpired extends Command
{
    protected $description = 'Membersihkan booking yang sudah melewati batas waktu expired';

    public function handle()
    {
        $expired = TransaksiDanJadwal::where('status_booking', 'pending')
            ->where('booking_expired_at', '<', Carbon::now())
            ->get();

        $count = $expired->count();

        foreach ($expired as $booking) {
            $booking->update(['status_booking' => 'expired']);

            AuditLog::create([
                'user_id' => null,
                'aksi' => 'booking_expired_otomatis',
                'tabel' => 'transaksi_dan_jadwal',
                'record_id' => $booking->id,
                'deskripsi' => "Booking {$booking->invoice_code} expired otomatis",
            ]);
        }

        $this->info("[$count] booking expired telah dibersihkan.");

        return Command::SUCCESS;
    }
}
