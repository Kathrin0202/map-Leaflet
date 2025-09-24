import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle } from "@mui/material"
import { useState } from "react";
import { projections, tileLayers } from "../shared/constans";
import { LayerType, ModalDialogProps } from "../shared/interface";

export const ModalDialog = ({ setLayers, setLayerDialogOpen, setActiveLayer, setActiveProjection, layers, layerDialogOpen, activeLayer, activeProjection, showGeoJson, setShowGeoJson }: ModalDialogProps) => {
    const [layerId, setLayerId] = useState(0);

    const handleAddLayer = (type: LayerType) => {
        const newId = layerId + 1;
        setLayers([...layers, { type, id: newId }]);
        setLayerId(newId);
        setLayerDialogOpen(false);
    };

    return <Dialog
        open={layerDialogOpen}
        onClose={() => setLayerDialogOpen(false)}
        sx={{ zIndex: 1300 }}
    >
        <DialogTitle>Выберите тип слоя</DialogTitle>
        <DialogContent>
            <Box display="flex" flexDirection="column" gap={2} mt={1}>
                <Button variant="outlined" onClick={() => handleAddLayer('multiPoint')}>
                    Мультиточка
                </Button>
                <Button variant="outlined" onClick={() => handleAddLayer('point')}>
                    Точка
                </Button>
                <Button variant="outlined" onClick={() => handleAddLayer('polyline')}>
                    Линия
                </Button>
                <Button variant="outlined" onClick={() => handleAddLayer('multiPolyline')}>
                    Мультилиния
                </Button>
                {tileLayers.map((layer) => (
                    <Button
                        key={layer.url}
                        variant={activeLayer === layer.url ? "contained" : "outlined"}
                        onClick={() => setActiveLayer(layer.url)}
                    >
                        {layer.name}
                    </Button>
                ))}
                {projections.map((proj) => (
                    <Button
                        key={proj.key}
                        variant={activeProjection.key === proj.key ? "contained" : "outlined"}
                        onClick={() => setActiveProjection(proj)}
                    >
                        {proj.name}
                    </Button>
                ))}
                <Button
                    variant={showGeoJson ? "contained" : "outlined"}
                    onClick={() => setShowGeoJson(!showGeoJson)}
                >
                    Показать GeoJSON
                </Button>
            </Box>
        </DialogContent>
        <DialogActions>
            <Button onClick={() => setLayerDialogOpen(false)}>Отмена</Button>
        </DialogActions>
    </Dialog>
}