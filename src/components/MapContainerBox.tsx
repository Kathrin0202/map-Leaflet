import PopupMarker from "./PopupMarker";
import { CoordinatesDisplay } from "./CoordinatesDisplay";
import { useEffect, useRef, useState } from "react";
import { GeoJSONWithRenderer, MapContainerBoxProps } from "../shared/interface";
import { plusSvgIcon } from "../shared/constans";
import { MapContainer, TileLayer, GeoJSON, ZoomControl, Polyline } from "react-leaflet";
import { getCustomIcon } from "../shared/getCustomIcon";
import "leaflet/dist/leaflet.css";
import L, { LatLng } from "leaflet";
import 'leaflet-editable';
import { useSelector } from "react-redux";
import { useEntityType } from "../shared/useEntityLayout";
import { RootState } from "../store/store";
import { MidpointMarkers } from "./MidpointMarkers";

export const MapContainerBox = ({
    activeProjection,
    activeLayer,
    geoJsonData,
    showGeoJson,
    activeBtn,
    mapRef,
    editingIndex,
    editing,
    drawing,
    handleMarkerClick,
    handleClick,
    hasJustClicked,
    handleDragEnd,
    selectedType,
}: MapContainerBoxProps) => {
    const [center] = useState<[number, number]>([59.9343, 30.3351]);
    const [zoom, setZoom] = useState<number>(11);
    const geoJsonLayerRef = useRef<L.GeoJSON | null>(null);
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
    const state = useSelector((state: RootState) => state.map);
    const polylineRefs = useRef<(L.Polyline | null)[]>([]);

    const { isPoint, isMultiPoint, isPolyline, isMultiPolyline } = useEntityType(selectedType);

    useEffect(() => {
        if (!mapRef.current || !geoJsonData) return;

        if (geoJsonLayerRef.current) {
            mapRef.current.removeLayer(geoJsonLayerRef.current);
        }

        if (showGeoJson) {
            const geoJsonLayer = L.geoJSON(geoJsonData, {
                style: {
                    color: "blue",
                    weight: 2,
                    fillOpacity: 0.3,
                },
            } as GeoJSONWithRenderer);

            geoJsonLayer.addTo(mapRef.current);
            geoJsonLayerRef.current = geoJsonLayer;

            const bounds = geoJsonLayer.getBounds();
            if (bounds.isValid()) {
                mapRef.current.fitBounds(bounds);
            }
        }
    }, [geoJsonData, showGeoJson, mapRef]);

    useEffect(() => {
        setHoveredIndex(null);
    }, [editingIndex]);

    useEffect(() => {
        if (isPolyline) {
            state.polylineData.forEach((line, idx) => {
                const ref = polylineRefs.current[idx];
                if (ref) {
                    ref.setLatLngs(line);
                }
            });
        } else if (isMultiPolyline) {
            state.multiPolylineData.forEach((line, idx) => {
                const ref = polylineRefs.current[idx];
                if (ref) {
                    ref.setLatLngs(line);
                }
            });
        }
    }, [state.polylineData, state.multiPolylineData, isPolyline, isMultiPolyline]);

    const handleDrag = (
        newLatLng: L.LatLng,
        multiLineIndex: number,
        pointIndex: number
    ) => {
        const polyline = polylineRefs.current[multiLineIndex];
        if (polyline) {
            const currentLatLngs = polyline.getLatLngs() as L.LatLng[];
            currentLatLngs[pointIndex] = newLatLng;
            polyline.setLatLngs(currentLatLngs);
        }
    };

    return <MapContainer
        key={activeProjection.key}
        center={center}
        zoom={zoom}
        preferCanvas
        style={{ height: "100%", width: "100%", zIndex: 0 }}
        crs={activeProjection.crs}
        ref={mapRef}
        zoomControl={false}
        attributionControl={false}
        doubleClickZoom={false}
    >
        <TileLayer url={activeLayer} />
        <ZoomControl position="topright" />

        {showGeoJson && geoJsonData && (
            <GeoJSON
                data={geoJsonData}
                style={{ color: "blue", weight: 2, fillOpacity: 0.3 }}
            />
        )}

        {drawing && state.hoverLatLng &&
            <PopupMarker
                key={`hover-${state.hoverLatLng.lat}-${state.hoverLatLng.lng}`}
                position={state.hoverLatLng}
                icon={plusSvgIcon}
                popupPosition='bottom'
                draggable={false}
                onClick={handleClick}
                editingIndex={editingIndex}
                content={
                    isMultiPoint ? (
                        <>
                            Кликните для добавления точки<br />
                            Двойной клик для завершения добавления<br />
                            Ш: {state.hoverLatLng.lat.toFixed(6)}, Д: {state.hoverLatLng.lng.toFixed(6)}
                        </>
                    ) : (
                        <>
                            Кликните для установки точки<br />
                            Ш: {state.hoverLatLng.lat.toFixed(6)}, Д: {state.hoverLatLng.lng.toFixed(6)}
                        </>
                    )
                }
                hasJustClicked={hasJustClicked}
            />
        }
        {drawing && state.hoverLatLngLine &&
            <PopupMarker
                key={`hover-${state.hoverLatLngLine.lat}-${state.hoverLatLngLine.lng}`}
                position={state.hoverLatLngLine}
                icon={plusSvgIcon}
                popupPosition='bottom'
                draggable={false}
                onClick={handleClick}
                editingIndex={editingIndex}
                content={
                    isMultiPolyline ? (
                        <>
                            Кликните для добавления точки<br />
                            Двойной клик для завершения добавления<br />
                            Ш: {state.hoverLatLngLine.lat.toFixed(6)}, Д: {state.hoverLatLngLine.lng.toFixed(6)}
                        </>
                    ) : (
                        <>
                            Кликните для установки точки<br />
                            Ш: {state.hoverLatLngLine.lat.toFixed(6)}, Д: {state.hoverLatLngLine.lng.toFixed(6)}
                        </>
                    )
                }
                hasJustClicked={hasJustClicked}
            />
        }

        {drawing && state.hoverLatLngLine && (
            <Polyline
                positions={
                    isMultiPolyline && state.currentGroup.length
                        ? [...state.currentGroup, state.hoverLatLngLine]
                        : isPolyline && state.currentLine.length
                            ? [...state.currentLine, state.hoverLatLngLine]
                            : []
                }
                pathOptions={{ color: "#2D78EC", weight: 3, dashArray: "5, 5" }}
            />
        )}


        {isMultiPoint &&
            [...state.multiPointData, state.currentGroup].flatMap((group, i) =>
                group.map((pt: LatLng, j: number) => {
                    const isHovered = hoveredIndex === i;
                    return (
                        <PopupMarker
                            key={`multi-${i}-${j}`}
                            position={pt}
                            popupPosition='bottom'
                            icon={getCustomIcon(activeBtn, editing, isHovered, isMultiPoint)}
                            draggable={editing}
                            onClick={() => handleMarkerClick(i)}
                            editingIndex={editingIndex}
                            drawing={drawing}
                            onDragEnd={(newLatLng) => handleDragEnd(newLatLng, i, j)}
                            onMouseOver={() => {
                                setHoveredIndex(i);
                            }}
                            onMouseOut={() => {
                                setHoveredIndex(null);
                            }}
                            content={
                                <>
                                    Ш: {pt.lat.toFixed(6)}, Д: {pt.lng.toFixed(6)}
                                </>
                            }
                        />
                    )
                })
            )}

        {isPoint &&
            state.pointData.map((pt: LatLng, idx: number) => {
                const isHovered = hoveredIndex === idx;
                return (
                    <PopupMarker
                        key={`point-${idx}`}
                        position={pt}
                        popupPosition='bottom'
                        icon={getCustomIcon(activeBtn, editing, isHovered)}
                        draggable={editing}
                        onClick={() => handleMarkerClick(idx)}
                        editingIndex={editingIndex}
                        drawing={drawing}
                        onMouseOver={() => {
                            setHoveredIndex(idx);
                        }}
                        onMouseOut={() => {
                            setHoveredIndex(null);
                        }}
                        onDragEnd={(newLatLng) => handleDragEnd(newLatLng, idx, 0)}
                        content={
                            <>
                                Ш: {pt.lat.toFixed(6)}, Д: {pt.lng.toFixed(6)}
                            </>
                        }
                    />
                )
            })}

        {activeBtn !== null && (isPolyline || isMultiPolyline) &&
            (isPolyline ? [...state.polylineData, state.currentLine] : [...state.multiPolylineData, state.currentGroup]).flatMap(
                (group, groupIdx) =>
                    group.map((pt, ptIdx) => {
                        const isHovered = hoveredIndex === groupIdx;
                        return (
                            <PopupMarker
                                key={`line-${groupIdx}-${ptIdx}`}
                                position={pt}
                                popupPosition="bottom"
                                draggable={editing}
                                onClick={() => handleMarkerClick(groupIdx)}
                                onDragEnd={(newLatLng) => handleDragEnd(newLatLng, groupIdx, ptIdx)}
                                onDrag={(newLatLng) => handleDrag(newLatLng, groupIdx, ptIdx)}
                                icon={getCustomIcon(activeBtn, editing, isHovered, true)}
                                editingIndex={editingIndex}
                                drawing={drawing}
                                onMouseOver={() => setHoveredIndex(groupIdx)}
                                onMouseOut={() => setHoveredIndex(null)}
                                content={
                                    <>
                                        Ш: {pt.lat.toFixed(6)}, Д: {pt.lng.toFixed(6)}
                                    </>
                                }
                            />
                        );
                    })
            )}

        {isPolyline && state.polylineData.map((polyline, idx) => (
            <Polyline
                key={idx}
                ref={(el) => {
                    polylineRefs.current[idx] = el;
                }}
                positions={polyline}
                pathOptions={{ color: activeBtn === 'delete' && hoveredIndex === idx ? '#F63359' : '#2D78EC' }}
            />
        ))}
        {isMultiPolyline && state.multiPolylineData.map((polyline, idx) => (
            <Polyline
                key={idx}
                ref={(el) => {
                    polylineRefs.current[idx] = el;
                }}
                positions={polyline}
                pathOptions={{ color: activeBtn === 'delete' && hoveredIndex === idx ? '#F63359' : '#2D78EC' }}
            />
        ))}

        {activeBtn !== null && (isPolyline || isMultiPolyline) && <MidpointMarkers activeBtn={activeBtn} editing={editing} isPolyline={isPolyline} hoveredIndex={hoveredIndex} />}

        <CoordinatesDisplay zoom={zoom} setZoom={setZoom} />
    </MapContainer>
}