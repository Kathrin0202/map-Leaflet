import { Box, InputAdornment, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { useMap, useMapEvent } from "react-leaflet";
import { CoordinatesBox, TextFiledCoordinates } from "../styles/styles";

const scaleMap: { [key: number]: string } = {
  8: '1:250000',
  9: '1:150000',
  10: '1:75000',
  11: '1:50000',
  12: '1:25000',
};

export const CoordinatesDisplay = ({ setZoom, zoom }: any) => {
  const [coordinates, setCoordinates] = useState<{ lat: string; lng: string }>({ lat: '0', lng: '0' });
  const map = useMap();

  useMapEvent('mousemove', (e) => {
    setCoordinates({
      lat: e.latlng.lat.toFixed(6),
      lng: e.latlng.lng.toFixed(6),
    });
  });

  useEffect(() => {
    setZoom(map.getZoom());
    const handleZoom = () => setZoom(map.getZoom());
    map.on('zoomend', handleZoom);
    return () => {
      map.off('zoomend', handleZoom);
    };
  }, [map]);

  const scaleText = scaleMap[zoom] ? `${scaleMap[zoom]} z=${zoom}` : `z=${zoom}`;

  return (
    <CoordinatesBox>
      <Box display='flex' alignItems='center' gap='6px'>
        <Typography color="#202227" fontSize='12px'>
          Координаты:
        </Typography>

        <TextFiledCoordinates
          variant="outlined"
          size="small"
          value={coordinates.lat}
          InputProps={{
            readOnly: true,
            startAdornment: (
              <InputAdornment position="start">
                <span style={{ color: '#007bff' }}>X:</span>
              </InputAdornment>
            ),
          }}
        />

        <TextFiledCoordinates
          variant="outlined"
          size="small"
          value={coordinates.lng}
          InputProps={{
            readOnly: true,
            startAdornment: (
              <InputAdornment position="start">
                <span style={{ color: '#007bff' }}>Y:</span>
              </InputAdornment>
            ),
          }}
        />

        <Typography color="#202227" fontSize="12px" ml={1}>
          Масштаб:
        </Typography>
        <TextFiledCoordinates
          variant="outlined"
          size="small"
          value={scaleText}
        />
      </Box>
    </CoordinatesBox>
  );
};