import { Box, Button, Drawer, IconButton, List, ListItem, Typography } from '@mui/material'
import './styles/App.css'
import MapComponent from './components/MapComponents'
import { useEffect, useState } from 'react';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import EditIcon from '@mui/icons-material/Edit';
import SettingsIcon from '@mui/icons-material/Settings';
import { projections, tileLayers } from './shared/constans';
import { ModalDialog } from './components/ModalDialog';
import { GeoJsonObject } from 'geojson';
import { Layer, LayerType } from './shared/interface';
// import MapComponent from './components/EditableLeaflet';

function App() {
  const [drawerOpen, setDrawerOpen] = useState(true);
  const [layers, setLayers] = useState<{ type: LayerType; id: number }[]>([]);
  const [layerDialogOpen, setLayerDialogOpen] = useState(false);
  const [selectedLayer, setSelectedLayer] = useState<Layer | null>(null);
  const [creating, setCreating] = useState(false);
  const [activeLayer, setActiveLayer] = useState(tileLayers[0].url);
  const [activeProjection, setActiveProjection] = useState(projections[1]);
  const [geoJsonData, setGeoJsonData] = useState<GeoJsonObject | null>(null);
  const [showGeoJson, setShowGeoJson] = useState(false);

  useEffect(() => {
    fetch("/data/russiaRegions.geojson")
      .then((res) => res.json())
      .then((data: GeoJsonObject | null) => {
        setGeoJsonData(data);
      })
      .catch((err) => {
        console.error("Ошибка при загрузке GeoJSON:", err);
      });
  }, []);

  const handleLayerSelect = (layer: { type: LayerType; id: number }) => {
    setSelectedLayer(layer);
  };

  return (
    <Box sx={{ display: 'flex', height: '100vh' }}>
      {!drawerOpen && (
        <IconButton
          onClick={() => setDrawerOpen(true)}
          sx={{ position: 'absolute', top: 10, left: 10, zIndex: 1201, backgroundColor: 'white' }}
        >
          <MenuIcon />
        </IconButton>
      )}
      <Drawer
        variant="persistent"
        anchor="left"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      >
        <Box sx={{ width: '300px', padding: 2 }}>
          <Box display="flex" justifyContent="space-between" alignItems="center">
            <Typography variant="h6">Слои</Typography>
            <IconButton onClick={() => setDrawerOpen(false)}>
              <CloseIcon />
            </IconButton>
          </Box>
          <Button
            variant="contained"
            onClick={() => setLayerDialogOpen(true)}
            sx={{ mt: 2 }}
          >
            Добавить слой
          </Button>
          <List>
            {layers.map((layer) => (
              <ListItem
                key={layer.id}
                component="div"
                onClick={() => handleLayerSelect(layer)}
              >
                {layer.type} {layer.id}
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>
      <Drawer
        anchor="right"
        variant="persistent"
        open={!!selectedLayer}
        onClose={() => {
          setSelectedLayer(null);
          setCreating(false);
        }}
        sx={{ zIndex: 5 }}
      >
        <Box sx={{ width: 60, p: 2 }}>
          <Box display="flex" gap={1} flexDirection='column'>
            <Button
              variant="outlined"
              startIcon={<EditIcon />}
              fullWidth
              onClick={() => setCreating(true)}
            >
            </Button>
            <Button
              variant="outlined"
              startIcon={<SettingsIcon />}
            >
            </Button>
          </Box>
        </Box>
      </Drawer>
      <Box
        sx={{
          flexGrow: 1,
          ml: drawerOpen ? `320px` : 0,
          mr: selectedLayer ? `50px` : 0,
          transition: "margin 0.3s",
        }}
      >
        {/* <MapComponent activeLayer={activeLayer}/> */}
        <MapComponent creating={creating} activeProjection={activeProjection} activeLayer={activeLayer} showGeoJson={showGeoJson} selectedLayer={selectedLayer} geoJsonData={geoJsonData} />
      </Box>
      <ModalDialog setLayers={setLayers} layerDialogOpen={layerDialogOpen} setActiveLayer={setActiveLayer} setActiveProjection={setActiveProjection} setLayerDialogOpen={setLayerDialogOpen} layers={layers} activeProjection={activeProjection} activeLayer={activeLayer} setShowGeoJson={setShowGeoJson} showGeoJson={showGeoJson} />
    </Box>
  )
}

export default App
