import L, { LatLng } from 'leaflet';
import { Marker } from "react-leaflet";
import { getCustomIcon } from '../shared/getCustomIcon';
import { useSelector } from 'react-redux';
import { RootState } from '../store/store';
import { MidpointMarkersProps } from '../shared/interface';

export const MidpointMarkers: React.FC<MidpointMarkersProps> = ({
    activeBtn,
    editing,
    isPolyline,
    hoveredIndex
}) => {
    const state = useSelector((state: RootState) => state.map);
    const lines = isPolyline ? state.polylineData : state.multiPolylineData

    return (
        <>
            {lines.map((line: LatLng[], lineIdx: number) =>
                line.map((point: LatLng, idx: number) => {
                    if (idx === line.length - 1) return null;

                    const next = line[idx + 1];
                    const midLat = (point.lat + next.lat) / 2;
                    const midLng = (point.lng + next.lng) / 2;
                    const isHovered = hoveredIndex === lineIdx

                    return (
                        <Marker
                            key={`mid-${lineIdx}-${idx}`}
                            position={L.latLng(midLat, midLng)}
                            icon={getCustomIcon(activeBtn, editing, isHovered, false, '12px')}
                        />
                    );
                })
            )}
        </>
    );
};