import { type ReactNode, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Feature, Map, View } from "ol";
import Overlay from "ol/Overlay.js";
import { Point } from "ol/geom.js";
import TileLayer from "ol/layer/Tile.js";
import VectorLayer from "ol/layer/Vector.js";
import VectorSource from "ol/source/Vector.js";
import { OSM } from "ol/source.js";
import { useGeographic } from "ol/proj.js";
import { unByKey } from "ol/Observable.js";
import { Icon, Style } from "ol/style.js";
import "ol/ol.css";

// Aktiverer geografiske koordinater (lengde- og breddegrad)
useGeographic();

export interface MapPoint {
  id: string;
  name: string;
  lat: number;
  lng: number;
  sold: boolean;
}

const OSLO = [10.742, 59.9255];

// Lager SVG data-URL for kart-pin i designsystemets farger (ledig vs. solgt)
function createPinDataUrl(
  pinColor: string,
  dotColor: string,
  baseOuterColor: string,
  baseInnerColor: string,
  width: number,
  height: number,
): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 40 50" fill="none">
    <rect x="10" y="40" width="20" height="8" rx="4" fill="${baseOuterColor}"/>
    <rect x="14" y="42" width="12" height="4" rx="2" fill="${baseInnerColor}"/>
    <path d="M20 4C11.716 4 5 10.716 5 19c0 10.5 15 24 15 24s15-13.5 15-24c0-8.284-6.716-15-15-15z" fill="${pinColor}"/>
    <circle cx="20" cy="18.5" r="6.5" fill="${dotColor}"/>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

// Fire pin-tilstander fra Figma: standard og forstørret (hover/valgt) for ledig og solgt
const availablePinStyle = new Style({
  image: new Icon({
    src: createPinDataUrl("#F65635", "#8C0D00", "#B6B4FF", "#8582FF", 38, 48),
    anchor: [0.5, 0.88],
    width: 38,
    height: 48,
  }),
  zIndex: 2,
});

const availablePinLargeStyle = new Style({
  image: new Icon({
    src: createPinDataUrl("#F65635", "#8C0D00", "#B6B4FF", "#8582FF", 46, 58),
    anchor: [0.5, 0.88],
    width: 46,
    height: 58,
  }),
  zIndex: 4,
});

const soldPinStyle = new Style({
  image: new Icon({
    src: createPinDataUrl("#8E8E93", "#3E3E42", "#C7C7CC", "#9E9EA4", 38, 48),
    anchor: [0.5, 0.88],
    width: 38,
    height: 48,
  }),
  zIndex: 1,
});

const soldPinLargeStyle = new Style({
  image: new Icon({
    src: createPinDataUrl("#8E8E93", "#3E3E42", "#C7C7CC", "#9E9EA4", 46, 58),
    anchor: [0.5, 0.88],
    width: 46,
    height: 58,
  }),
  zIndex: 3,
});

interface MapSectionProps {
  points: MapPoint[];
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  popup?: ReactNode;
}

export function MapSection({
  points,
  selectedId,
  onSelect,
  popup,
}: MapSectionProps) {
  const mapRef = useRef<HTMLDivElement | null>(null);
  const hoveredIdRef = useRef<string | null>(null);

  const [pointSource] = useState(() => new VectorSource());
  const [pointLayer] = useState(
    () =>
      new VectorLayer({
        source: pointSource,
        style: availablePinStyle,
        zIndex: 10,
      }),
  );
  const [popupContainer] = useState(() => document.createElement("div"));
  const [overlay] = useState(
    () =>
      new Overlay({
        positioning: "top-center",
        offset: [0, 10],
        stopEvent: true,
      }),
  );
  const [map] = useState(
    () =>
      new Map({
        view: new View({ center: OSLO, zoom: 13 }),
        layers: [new TileLayer({ source: new OSM() }), pointLayer],
      }),
  );

  // Kobler kart og popup-overlay til DOM – og rydder opp når siden forlates
  useEffect(() => {
    map.setTarget(mapRef.current!);
    overlay.setElement(popupContainer);
    map.addOverlay(overlay);
    return () => {
      map.removeOverlay(overlay);
      overlay.setElement(undefined);
      map.setTarget(undefined);
    };
  }, [map, overlay, popupContainer]);

  // Oppdaterer punktene på kartet når søket endres
  useEffect(() => {
    pointSource.clear();
    pointSource.addFeatures(
      points.map((point) => {
        const feature = new Feature({
          geometry: new Point([point.lng, point.lat]),
          name: point.name,
          sold: point.sold,
        });
        feature.setId(point.id);
        return feature;
      }),
    );
  }, [pointSource, points]);

  // Velger riktig pin-variant (ledig/solgt + standard/forstørret ved valg eller hover)
  useEffect(() => {
    pointLayer.setStyle((feature) => {
      const id = String(feature.getId());
      const isSold = Boolean(feature.get("sold"));
      const isExpanded = id === selectedId || id === hoveredIdRef.current;

      if (isSold) {
        return isExpanded ? soldPinLargeStyle : soldPinStyle;
      }
      return isExpanded ? availablePinLargeStyle : availablePinStyle;
    });
  }, [pointLayer, selectedId]);

  // Plasserer popupen under valgt pin og panorerer kartet dit
  useEffect(() => {
    const feature = selectedId ? pointSource.getFeatureById(selectedId) : null;
    if (!feature) {
      overlay.setPosition(undefined);
      return;
    }

    const [lng, lat] = (feature.getGeometry() as Point).getCoordinates();
    overlay.setPosition([lng, lat]);
    map.getView().animate({
      center: [lng, lat - 0.0045],
      zoom: 14,
      duration: 600,
    });
  }, [map, overlay, pointSource, selectedId]);

  // Klikk og hover-forstørrelse på pins
  useEffect(() => {
    const clickKey = map.on("click", (e) => {
      const features = map.getFeaturesAtPixel(e.pixel, {
        layerFilter: (layer) => layer === pointLayer,
      });
      onSelect(features.length > 0 ? String(features[0].getId()) : null);
    });

    const hoverKey = map.on("pointermove", (e) => {
      const features = map.getFeaturesAtPixel(e.pixel, {
        layerFilter: (layer) => layer === pointLayer,
      });
      const nextHoveredId =
        features.length > 0 ? String(features[0].getId()) : null;

      if (hoveredIdRef.current !== nextHoveredId) {
        hoveredIdRef.current = nextHoveredId;
        pointLayer.changed();
      }

      const target = map.getTargetElement();
      if (target) {
        target.style.cursor = nextHoveredId ? "pointer" : "";
      }
    });

    return () => unByKey([clickKey, hoverKey]);
  }, [map, pointLayer, onSelect]);

  return (
    <div className="relative h-full min-h-[420px] w-full">
      <div ref={mapRef} className="h-full w-full" />
      {popup ? createPortal(popup, popupContainer) : null}
    </div>
  );
}
