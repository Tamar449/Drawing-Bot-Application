import {
  Circle,
  Ellipse,
  Group,
  Layer,
  Line,
  Path,
  Rect,
  RegularPolygon,
  Stage,
  Star,
  Text,
} from 'react-konva';
import { useDrawingStore } from '../../store/drawingStore';
import type { DrawingShape } from '../../types/drawing.types';
import './CanvasBoard.css';

function renderShape(shape: DrawingShape) {
  const common = {
    key: shape.id,
    x: shape.x,
    y: shape.y,
    fill: shape.fill,
    stroke: shape.stroke,
    strokeWidth: shape.strokeWidth,
  };

  switch (shape.type) {
    case 'Rect':
      return <Rect {...common} width={shape.width} height={shape.height} />;

    case 'Circle':
      return <Circle {...common} radius={shape.radius} />;

    case 'Ellipse':
      return <Ellipse {...common} radiusX={shape.width ?? 0} radiusY={shape.height ?? 0} />;

    case 'Line':
      return <Line {...common} points={shape.points || []} />;

    case 'Text':
      return <Text {...common} text={shape.text} fontSize={shape.fontSize} />;

    case 'RegularPolygon':
      return <RegularPolygon {...common} sides={shape.sides ?? 0} radius={shape.radius ?? 0} />;

    case 'Star':
      return (
        <Star
          {...common}
          numPoints={shape.sides ?? 0}
          innerRadius={shape.innerRadius ?? 0}
          outerRadius={shape.outerRadius ?? 0}
        />
      );

    case 'Path':
      return <Path {...common} data={shape.pathData} />;

    default:
      return null;
  }
}

export function CanvasBoard() {
  const groups = useDrawingStore((state) => state.groups);

  return (
    <div className="canvas-board">
      <Stage width={800} height={600} className="canvas-board__stage">
        <Layer>
          {groups.map((group) => (
            <Group
              key={group.id}
              x={group.x}
              y={group.y}
              rotation={group.rotation}
              opacity={group.opacity}
            >
              {group.shapes.map((shape) => renderShape(shape))}
            </Group>
          ))}
        </Layer>
      </Stage>
      {groups.length === 0 && <div className="canvas-board__hint">הציור יופיע כאן</div>}
    </div>
  );
}
