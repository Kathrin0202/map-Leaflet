import { useEffect, useState } from "react";
import { PopupBox } from "../styles/styles";
import { FloatingTooltipProps } from "../shared/interface";

export const FloatingTooltip = ({ activeEdit, activeDelete }: FloatingTooltipProps) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY + 4 });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  if (!activeEdit && !activeDelete) return null;

  return (
    <PopupBox sx={{
      top: position.y,
      left: position.x,
    }}>
      {activeEdit && "Перетащите вершины или точки для редактирования фигуры"}
      {activeDelete && "Кликните для удаления"}
    </PopupBox >
  );
};