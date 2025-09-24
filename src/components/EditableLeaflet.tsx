import { useRef, useEffect, useState } from "react";
import { MapContainer, TileLayer } from "react-leaflet";
import { FeatureGroup } from "react-leaflet";
import { EditControl } from "react-leaflet-draw";
import L from "leaflet";
import { Box, Stack, Button } from "@mui/material";
import { GeoJsonObject } from "geojson";

const MapComponent = () => {
  const [features, setFeatures] = useState<GeoJsonObject[] | never[]>([])

  const featureGroupRef = useRef<L.FeatureGroup>(null);
  const drawControlRef = useRef<any>(null);

  const startDrawPoint = () => {
    drawControlRef.current._toolbars.draw._modes.marker.handler.enable();
  };

  const startDrawPolyline = () => {
    drawControlRef.current._toolbars.draw._modes.polyline.handler.enable();
  };

  const startEdit = () => {
    drawControlRef.current._toolbars.edit._modes.edit.handler.enable();
  };

  const startDelete = () => {
    drawControlRef.current._toolbars.edit._modes.remove.handler.enable();
  };

  useEffect(() => {
    if (!featureGroupRef.current) return;

    const layerGroup = featureGroupRef.current;
    layerGroup.clearLayers();

    features.forEach((geoJson: any) => {
      const layer = L.geoJSON(geoJson as any);
      layer.eachLayer((l) => layerGroup.addLayer(l));
    });
  }, [features]);

  return (
    <Box height="100vh" display="flex">
      <Stack spacing={1} p={2}>
        <Button variant="contained" onClick={startDrawPoint}>Добавить точку</Button>
        <Button variant="contained" onClick={startDrawPolyline}>Добавить линию</Button>
        <Button variant="outlined" onClick={startEdit}>Редактировать</Button>
        <Button variant="outlined" color="error" onClick={startDelete}>Удалить</Button>
      </Stack>

      <MapContainer
        center={[59.9343, 30.3351]}
        zoom={13}
        style={{ height: "100%", flexGrow: 1 }}
      >
        <TileLayer url='https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png' />

        <FeatureGroup ref={featureGroupRef}>
          <EditControl
            ref={drawControlRef}
            position="topright"
            draw={{
              rectangle: false,
              polygon: false,
              circle: false,
              circlemarker: false,
              polyline: false,
              marker: false,
            }}
            edit={{ edit: false, remove: false }}
            onCreated={(e) => {
              const geoJson = e.layer.toGeoJSON();
              setFeatures(geoJson);
            }}
            onEdited={(e) => {
              const editedGeoJson: GeoJsonObject[] = [];
              e.layers.eachLayer((layer: any) => {
                editedGeoJson.push(layer.toGeoJSON());
              });
              setFeatures(editedGeoJson);
            }}
            onDeleted={(e) => {
              const deletedGeoJson: GeoJsonObject[] = [];
              e.layers.eachLayer((layer: any) => {
                deletedGeoJson.push(layer.toGeoJSON());
              });
              setFeatures(deletedGeoJson);
            }}
          />
        </FeatureGroup>
      </MapContainer>
    </Box>
  );
};

export default MapComponent;