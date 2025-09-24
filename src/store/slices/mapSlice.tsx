import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import L from 'leaflet';

interface MapState {
    pointData: L.LatLng[];
    multiPointData: L.LatLng[][];
    currentGroup: L.LatLng[];
    currentLine: L.LatLng[];
    hoverLatLng: L.LatLng | null;
    hoverLatLngLine: L.LatLng | null;
    backupPoints: L.LatLng[];
    backupMultiPoints: L.LatLng[][];
    polylineData: L.LatLng[][];
    multiPolylineData: L.LatLng[][];
}

const initialState: MapState = {
    pointData: [],
    multiPointData: [],
    currentGroup: [],
    currentLine: [],
    hoverLatLng: null,
    hoverLatLngLine: null,
    backupPoints: [],
    backupMultiPoints: [],
    polylineData: [],
    multiPolylineData: [],
};

const mapSlice = createSlice({
    name: 'map',
    initialState,
    reducers: {
        setPointData: (state, action: PayloadAction<L.LatLng[]>) => {
            state.pointData = action.payload;
        },
        setMultiPointData: (state, action: PayloadAction<L.LatLng[][]>) => {
            state.multiPointData = action.payload;
        },
        setCurrentGroup: (state, action: PayloadAction<L.LatLng[]>) => {
            state.currentGroup = action.payload;
        },
        setCurrentLine: (state, action: PayloadAction<L.LatLng[]>) => {
            state.currentLine = action.payload;
        },
        setHoverLatLng: (state, action: PayloadAction<L.LatLng | null>) => {
            state.hoverLatLng = action.payload;
        },
        setHoverLatLngLine: (state, action: PayloadAction<L.LatLng | null>) => {
            state.hoverLatLngLine = action.payload;
        },
        setBackupPoints: (state, action: PayloadAction<L.LatLng[]>) => {
            state.backupPoints = action.payload;
        },
        setBackupMultiPoints: (state, action: PayloadAction<L.LatLng[][]>) => {
            state.backupMultiPoints = action.payload;
        },
        setPolylineData: (state, action: PayloadAction<L.LatLng[][]>) => {
            state.polylineData = action.payload;
        },
        setMultiPolylineData: (state, action: PayloadAction<L.LatLng[][]>) => {
            state.multiPolylineData = action.payload;
        },
        updatePolylinePoint: (state, action) => {
            const { groupIdx, ptIdx, newLatLng } = action.payload;
            if (state.polylineData[groupIdx] && state.polylineData[groupIdx][ptIdx]) {
                state.polylineData[groupIdx][ptIdx] = newLatLng;
            }
        }
    },
});

export const {
    setPointData,
    setMultiPointData,
    setCurrentGroup,
    setCurrentLine,
    setHoverLatLng,
    setHoverLatLngLine,
    setBackupPoints,
    setBackupMultiPoints,
    setMultiPolylineData,
    setPolylineData,
    updatePolylinePoint,
} = mapSlice.actions;

export default mapSlice.reducer;