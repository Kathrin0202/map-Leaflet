import { useEffect, useRef, useState } from "react";
import "leaflet/dist/leaflet.css";
import { Box } from "@mui/material";
import L from "leaflet";
import 'leaflet-editable';
import { MapComponentProps } from "../shared/interface";
import { EditingIconButton } from "./EditingIconButton";
import { MapContainerBox } from "./MapContainerBox";
import { useDispatch, useSelector } from "react-redux";
import { setBackupMultiPoints, setBackupPoints, setCurrentGroup, setCurrentLine, setHoverLatLng, setHoverLatLngLine, setMultiPointData, setMultiPolylineData, setPointData, setPolylineData } from "../store/slices/mapSlice";
import { RootState } from "../store/store";
import { Entity, EntityType, useEntityType } from "../shared/useEntityLayout";

const MapComponent = ({
  creating,
  activeProjection,
  activeLayer,
  geoJsonData,
  showGeoJson,
  selectedLayer,
}: MapComponentProps) => {

  const dispatch = useDispatch();
  const state = useSelector((state: RootState) => state.map);
  const [drawing, setDrawing] = useState(false);
  const [editing, setEditing] = useState(false);
  const [activeBtn, setActiveBtn] = useState<string | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [hasJustClicked, setHasJustClicked] = useState(false);
  const mapRef = useRef<L.Map>(null);

  const { isPoint, isPolyline, isMultiPoint, isMultiPolyline } = useEntityType(selectedLayer?.type);

  const entityHandlers = {
    [Entity.Point]: {
      startEditing: () => dispatch(setBackupPoints(state.pointData)),
      startDeleting: () => dispatch(setBackupPoints(state.pointData)),
      cancelEditing: () => dispatch(setPointData(state.backupPoints)),
      deleteAll: () => {
        dispatch(setBackupPoints(state.pointData));
        dispatch(setPointData([]));
      },
      handleMapClick: () => {
        if (state.hoverLatLng) {
          dispatch(setPointData([...state.pointData, state.hoverLatLng]));
        }
      },
      handleDragEnd: (newLatLng: L.LatLng, groupIdx: number, _pointIdx?: number) => {
        const updated = [...state.pointData];
        updated[groupIdx] = newLatLng;
        dispatch(setPointData(updated));
      },
      handleMarkerClick: (index: number) => {
        dispatch(setBackupPoints(state.pointData));
        const updated = state.pointData.filter((_pt, i) => i !== index);
        dispatch(setPointData(updated));
      }
    },
    [Entity.MultiPoint]: {
      startEditing: () => dispatch(setBackupMultiPoints(state.multiPointData)),
      startDeleting: () => dispatch(setBackupMultiPoints(state.multiPointData)),
      cancelEditing: () => dispatch(setMultiPointData(state.backupMultiPoints)),
      deleteAll: () => {
        dispatch(setBackupMultiPoints(state.multiPointData));
        dispatch(setMultiPointData([]));
      },
      handleMapClick: () => {
        if (state.hoverLatLng) dispatch(setCurrentGroup([...state.currentGroup, state.hoverLatLng]))
      },
      handleDragEnd: (newLatLng: L.LatLng, groupIdx: number, pointIdx: number) => {
        const updated = [...state.multiPointData];
        updated[groupIdx] = [...updated[groupIdx]];
        updated[groupIdx][pointIdx] = newLatLng;
        dispatch(setMultiPointData(updated));
      },
      handleMarkerClick: (index: number) => {
        dispatch(setBackupMultiPoints(state.multiPointData));
        const updated = state.multiPointData.filter((_pt, i) => i !== index);
        dispatch(setMultiPointData(updated));
      },
    },
    [Entity.Polyline]: {
      startEditing: () => dispatch(setBackupMultiPoints(state.polylineData)),
      startDeleting: () => dispatch(setBackupMultiPoints(state.polylineData)),
      cancelEditing: () => dispatch(setPolylineData(state.backupMultiPoints)),
      deleteAll: () => {
        dispatch(setBackupMultiPoints(state.polylineData));
        dispatch(setPolylineData([]));
      },
      handleMapClick: () => { if (state.hoverLatLngLine) dispatch(setCurrentLine([...state.currentLine, state.hoverLatLngLine])) },
      handleDragEnd: (newLatLng: L.LatLng, groupIdx: number, pointIdx: number) => {
        const updated = [...state.polylineData];
        updated[groupIdx] = [...updated[groupIdx]];
        updated[groupIdx][pointIdx] = newLatLng;
        dispatch(setPolylineData(updated));
      },
      handleMarkerClick: (index: number) => {
        dispatch(setBackupMultiPoints(state.polylineData));
        const updated = state.polylineData.filter((_pt, i) => i !== index);
        dispatch(setPolylineData(updated));
      }
    },
    [Entity.MultiPolyline]: {
      startEditing: () => dispatch(setBackupMultiPoints(state.multiPolylineData)),
      startDeleting: () => dispatch(setBackupMultiPoints(state.multiPolylineData)),
      cancelEditing: () => dispatch(setMultiPolylineData(state.backupMultiPoints)),
      deleteAll: () => {
        dispatch(setBackupMultiPoints(state.multiPolylineData));
        dispatch(setMultiPolylineData([]));
      },
      handleMapClick: () => { if (state.hoverLatLngLine) dispatch(setCurrentGroup([...state.currentGroup, state.hoverLatLngLine])) },
      handleDragEnd: (newLatLng: L.LatLng, groupIdx: number, pointIdx: number) => {
        const updated = [...state.multiPolylineData];
        updated[groupIdx] = [...updated[groupIdx]];
        updated[groupIdx][pointIdx] = newLatLng;
        dispatch(setMultiPolylineData(updated));
      },
      handleMarkerClick: (index: number) => {
        dispatch(setBackupMultiPoints(state.multiPolylineData));
        const updated = state.multiPolylineData.filter((_pt, i) => i !== index);
        dispatch(setMultiPolylineData(updated));
      }
    }
  };

  const handler = entityHandlers[selectedLayer?.type as EntityType];

  const resetState = () => {
    setSelectedIndex(null);
    dispatch(setHoverLatLng(null));
    dispatch(setHoverLatLngLine(null));
    dispatch(setCurrentGroup([]));
    dispatch(setCurrentLine([]));
  };

  const startDrawing = () => {
    if (drawing) {
      finishDrawing();
      return;
    }
    setDrawing(true);
    setEditing(false);
    setActiveBtn("draw");
    resetState();
  };

  const finishDrawing = () => {
    if ((isMultiPoint || isMultiPolyline) && state.currentGroup.length) {
      dispatch(setMultiPointData([...state.multiPointData, state.currentGroup]));
      dispatch(setMultiPolylineData([...state.multiPolylineData, state.currentGroup]))
    }

    if (isPolyline && state.currentLine.length) {
      dispatch(setPolylineData([...state.polylineData, state.currentLine]));
    }
    setDrawing(false);
    setEditing(false);
    setActiveBtn(null);
    resetState();
  };

  const startEditing = () => {
    setEditing(true);
    setDrawing(false);
    setActiveBtn("edit");

    if (handler) handler.startEditing();
    resetState();
  };

  const startDeleting = () => {
    setActiveBtn("delete");
    setEditing(false);
    setDrawing(false);
    resetState();
  };

  const cancelEditing = () => {
    if (handler) handler.cancelEditing();
    setActiveBtn(null);
    resetState();
  };

  const deleteAll = () => {
    if (handler) handler.deleteAll();
    resetState();
  };

  const undoLastPoint = () => {
    if (isMultiPoint && state.multiPointData.length) {
      const updated = [...state.multiPointData];
      const lastGroup = updated[updated.length - 1];
      if (lastGroup.length > 1) {
        updated[updated.length - 1] = lastGroup.slice(0, -1);
        dispatch(setMultiPointData(updated));
      }
    } else if (isMultiPolyline && state.multiPolylineData.length) {
      const updated = [...state.multiPolylineData];
      const lastGroup = updated[updated.length - 1];
      if (lastGroup.length > 1) {
        updated[updated.length - 1] = lastGroup.slice(0, -1);
        dispatch(setMultiPolylineData(updated));
      }
    }
  };

  const handleMapClick = () => {
    if (handler) handler.handleMapClick();
    setHasJustClicked(true);
    setTimeout(() => setHasJustClicked(false), 100);
  };


  const handleMarkerClick = (index: number) => {
    setSelectedIndex(index);

    if (activeBtn === "delete" && handler?.handleMarkerClick) {
      handler.handleMarkerClick(index);
    }
  };

  const handleDragEnd = (newLatLng: L.LatLng, groupIdx: number, pointIdx: number) => {
    if (handler) handler.handleDragEnd(newLatLng, groupIdx, pointIdx);
  };

  const cancelDrawing = () => {
    dispatch(setCurrentLine([]));
    setDrawing(false);
    setEditing(false);
    setActiveBtn(null);
    resetState();
  };

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !drawing) return;

    const onMouseMove = (e: L.LeafletMouseEvent) => {
      if (isPoint || isMultiPoint) {
        dispatch(setHoverLatLng(e.latlng))
      } else if (isPolyline || isMultiPolyline) {
        dispatch(setHoverLatLngLine(e.latlng))
      }
    }
    const onDoubleClick = () => {
      if (isMultiPoint && state.currentGroup.length > 0) {
        dispatch(setMultiPointData([...state.multiPointData, state.currentGroup]));
        dispatch(setCurrentGroup([]));
      } else if (isMultiPolyline && state.currentGroup.length > 0) {
        dispatch(setMultiPolylineData([...state.multiPolylineData, state.currentGroup]));
        dispatch(setCurrentGroup([]));
      }
    };

    map.on("mousemove", onMouseMove);
    map.on("dblclick", onDoubleClick);

    return () => {
      map.off("mousemove", onMouseMove);
      map.off("dblclick", onDoubleClick);
    };
  }, [drawing, state.currentGroup, isMultiPoint, isMultiPolyline]);

  return (
    <Box width="72vw" height="100vh" position="relative">
      {creating && selectedLayer && Entity && (
        <EditingIconButton
          handleStartDrawing={startDrawing}
          handleEdit={startEditing}
          handleDelete={startDeleting}
          onFinish={finishDrawing}
          handleCancelEdit={cancelEditing}
          handleCancelDelete={cancelEditing}
          handleDeleteAll={deleteAll}
          handleDeleteLastPoint={undoLastPoint}
          activeBtn={activeBtn}
          selectedType={selectedLayer?.type}
          handleCancelDrawing={cancelDrawing}
        />
      )}
      <MapContainerBox
        activeProjection={activeProjection}
        activeLayer={activeLayer}
        geoJsonData={geoJsonData}
        showGeoJson={showGeoJson}
        mapRef={mapRef}
        activeBtn={activeBtn}
        editingIndex={selectedIndex}
        editing={editing}
        drawing={drawing}
        handleMarkerClick={handleMarkerClick}
        handleClick={handleMapClick}
        hasJustClicked={hasJustClicked}
        handleDragEnd={handleDragEnd}
        selectedType={selectedLayer?.type}
      />
    </Box>
  );
};

export default MapComponent;