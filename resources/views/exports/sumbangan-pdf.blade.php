<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Laporan Sumbangan</title>
    <style>
        body { font-family: 'DejaVu Sans', sans-serif; font-size: 10px; color: #333; }
        h1 { text-align: center; font-size: 18px; margin-bottom: 5px; }
        .periode { text-align: center; color: #666; margin-bottom: 20px; font-size: 12px; }
        table { width: 100%; border-collapse: collapse; margin-bottom: 15px; }
        th { background: #2563eb; color: #fff; padding: 6px 4px; text-align: left; font-size: 9px; }
        td { padding: 4px; border-bottom: 1px solid #e2e8f0; font-size: 9px; }
        tr:nth-child(even) { background: #f8fafc; }
        .verified { color: #16a34a; font-weight: bold; }
        .pending { color: #ca8a04; font-weight: bold; }
        .summary { margin-top: 15px; padding: 10px; background: #f0fdf4; border: 1px solid #86efac; border-radius: 5px; font-size: 11px; }
        .summary strong { color: #16a34a; }
    </style>
</head>
<body>
    <h1>Laporan Sumbangan Sukarela Ramadhan 2027</h1>
    <p class="periode">{{ now()->format('d F Y H:i') }}</p>

    <table>
        <thead>
            <tr>
                <th>Invoice</th>
                <th>Warga</th>
                <th>Jenis</th>
                <th>Detail</th>
                <th>Status</th>
                <th>Tanggal</th>
            </tr>
        </thead>
        <tbody>
            @forelse ($data as $row)
            <tr>
                <td>{{ $row->invoice_code }}</td>
                <td>{{ $row->user?->name ?? '-' }}</td>
                <td>{{ $row->jenis_sumbangan }}</td>
                <td>{{ $row->detail_barang_nominal }}</td>
                <td class="{{ $row->is_verified ? 'verified' : 'pending' }}">
                    {{ $row->is_verified ? 'Terverifikasi' : 'Pending' }}
                </td>
                <td>{{ $row->created_at?->format('d/m/Y H:i') }}</td>
            </tr>
            @empty
            <tr>
                <td colspan="6" style="text-align:center;padding:20px;">Tidak ada data</td>
            </tr>
            @endforelse
        </tbody>
    </table>

    <div class="summary">
        <strong>Terverifikasi: {{ $totalVerified }}</strong> |
        Pending: {{ $totalPending }} |
        Total: {{ $data->count() }}
    </div>
</body>
</html>
