import { GeoJsonObject } from "geojson";
import { CRS, DivIcon } from "leaflet";
import { GeoJSONOptions, Renderer } from "leaflet";
import { Dispatch, SetStateAction } from "react";

export interface GeoJSONWithRenderer extends GeoJSONOptions {
    renderer?: Renderer;
}

export type LayerType = 'multiPoint' | 'point' | 'polyline' | 'multiPolyline';

export interface Layer {
    id: number;
    type: LayerType;
}

export interface Projection {
    key: string;
    crs: CRS;
    name: string;
}

export interface MapComponentProps {
    creating: boolean;
    activeProjection: { key: string; crs: CRS };
    activeLayer: string;
    geoJsonData: GeoJsonObject | null;
    showGeoJson: boolean;
    selectedLayer: { type: LayerType } | null;
}

export interface EditingIconButtonProps {
    handleStartDrawing: () => void;
    handleEdit: () => void;
    handleDelete: () => void;
    activeBtn: string | null;
    onFinish?: () => void;
    handleCancelEdit?: () => void;
    handleCancelDelete?: () => void;
    handleDeleteAll?: () => void;
    handleDeleteLastPoint?: () => void;
    selectedType: LayerType | undefined;
    handleCancelDrawing?: () => void;
}

export interface ButtonIconProps {
    active?: boolean;
}

export interface ModalDialogProps {
    setLayers: Dispatch<SetStateAction<Layer[]>>;
    setLayerDialogOpen: Dispatch<SetStateAction<boolean>>;
    setActiveLayer: Dispatch<SetStateAction<string>>;
    setActiveProjection: Dispatch<SetStateAction<Projection>>;
    layers: Layer[];
    layerDialogOpen: boolean;
    activeLayer: string;
    activeProjection: Projection;
    showGeoJson: boolean;
    setShowGeoJson: Dispatch<SetStateAction<boolean>>;
}

export type PopupMarkerProps = {
    position: L.LatLng;
    draggable?: boolean;
    content: React.ReactNode;
    onClick?: () => void;
    icon: DivIcon;
    onDragEnd?: (latlng: L.LatLng) => void;
    popupPosition?: string;
    hasJustClicked?: boolean;
    editingIndex: number | null;
    drawing?: boolean;
    onMouseOver?: () => void;
    onMouseOut?: () => void;
    onDrag?: (latlng: L.LatLng) => void;
};

export interface CustomPopupProps {
    content: React.ReactNode;
    popupPosition: string | undefined;
    popupPixelPos: { x: number; y: number } | null;
    contentColor?: string | undefined;
}

export interface FloatingTooltipProps {
    activeEdit: boolean;
    activeDelete: boolean;
}

export interface MapContainerBoxProps {
    activeProjection: { key: string; crs: CRS };
    activeLayer: string;
    geoJsonData: GeoJSON.GeoJsonObject | null;
    showGeoJson: boolean;
    activeBtn: string | null;
    mapRef: React.MutableRefObject<L.Map | null>;
    editingIndex: number | null;
    editing: boolean;
    drawing: boolean;
    handleClick: () => void;
    handleMarkerClick: (index: number) => void;
    hasJustClicked: boolean;
    handleDragEnd: (newLatLng: L.LatLng, index: number, indexGroup: number) => void;
    selectedType: LayerType | undefined;
}

export interface MidpointMarkersProps {
    activeBtn: string | null;
    editing: boolean;
    isPolyline: boolean;
    hoveredIndex: number | null;
}