import { GeoJSONFeatureState, GeoJSONLayerState, GeoJSONFeatureData } from '@mapconductor/js-geojson';
export { GeoJSONDefaults, GeoJSONFeatureData, GeoJSONFeatureFingerPrint, GeoJSONFeatureState, GeoJSONGeometry, GeoJSONHitTestResult, GeoJSONLayerState, GeoJSONLayerStyle, GeoJSONParser, GeoJSONSeqParser, GeoJSONTileRenderer, LonLat, argbToCss, colorAlpha, colorArgb, colorBlue, colorGreen, colorRed, colorRgb, createGeoJSONFeature } from '@mapconductor/js-geojson';
import React from 'react';

interface GeoJSONLayerProps {
    state?: GeoJSONLayerState;
    features?: GeoJSONFeatureData[];
    tileSize?: number;
    trackFeatureUpdates?: boolean;
    children?: React.ReactNode;
}
declare function GeoJSONLayer(props: GeoJSONLayerProps): React.ReactElement | null;
interface GeoJSONFeatureStateProps {
    state: GeoJSONFeatureState;
    geometry?: never;
}
interface GeoJSONFeatureParamsProps {
    state?: never;
    geometry: GeoJSONFeatureState['geometry'];
    featureId?: string | null;
    properties?: Record<string, unknown>;
    strokeColor?: number | null;
    fillColor?: number | null;
    strokeWidth?: number | null;
    pointRadius?: number | null;
    visible?: boolean;
}
type GeoJSONFeatureProps = GeoJSONFeatureStateProps | GeoJSONFeatureParamsProps;
declare function GeoJSONFeature(props: GeoJSONFeatureStateProps): null;
declare function GeoJSONFeature(props: GeoJSONFeatureParamsProps): React.ReactElement | null;
interface GeoJSONFeaturesProps {
    states: GeoJSONFeatureState[];
}
declare function GeoJSONFeatures({ states }: GeoJSONFeaturesProps): null;

export { GeoJSONFeature, GeoJSONFeatures, GeoJSONLayer };
export type { GeoJSONFeatureProps, GeoJSONFeaturesProps, GeoJSONLayerProps };
