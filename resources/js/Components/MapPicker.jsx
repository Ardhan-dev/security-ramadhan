import { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents, useMap } from 'react-leaflet';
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

function MapClickHandler({ onClick }) {
    useMapEvents({
        click(e) {
            onClick(e.latlng);
        },
    });
    return null;
}

function MapViewUpdater({ center }) {
    const map = useMap();
    useEffect(() => {
        if (center) {
            map.setView(center, map.getZoom());
        }
    }, [center, map]);
    return null;
}

export default function MapPicker({ latitude, longitude, onLatChange, onLngChange }) {
    const markerRef = useRef(null);
    const hasPosition = latitude && longitude;
    const center = hasPosition ? [parseFloat(latitude), parseFloat(longitude)] : [-6.8436, 107.4972];

    const handleMapClick = (latlng) => {
        onLatChange(latlng.lat.toFixed(6));
        onLngChange(latlng.lng.toFixed(6));
    };

    const handleDragEnd = () => {
        const marker = markerRef.current;
        if (marker) {
            const latlng = marker.getLatLng();
            onLatChange(latlng.lat.toFixed(6));
            onLngChange(latlng.lng.toFixed(6));
        }
    };

    return (
        <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Latitude</label>
                    <input
                        type="number"
                        step="any"
                        value={latitude}
                        onChange={(e) => onLatChange(e.target.value)}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                        placeholder="-6.8436"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Longitude</label>
                    <input
                        type="number"
                        step="any"
                        value={longitude}
                        onChange={(e) => onLngChange(e.target.value)}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                        placeholder="107.4972"
                    />
                </div>
            </div>

            <div className="h-80 w-full overflow-hidden rounded-lg border border-gray-300">
                <MapContainer
                    center={center}
                    zoom={15}
                    className="h-full w-full"
                    scrollWheelZoom={true}
                >
                    <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />
                    <MapClickHandler onClick={handleMapClick} />
                    {hasPosition && (
                        <Marker
                            draggable={true}
                            position={center}
                            ref={markerRef}
                            eventHandlers={{ dragend: handleDragEnd }}
                        />
                    )}
                    <MapViewUpdater center={center} />
                </MapContainer>
            </div>
        </div>
    );
}
