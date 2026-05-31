<?php

namespace App\Http\Controllers;

use App\Models\SumbanganSukarela;
use App\Models\TransaksiDanJadwal;
use Dompdf\Dompdf;
use Dompdf\Options;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Response;
use Illuminate\Support\Facades\View;

class ExportController extends Controller
{
    public function transaksiCsv(Request $request)
    {
        $query = TransaksiDanJadwal::with(['user', 'lokasiPos', 'petugasSecurity']);

        if ($request->filled('tahun_periode')) {
            $query->where('tahun_periode', $request->tahun_periode);
        }
        if ($request->filled('status_booking')) {
            $query->where('status_booking', $request->status_booking);
        }

        $data = $query->latest()->get();

        $headers = [
            'Content-Type' => 'text/csv; charset=UTF-8',
            'Content-Disposition' => 'attachment; filename="transaksi-export.csv"',
        ];

        $callback = function () use ($data) {
            $handle = fopen('php://output', 'w');
            fputs($handle, "\xEF\xBB\xBF");

            fputcsv($handle, [
                'Invoice', 'Warga', 'Tanggal', 'Hari Ramadhan',
                'Waktu Makan', 'Nominal', 'Metode Bayar', 'Status Booking',
                'Lokasi Pos', 'Status Logistik', 'Dibuat'
            ], ';');

            foreach ($data as $row) {
                fputcsv($handle, [
                    $row->invoice_code,
                    $row->user?->name ?? '-',
                    $row->tanggal_masehi?->format('d/m/Y'),
                    $row->hari_ramadhan,
                    $row->waktu_makan,
                    $row->nominal_dana ? number_format($row->nominal_dana, 0, ',', '.') : '0',
                    $row->metode_bayar,
                    $row->status_booking,
                    $row->lokasiPos?->nama_pos ?? '-',
                    $row->status_logistik,
                    $row->created_at?->format('d/m/Y H:i'),
                ], ';');
            }

            fclose($handle);
        };

        return Response::stream($callback, 200, $headers);
    }

    public function transaksiPdf(Request $request)
    {
        $query = TransaksiDanJadwal::with(['user', 'lokasiPos', 'petugasSecurity']);

        if ($request->filled('tahun_periode')) {
            $query->where('tahun_periode', $request->tahun_periode);
        }
        if ($request->filled('status_booking')) {
            $query->where('status_booking', $request->status_booking);
        }

        $data = $query->latest()->get();
        $totalDana = $data->sum('nominal_dana');
        $periode = $request->tahun_periode ?? 'Semua Periode';

        $html = View::make('exports.transaksi-pdf', compact('data', 'totalDana', 'periode'))->render();

        $options = new Options();
        $options->set('defaultFont', 'DejaVu Sans');
        $options->set('isRemoteEnabled', true);

        $dompdf = new Dompdf($options);
        $dompdf->loadHtml($html);
        $dompdf->setPaper('A4', 'landscape');
        $dompdf->render();

        return Response::stream(
            fn () => $dompdf->output(),
            200,
            ['Content-Type' => 'application/pdf', 'Content-Disposition' => 'attachment; filename="laporan-transaksi.pdf"']
        );
    }

    public function sumbanganCsv(Request $request)
    {
        $query = SumbanganSukarela::with('user');

        if ($request->filled('is_verified')) {
            $query->where('is_verified', $request->boolean('is_verified'));
        }

        $data = $query->latest()->get();

        $headers = [
            'Content-Type' => 'text/csv; charset=UTF-8',
            'Content-Disposition' => 'attachment; filename="sumbangan-export.csv"',
        ];

        $callback = function () use ($data) {
            $handle = fopen('php://output', 'w');
            fputs($handle, "\xEF\xBB\xBF");

            fputcsv($handle, [
                'Invoice', 'Warga', 'Jenis Sumbangan',
                'Detail', 'Verified', 'Dibuat'
            ], ';');

            foreach ($data as $row) {
                fputcsv($handle, [
                    $row->invoice_code,
                    $row->user?->name ?? '-',
                    $row->jenis_sumbangan,
                    $row->detail_barang_nominal,
                    $row->is_verified ? 'Ya' : 'Tidak',
                    $row->created_at?->format('d/m/Y H:i'),
                ], ';');
            }

            fclose($handle);
        };

        return Response::stream($callback, 200, $headers);
    }

    public function sumbanganPdf(Request $request)
    {
        $query = SumbanganSukarela::with('user');

        if ($request->filled('is_verified')) {
            $query->where('is_verified', $request->boolean('is_verified'));
        }

        $data = $query->latest()->get();
        $totalVerified = $data->where('is_verified', true)->count();
        $totalPending = $data->where('is_verified', false)->count();

        $html = View::make('exports.sumbangan-pdf', compact('data', 'totalVerified', 'totalPending'))->render();

        $options = new Options();
        $options->set('defaultFont', 'DejaVu Sans');
        $options->set('isRemoteEnabled', true);

        $dompdf = new Dompdf($options);
        $dompdf->loadHtml($html);
        $dompdf->setPaper('A4', 'portrait');
        $dompdf->render();

        return Response::stream(
            fn () => $dompdf->output(),
            200,
            ['Content-Type' => 'application/pdf', 'Content-Disposition' => 'attachment; filename="laporan-sumbangan.pdf"']
        );
    }
}
