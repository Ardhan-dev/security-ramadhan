import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const defaultIcon = new L.Icon({
    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41],
});

L.Marker.prototype.options.icon = defaultIcon;

export default function MasterPosSecurityIndex({ masterPos, mapEnabled }) {
    const [viewMode, setViewMode] = useState('table');

    const handleSearch = (e) => {
        e.preventDefault();
        const form = new FormData(e.target);
        router.get(route('admin.master-pos.index'), Object.fromEntries(form));
    };

    const hasLocation = (item) => item.latitude && item.longitude;
    const positions = masterPos.data.filter(hasLocation);
    const mapCenter = positions.length > 0
        ? [positions[0].latitude, positions[0].longitude]
        : [-6.8436, 107.4972];

    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Master Pos Security</h2>}
        >
            <Head title="Master Pos Security" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="mb-4 flex items-center justify-between">
                        <form onSubmit={handleSearch} className="flex gap-2">
                            <TextInput name="search" placeholder="Cari nama pos..." className="w-64" />
                            <PrimaryButton type="submit">Cari</PrimaryButton>
                        </form>
                        <div className="flex gap-2">
                            {mapEnabled && (
                                <button
                                    onClick={() => setViewMode(viewMode === 'table' ? 'map' : 'table')}
                                    className={`rounded-lg px-4 py-2 text-sm font-medium ${
                                        viewMode === 'map'
                                            ? 'bg-indigo-600 text-white'
                                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                    }`}
                                >
                                    {viewMode === 'table' ? 'Lihat Peta' : 'Lihat Tabel'}
                                </button>
                            )}
                            <Link
                                href={route('admin.master-pos.create')}
                                className="rounded-lg bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700"
                            >
                                + Tambah Pos
                            </Link>
                        </div>
                    </div>

                    {mapEnabled && viewMode === 'map' ? (
                        <div className="overflow-hidden rounded-lg bg-white shadow-sm">
                            <div className="h-[500px] w-full">
                                <MapContainer
                                    center={mapCenter}
                                    zoom={13}
                                    className="h-full w-full"
                                    scrollWheelZoom={true}
                                >
                                    <TileLayer
                                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                    />
                                    {positions.map((item) => (
                                        <Marker
                                            key={item.id}
                                            position={[item.latitude, item.longitude]}
                                        >
                                            <Popup>
                                                <div className="text-sm">
                                                    <p className="font-semibold">{item.nama_pos}</p>
                                                    {item.keterangan_lokasi && (
                                                        <p className="mt-1 text-gray-600">{item.keterangan_lokasi}</p>
                                                    )}
                                                    <p className="mt-1 text-xs text-gray-400">
                                                        {item.latitude}, {item.longitude}
                                                    </p>
                                                    <Link
                                                        href={`/admin/master-pos/${item.id}/edit`}
                                                        className="mt-2 inline-block text-indigo-600 hover:text-indigo-900"
                                                    >
                                                        Edit
                                                    </Link>
                                                </div>
                                            </Popup>
                                        </Marker>
                                    ))}
                                </MapContainer>
                            </div>
                            {positions.length === 0 && (
                                <p className="p-4 text-center text-sm text-gray-500">
                                    Tidak ada pos dengan koordinat untuk ditampilkan di peta.
                                </p>
                            )}
                        </div>
                    ) : (
                        <>
                            <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                                <table className="min-w-full divide-y divide-gray-200">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Nama Pos</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Latitude</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Longitude</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Keterangan</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Aksi</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-200 bg-white">
                                        {masterPos.data.map((item) => (
                                            <tr key={item.id} className="hover:bg-gray-50">
                                                <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-gray-900">{item.nama_pos}</td>
                                                <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">{item.latitude || '-'}</td>
                                                <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">{item.longitude || '-'}</td>
                                                <td className="max-w-xs truncate px-6 py-4 text-sm text-gray-500">{item.keterangan_lokasi || '-'}</td>
                                                <td className="whitespace-nowrap px-6 py-4 text-sm">
                                                    <Link
                                                        href={`/admin/master-pos/${item.id}/edit`}
                                                        className="mr-2 text-indigo-600 hover:text-indigo-900"
                                                    >
                                                        Edit
                                                    </Link>
                                                    <button
                                                        onClick={() => {
                                                            if (confirm('Hapus pos security ini?')) {
                                                                router.delete(route('admin.master-pos.destroy', { master_po: item.id }));
                                                            }
                                                        }}
                                                        className="text-red-600 hover:text-red-900"
                                                    >
                                                        Hapus
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                        {masterPos.data.length === 0 && (
                                            <tr>
                                                <td colSpan="5" className="px-6 py-10 text-center text-sm text-gray-500">
                                                    Tidak ada pos security ditemukan.
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>

                            {masterPos.links && (
                                <div className="mt-4 flex justify-center gap-1">
                                    {masterPos.links.map((link, i) => (
                                        <button
                                            key={i}
                                            onClick={() => router.get(link.url)}
                                            disabled={!link.url}
                                            className={`rounded px-3 py-1 text-sm ${
                                                link.active
                                                    ? 'bg-indigo-600 text-white'
                                                    : link.url
                                                        ? 'bg-white text-gray-700 hover:bg-gray-100'
                                                        : 'cursor-not-allowed bg-gray-100 text-gray-400'
                                            }`}
                                            dangerouslySetInnerHTML={{ __html: link.label }}
                                        />
                                    ))}
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
