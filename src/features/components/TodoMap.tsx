import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "./leafletIconFix";
import { useQuery } from "@tanstack/react-query";
import { getTodos } from "../api/getTodos";
import { PRIORITY_COLORS } from "../../core/theme/constants";




function pin(hex: string) {
  const svg = encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='32' height='48' viewBox='0 0 32 48'>
      <path fill='${hex}' stroke='#555' d='M16 0c8.8 0 16 7.2 16 16 0 12-16 32-16 32S0 28 0 16C0 7.2 7.2 0 16 0z'/>
      <circle cx='16' cy='16' r='6' fill='white'/>
    </svg>`
  );
  return L.icon({ iconUrl: `data:image/svg+xml,${svg}`, iconSize: [24, 36], iconAnchor: [12, 36], popupAnchor: [0, -28] });
}


export function TodoMap({ onOpen }: { onOpen: (id: string) => void }) {
  const { data } = useQuery({
    queryKey: ["todos", { page: 0, size: 999, q: "", status: "", priority: "", from: "", to: "" }],
    queryFn: () => getTodos({ page: 0, size: 999, q: "", status: "", priority: "", from: "", to: "" }),
  });

  return (
    <MapContainer center={[-15.78, -47.93]} zoom={4} style={{ height: 460, borderRadius: 12 }}>
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      {(data?.items ?? []).map((t) => (
        <Marker
          key={t.id}
          position={[t.location.lat, t.location.lng]}
          icon={pin(PRIORITY_COLORS[t.priority].bg)}
          eventHandlers={{ click: () => onOpen(t.id) }}
        >
          <Popup>{t.title}</Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
