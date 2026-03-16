import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'

// Fix for default pointer icons in Leaflet + React
import markerIcon from 'leaflet/dist/images/marker-icon.png'
import markerShadow from 'leaflet/dist/images/marker-shadow.png'

let DefaultIcon = L.icon({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41]
})
L.Marker.prototype.options.icon = DefaultIcon

export default function AppMap({ farms = [], pestReports = [], weatherData = [] }) {
  // Default center: Lilongwe, Malawi
  const center = [-13.9626, 33.7741]

  return (
    <div className="h-full w-full rounded-2xl overflow-hidden shadow-inner border border-gray-200">
      <MapContainer center={center} zoom={7} scrollWheelZoom={false} className="h-full w-full">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {/* Render Farms */}
        {farms.map(farm => (
          farm.latitude && farm.longitude && (
            <Marker key={farm.id} position={[farm.latitude, farm.longitude]}>
              <Popup>
                <div className="p-1">
                  <h4 className="font-bold text-green-700">{farm.farm_name}</h4>
                  <p className="text-xs">{farm.crop_type} - {farm.area_hectares} Ha</p>
                </div>
              </Popup>
            </Marker>
          )
        ))}

        {/* Render Pest Reports (Hotspots) */}
        {pestReports.map(report => (
          report.location_lat && report.location_lng && (
            <Circle 
              key={report.id} 
              center={[report.location_lat, report.location_lng]} 
              radius={5000} 
              pathOptions={{ color: 'red', fillColor: 'red', fillOpacity: 0.2 }}
            >
              <Popup>
                <div className="p-1">
                  <h4 className="font-bold text-red-600">Pest: {report.pest_type}</h4>
                  <p className="text-xs">Crop: {report.crop}</p>
                </div>
              </Popup>
            </Circle>
          )
        ))}

        {/* Render Rainfall Intensity (Mock representation) */}
        {weatherData.map(w => (
          w.rainfall > 0 && (
             <Circle 
               key={w.id}
               center={[-13.2, 34.0]} // Sample location per district
               radius={w.rainfall * 2000}
               pathOptions={{ color: 'blue', weight: 1, opacity: 0.1, fillColor: 'blue', fillOpacity: 0.05 }}
             />
          )
        ))}
      </MapContainer>
    </div>
  )
}
