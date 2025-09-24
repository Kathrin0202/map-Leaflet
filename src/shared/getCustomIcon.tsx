import L from "leaflet";
export const getCustomIcon = (
    hasActiveState: string | null,
    editing: boolean,
    isHovered: boolean,
    isMultiPoint?: boolean,
    size?: string
) =>
    new L.DivIcon({
        html: `
        <div style="
          display: flex;
          align-items: center;
          justify-content: center;
          width: calc(${size || '14px'} + 4px);
          height: calc(${size || '14px'} + 4px);
          border-radius: 50%;
          ${isMultiPoint && isHovered && hasActiveState !== 'delete' ? 'border: 2px solid #F047FF;' : ''}
          box-sizing: border-box;
        ">
          <div style="
            width: ${size || '14px'};
            height: ${size || '14px'};
            border-radius: 50%;
            ${editing ? 'cursor: move;' : ''}
            ${hasActiveState ? 'border:1.5px solid #FFFFFF;' : 'border: none;'}
            ${hasActiveState === 'delete' && isHovered ? 'background: #F63359;' : 'background: #2D78EC;'}
            box-sizing: border-box;
          "></div>
        </div>
      `,
        className: 'customIcon',
        iconSize: [18, 18],
        iconAnchor: [9, 9],
    });