import { Dialog, DialogTitle, DialogContent } from "@mui/material"
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet"
import "leaflet/dist/leaflet.css"
import { useState } from "react"

function ClickHandler({ onSelect }: any) {
  useMapEvents({
    click(e) {
      onSelect(e.latlng)
    }
  })
  return null
}

export function LocationPicker({ open, onClose, onSelect }: any) {
  const [selected, setSelected] = useState<any>(null)

  const handleSelect = (coords: any) => {
    setSelected(coords)
    onSelect(coords) // devolve para o formulário
    onClose()
  }

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
      <DialogTitle>Selecione a Localização</DialogTitle>
      <DialogContent>
        <MapContainer
          center={[-15.78, -47.93]}
          zoom={4}
          style={{ height: 400, borderRadius: 12 }}
        >
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

          <ClickHandler onSelect={handleSelect} />

          {selected && <Marker position={[selected.lat, selected.lng]} />}
        </MapContainer>
      </DialogContent>
    </Dialog>
  )
}
