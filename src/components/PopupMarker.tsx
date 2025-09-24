import { useEffect, useRef, useState } from "react";
import { Marker, useMap } from "react-leaflet";
import { PopupMarkerProps } from "../shared/interface";
import { CustomPopup } from "./CustomPopup";

const PopupMarker = ({
    position,
    draggable = false,
    content,
    onClick,
    icon,
    onDragEnd,
    popupPosition,
    hasJustClicked,
    drawing,
    onMouseOver,
    onMouseOut,
    onDrag
}: PopupMarkerProps) => {
    const markerRef = useRef<L.Marker>(null);
    const map = useMap();
    const [popupPixelPos, setPopupPixelPos] = useState<{ x: number; y: number } | null>(null);
    const [isHovered, setIsHovered] = useState(false);

    useEffect(() => {
        const updatePosition = () => {
            if (markerRef.current) {
                const latlng = markerRef.current.getLatLng();
                const containerPoint = map.latLngToContainerPoint(latlng);
                setPopupPixelPos({ x: containerPoint.x, y: containerPoint.y });
            }
        };

        updatePosition();
        map.on("move", updatePosition);
        map.on("zoom", updatePosition);

        return () => {
            map.off("move", updatePosition);
            map.off("zoom", updatePosition);
        };
    }, [map, position]);

    return (
        <Marker
            position={position}
            icon={icon}
            draggable={draggable}
            ref={markerRef}
            title={`${position.lat} ${position.lng}`}
            eventHandlers={{
                click: () => {
                    if (onClick) onClick();
                },
                drag: () => {
                    if (markerRef.current && map) {
                        const newPos = markerRef.current.getLatLng();
                        const containerPoint = map.latLngToContainerPoint(newPos);
                        setPopupPixelPos({ x: containerPoint.x, y: containerPoint.y });
                        if (onDrag) {
                            onDrag(newPos);
                        }
                    }
                },
                dragend: () => {
                    if (onDragEnd && markerRef.current) {
                        const newPos = markerRef.current.getLatLng();
                        onDragEnd(newPos);

                        const containerPoint = map.latLngToContainerPoint(newPos);
                        setPopupPixelPos({ x: containerPoint.x, y: containerPoint.y });
                    }
                },
                mouseover: () => {
                    setIsHovered(true);
                    if (onMouseOver) onMouseOver();
                },
                mouseout: () => {
                    setIsHovered(false);
                    if (onMouseOut) onMouseOut();
                },
            }}
        >
            {isHovered && !hasJustClicked && !drawing && (
                <CustomPopup
                    popupPixelPos={popupPixelPos}
                    popupPosition={popupPosition}
                    content={content}
                />
            )}
        </Marker>
    );
};

export default PopupMarker;