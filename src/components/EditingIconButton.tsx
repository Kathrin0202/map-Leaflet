import { BoxButton, ButtonControl, ButtonIcon } from "../styles/styles"
import { MultipointBlack } from "../assets/multipointBlack";
import { PointBlack } from "../assets/pointBlack";
import { EditIcon } from "../assets/EditIcon";
import { DeleteIcon } from "../assets/DeleteIcon";
import { EditingIconButtonProps } from "../shared/interface";
import { Box } from "@mui/material";
import { CustomPopup } from "./CustomPopup";
import { useEffect, useState } from "react";
import { LineIcon } from "../assets/LineIcon";
import { MultiLineIcon } from "../assets/multilineIcon";
import { useEntityType } from "../shared/useEntityLayout";

export const EditingIconButton = ({
    handleStartDrawing,
    handleEdit,
    handleDelete,
    activeBtn,
    onFinish,
    handleCancelEdit,
    handleCancelDelete,
    handleDeleteAll,
    handleDeleteLastPoint,
    selectedType,
    handleCancelDrawing
}: EditingIconButtonProps) => {

    const [hoveredButton, setHoveredButton] = useState<string | null>(null);
    const [cancelConfirm, setCancelConfirm] = useState(false);
    const [deleteConfirm, setDeleteConfirm] = useState(false);

    const { isPoint, isPolyline, isMultiPoint, isMultiPolyline } = useEntityType(selectedType);

    useEffect(() => {
        if (!activeBtn) {
            setHoveredButton(null);
        }
    }, [activeBtn]);

    const handleCancelClick = () => {
        if (cancelConfirm && handleCancelEdit) {
            handleCancelEdit();
            setCancelConfirm(false);
        } else {
            setCancelConfirm(true);
        }
    };

    const handleDeleteClick = () => {
        if (deleteConfirm && handleDeleteAll) {
            handleDeleteAll();
            setDeleteConfirm(false);
        } else {
            setDeleteConfirm(true);
        }
    };

    return (
        <BoxButton>
            <Box display='flex' flexDirection='column' alignItems='center' gap='4px'>
                <ButtonIcon onClick={handleStartDrawing} active={activeBtn === 'draw'}>
                    {isMultiPoint && <MultipointBlack color={activeBtn === 'draw' ? '#2D78EC' : '#202227'} />}
                    {isPoint && <PointBlack color={activeBtn === 'draw' ? '#2D78EC' : '#202227'} />}
                    {isMultiPolyline && <MultiLineIcon color={activeBtn === 'draw' ? '#2D78EC' : '#202227'} />}
                    {isPolyline && <LineIcon color={activeBtn === 'draw' ? '#2D78EC' : '#202227'} />}
                </ButtonIcon>
                {activeBtn === 'draw' && <CustomPopup
                    popupPixelPos={{ x: 0, y: 15 }}
                    popupPosition={'left'}
                    content={
                        isMultiPoint || isMultiPolyline ? (
                            <>
                                Кликните для добавления точки<br />
                                Двойной клик для завершения добавления<br />
                            </>
                        ) : (
                            <>
                                Кликните для установки точки<br />
                            </>
                        )
                    }
                />}
                {activeBtn === 'draw' && <Box position='absolute' top='36px' display='flex'>
                    {(isMultiPolyline || isPolyline || isMultiPoint) &&
                        <>
                            <ButtonControl
                                onClick={handleDeleteLastPoint}
                                onMouseEnter={() => setHoveredButton('deleteLastPoint')}
                                onMouseOut={() => setHoveredButton(null)}
                                sx={{ borderRadius: '5px 0 0 5px' }}
                            >
                                Удалить последнюю точку
                            </ButtonControl>
                            {hoveredButton === 'deleteLastPoint' && <CustomPopup
                                popupPixelPos={{ x: 175, y: 80 }}
                                popupPosition={'button'}
                                content={
                                    <>
                                        Нажмите 'Удалить последнюю точку', чтобы удалить последнюю точку
                                    </>
                                }
                            />}
                            <ButtonControl
                                onClick={handleCancelDrawing}
                                onMouseEnter={() => setHoveredButton('cancelDraw')}
                                onMouseOut={() => setHoveredButton(null)}
                                sx={{ borderRadius: '0 5px 5px 0' }}
                            >
                                Отмена
                            </ButtonControl>
                            {hoveredButton === 'cancelDraw' && <CustomPopup
                                popupPixelPos={{ x: 175, y: 80 }}
                                popupPosition={'button'}
                                content={
                                    <>
                                        Нажмите “Отмена”, чтобы откатить изменения
                                    </>
                                }
                            />}
                        </>
                    }
                </Box>
                }
            </Box>
            <Box display='flex' flexDirection='column' alignItems='center' gap='4px'>
                <ButtonIcon onClick={handleEdit} active={activeBtn === 'edit'}>
                    <EditIcon color={activeBtn === 'edit' ? '#2D78EC' : '#202227'} />
                </ButtonIcon>
                {activeBtn === 'edit' && <CustomPopup
                    popupPixelPos={{ x: 70, y: 0 }}
                    popupPosition={'top'}
                    content={<>Перетащите вершины или точки для редактирования фигуры</>}
                />}
                {activeBtn === 'edit' && <Box position='absolute' top='36px' display='flex'>
                    <ButtonControl
                        onClick={onFinish}
                        onMouseEnter={() => setHoveredButton('save')}
                        onMouseOut={() => setHoveredButton(null)}
                        sx={{ borderRadius: '5px 0 0 5px' }}
                    >
                        {(isMultiPoint || isMultiPolyline) ? 'Завершить' : 'Сохранить'}
                    </ButtonControl>
                    {hoveredButton === 'save' && <CustomPopup
                        popupPixelPos={{ x: 0, y: 22 }}
                        popupPosition={'left'}
                        content={
                            <>
                                Нажмите '{(isMultiPoint || isMultiPolyline) ? 'Завершить' : 'Сохранить'}', чтобы применить изменения
                            </>
                        }
                    />}
                    <ButtonControl
                        onClick={handleCancelClick}
                        onMouseEnter={() => setHoveredButton('cancel')}
                        onMouseOut={() => setHoveredButton(null)}
                        active={cancelConfirm}
                        sx={{ borderRadius: '0 5px 5px 0' }}
                    >
                        {cancelConfirm ? 'Отменить?' : 'Отменить'}
                    </ButtonControl>
                    {hoveredButton === 'cancel' && <CustomPopup
                        popupPixelPos={(isMultiPoint || isMultiPolyline) ? { x: 360, y: 20 } : { x: 175, y: 20 }}
                        popupPosition={'right'}
                        contentColor='#E35974'
                        content={
                            <>
                                Нажмите “Отмена”, чтобы откатить изменения
                            </>
                        }
                    />}
                </Box>}
            </Box>
            <Box display='flex' flexDirection='column'>
                <ButtonIcon onClick={handleDelete} active={activeBtn === 'delete'} sx={{ background: activeBtn === 'delete' ? '#F9DEE3' : '#FFFFFF' }}>
                    <DeleteIcon color={activeBtn === 'delete' ? '#E35974' : '#202227'} />
                </ButtonIcon>
                {activeBtn === 'delete' && <CustomPopup
                    popupPixelPos={{ x: 100, y: 15 }}
                    popupPosition={'right'}
                    content={<>Кликните для удаления</>}
                />}
                {activeBtn === 'delete' && <Box position='absolute' top='36px' display='flex' left='-80px'>
                    <ButtonControl
                        onClick={onFinish}
                        onMouseEnter={() => setHoveredButton('saveDelete')}
                        onMouseOut={() => setHoveredButton(null)}
                        sx={{ borderRadius: '5px 0 0 5px' }}
                    >
                        Сохранить
                    </ButtonControl>
                    {hoveredButton === 'saveDelete' && <CustomPopup
                        popupPixelPos={{ x: 0, y: 22 }}
                        popupPosition={'left'}
                        content={
                            <>
                                Нажмите “Сохранить”, чтобы применить изменения
                            </>
                        }
                    />}
                    <ButtonControl
                        onClick={handleCancelDelete}
                        onMouseEnter={() => setHoveredButton('cancel')}
                        onMouseOut={() => setHoveredButton(null)}
                        sx={{ borderRadius: '0' }}
                    >
                        Отменить
                    </ButtonControl>
                    {hoveredButton === 'cancel' && <CustomPopup
                        popupPixelPos={{ x: 175, y: 80 }}
                        popupPosition={'button'}
                        contentColor='#E35974'
                        content={
                            <>
                                Нажмите “Отмена”, чтобы откатить изменения
                            </>
                        }
                    />}
                    <ButtonControl
                        onClick={handleDeleteClick}
                        onMouseEnter={() => setHoveredButton('delete')}
                        onMouseOut={() => setHoveredButton(null)}
                        sx={{ borderRadius: '0 5px 5px 0', width: '103px', textWrap: 'nowrap' }}
                        active={deleteConfirm}
                    >
                        {deleteConfirm ? 'Удалить все?' : 'Удалить все'}
                    </ButtonControl>
                    {hoveredButton === 'delete' && <CustomPopup
                        popupPixelPos={{ x: 280, y: 20 }}
                        popupPosition={'right'}
                        contentColor='#E35974'
                        content={
                            <>
                                Удалить все объекты слоя
                            </>
                        }
                    />}
                </Box>}
            </Box>
        </BoxButton >
    )
}