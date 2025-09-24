import { styled } from '@mui/material/styles'
import { Box, Button, TextField } from "@mui/material";
import { ButtonIconProps } from '../shared/interface';

export const ButtonIcon = styled(Button, {
    shouldForwardProp: (prop) => prop !== 'active',
})<ButtonIconProps>(({ active }) => ({
    boxShadow: '0px 0px 2px 0px #20222759',
    background: active ? '#E9F2FF' : '#FFFFFF',
    borderRadius: '5px',
    color: active ? '#2D78EC' : '#202227',
    minWidth: '32px',
    width: '32px',
    height: '32px',
    padding: 0,
    '&:hover': { background: ' #F0F2F5' },
    '&:focus': { outline: 'none', }
}));

export const BoxButton = styled(Box)({
    position: "absolute",
    top: '40px',
    left: '40%',
    zIndex: 1000,
    display: "flex",
    gap: '6px',
})

export const CoordinatesBox = styled(Box)({
    position: 'absolute',
    bottom: '8px',
    left: '20px',
    backgroundColor: '#FFFFFF',
    padding: '8px 10px',
    borderRadius: '6px',
    fontSize: '14px',
    zIndex: 111111,
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
})

export const ButtonControl = styled(Button, {
    shouldForwardProp: (prop) => prop !== 'active',
})<ButtonIconProps>(({ active }) => ({
    boxShadow: '0px 0px 6px 0px #20222726',
    background: active ? '#F9DEE3' : ' #FFFFFF',
    padding: '10px 15px',
    color: active ? '#E35974' : '#202227',
    fontWeight: 400,
    fontSize: '12px',
    textTransform: 'none',
    textWrap: 'nowrap',
    '&:hover': { background: active ? '#F9DEE3' : '#F0F2F5' },
    '&:focus': { background: active ? '#F9DEE3' : '#F0F2F5', outline: 'none', }
}))

export const PopupBox = styled(Box)({
    backgroundColor: '#303136bf',
    padding: '10px 12px',
    borderRadius: '5px',
    color: 'white',
    fontSize: '12px',
    whiteSpace: 'nowrap',
    position: "fixed",
    zIndex: 1000,
    pointerEvents: "none",
})

export const TextFiledCoordinates = styled(TextField)({
    '& input': {
        padding: '0',
        maxWidth: '87px',
        boxSizing: 'border-box',
    },
    '& .MuiOutlinedInput-root': {
        border: '1px solid #E4E4E4',
        padding: '4px 8px',
        fontSize: '12px',
        lineHeight: 1,
        color: '#202227',
    },
    '& .MuiInputAdornment-root': {
        marginRight: '4px',
    }
})