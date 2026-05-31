<?php
require __DIR__ . '/vendor/autoload.php';
$app = require __DIR__ . '/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

$pos = App\Models\MasterPosSecurity::first();
if ($pos) {
    $pos->update([
        'latitude' => '-6.850000',
        'longitude' => '107.500000',
    ]);
    echo 'ID: ' . $pos->id . "\n";
    echo 'Nama: ' . $pos->nama_pos . "\n";
    echo 'Latitude: ' . $pos->fresh()->latitude . "\n";
    echo 'Longitude: ' . $pos->fresh()->longitude . "\n";
} else {
    echo 'No records found';
}
