<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Laporan Transaksi</title>
    <style>
        body { font-family: 'DejaVu Sans', sans-serif; font-size: 10px; color: #333; }
        h1 { text-align: center; font-size: 18px; margin-bottom: 5px; }
        .periode { text-align: center; color: #666; margin-bottom: 20px; font-size: 12px; }
        table { width: 100%; border-collapse: collapse; margin-bottom: 15px; }
        th { background: #2563eb; color: #fff; padding: 6px 4px; text-align: left; font-size: 9px; }
        td { padding: 4px; border-bottom: 1px solid #e2e8f0; font-size: 9px; }
        tr:nth-child(even) { background: #f8fafc; }
        .summary { margin-top: 15px; padding: 10px; background: #f0fdf4; border: 1px solid #86efac; border-radius: 5px; font-size: 11px; }
        .summary strong { color: #16a34a; }
    </style>
</head>
<body>
    <h1>Laporan Transaksi Ramadhan 2027</h1>
    <p class="periode">Periode: {{ $periode }} | {{ now()->format('d F Y H:i') }}</p>

    <table>
        <thead>
            <tr>
                <th>Invoice</th>
                <th>Warga</th>
                <th>Tanggal</th>
                <th>Hari Ke-</th>
                <th>Waktu</th>
                <th>Nominal</th>
                <th>Metode</th>
                <th>Status</th>
                <th>Lokasi Pos</th>
                <th>Logistik</th>
            </tr>
        </thead>
        <tbody>
            @forelse ($data as $row)
            <tr>
                <td>{{ $row->invoice_code }}</td>
                <td>{{ $row->user?->name ?? '-' }}</td>
                <td>{{ $row->tanggal_masehi?->format('d/m/Y') }}</td>
                <td>{{ $row->hari_ramadhan }}</td>
                <td>{{ $row->waktu_makan }}</td>
                <td>{{ $row->nominal_dana ? 'Rp ' . number_format($row->nominal_dana, 0, ',', '.') : '-' }}</td>
                <td>{{ $row->metode_bayar }}</td>
                <td>{{ $row->status_booking }}</td>
                <td>{{ $row->lokasiPos?->nama_pos ?? '-' }}</td>
                <td>{{ $row->status_logistik }}</td>
            </tr>
            @empty
            <tr>
                <td colspan="10" style="text-align:center;padding:20px;">Tidak ada data</td>
            </tr>
            @endforelse
        </tbody>
    </table>

    <div class="summary">
        <strong>Total Dana Terkumpul: Rp {{ number_format($totalDana, 0, ',', '.') }}</strong> |
        Total Transaksi: {{ $data->count() }}
    </div>
</body>
</html>
