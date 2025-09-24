import { CustomPopupProps } from "../shared/interface";

export const CustomPopup = ({ content, popupPixelPos, popupPosition, contentColor }: CustomPopupProps) => {

    const getPopupStyle = () => {
        if (!popupPixelPos) return { display: "none" };

        const style: React.CSSProperties = {
            position: "absolute",
            left: popupPixelPos.x,
            top: popupPixelPos.y,
            zIndex: 1000,
            transform: "",
            pointerEvents: "none",
        };

        switch (popupPosition) {
            case "bottom":
                style.transform = "translate(-50%, 15px)";
                break;
            case "left":
                style.transform = "translate(-100%, -50%)";
                break;
            case "right":
                style.transform = "translate(10px, -50%)";
                break;
            case "top":
            default:
                style.transform = "translate(-50%, -100%)";
        }

        return style;
    };

    return <div className={`custom-popup-container ${popupPosition}`}
        style={getPopupStyle()}>
        <div className="custom-popup-content" style={{ color: contentColor }}>
            {content}
        </div>
    </div>
}