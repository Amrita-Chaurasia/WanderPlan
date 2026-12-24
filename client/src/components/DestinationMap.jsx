
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
} from "react-leaflet";

import "leaflet/dist/leaflet.css";

function DestinationMap({ lat, lon, name, routeCoordinates }) {
  return (
    <div style={{ marginTop: "15px" }}>
      <MapContainer
        center={[lat, lon]}
        zoom={6}
        style={{
          height: "350px",
          width: "100%",
          borderRadius: "12px",
        }}
      >
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <Marker position={[lat, lon]}>
          <Popup>{name}</Popup>
        </Marker>

        {routeCoordinates && (
          <Polyline
            positions={routeCoordinates}
            pathOptions={{ color: "blue", weight: 5 }}
          />
        )}
      </MapContainer>
    </div>
  );
}

export default DestinationMap;
