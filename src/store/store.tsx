import { configureStore } from '@reduxjs/toolkit';
import mapReducer from './slices/mapSlice';

const store = configureStore({
    reducer: {
        map: mapReducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: false,
    }),
});

export default store;

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch