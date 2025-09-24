export const Entity = {
  MultiPoint: "multiPoint",
  Point: "point",
  Polyline: "polyline",
  MultiPolyline: "multiPolyline",
};

export type EntityType = typeof Entity[keyof typeof Entity];

export const useEntityType = (layerType?: EntityType) => {
  const isEntityType = (type: EntityType) => layerType === type;

  return {
    isPoint: isEntityType(Entity.Point),
    isMultiPoint: isEntityType(Entity.MultiPoint),
    isPolyline: isEntityType(Entity.Polyline),
    isMultiPolyline: isEntityType(Entity.MultiPolyline),
  };
};