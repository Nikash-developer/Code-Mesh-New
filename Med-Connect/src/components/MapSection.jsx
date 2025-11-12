import React from 'react'
import { MapContainer, TileLayer, Marker, Popup, CircleMarker } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'

export default function MapSection({ userLocation, pharmacies }){
  const center = userLocation ? [userLocation.lat, userLocation.lng] : [19.0760, 72.8777]
  return (
    <div className="w-full h-96 rounded-2xl shadow-lg overflow-hidden border-4 border-white">
      <MapContainer center={center} zoom={13} className="leaflet-container">
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        {userLocation && <CircleMarker center={center} radius={8}><Popup>Your location</Popup></CircleMarker>}
        {pharmacies.map(p => (
          <Marker key={p.id} position={[p.lat, p.lng]}>
            <Popup><strong>{p.name}</strong><br/>{p.phone}</Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  )
}
