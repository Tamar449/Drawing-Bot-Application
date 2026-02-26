export type ShapeType =
  | 'Rect'
  | 'Circle'
  | 'Ellipse'
  | 'Line'
  | 'Image'
  | 'Text'
  | 'TextPath'
  | 'Star'
  | 'Label'
  | 'Path'
  | 'RegularPolygon';

export interface DrawingShape {
  id: string;
  name: string;
  type: ShapeType;
  x: number;
  y: number;
  width?: number;
  height?: number;
  radius?: number;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  points?: number[];
  text?: string;
  fontSize?: number;
  sides?: number;
  innerRadius?: number;
  outerRadius?: number;
  pathData?: string;
  imageUrl?: string;
}

export interface ShapeGroup {
  id: string;
  name: string;
  x: number;
  y: number;
  rotation?: number;
  opacity?: number;
  shapes: DrawingShape[];
}

export interface DrawingState {
  groups: ShapeGroup[];
}
