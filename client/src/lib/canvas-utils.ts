export interface Point {
  x: number;
  y: number;
}

export interface DrawingElement {
  type: 'line' | 'rectangle' | 'circle' | 'arrow' | 'text';
  points: Point[];
  style: {
    strokeColor: string;
    strokeWidth: number;
    fillColor?: string;
  };
  text?: string;
}

export class CanvasManager {
  private canvas: HTMLCanvasElement;
  private context: CanvasRenderingContext2D;
  private elements: DrawingElement[] = [];
  private isDrawing = false;
  private currentElement: DrawingElement | null = null;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const context = canvas.getContext('2d');
    if (!context) {
      throw new Error('Could not get 2D context from canvas');
    }
    this.context = context;
    this.setupCanvas();
  }

  private setupCanvas() {
    this.context.lineCap = 'round';
    this.context.lineJoin = 'round';
  }

  startDrawing(x: number, y: number, tool: string) {
    this.isDrawing = true;
    
    const element: DrawingElement = {
      type: tool as any,
      points: [{ x, y }],
      style: {
        strokeColor: '#000000',
        strokeWidth: 2,
      }
    };

    if (tool === 'pen') {
      this.context.beginPath();
      this.context.moveTo(x, y);
    }

    this.currentElement = element;
  }

  draw(x: number, y: number, tool: string) {
    if (!this.isDrawing || !this.currentElement) return;

    if (tool === 'pen') {
      this.context.lineTo(x, y);
      this.context.stroke();
      this.currentElement.points.push({ x, y });
    } else {
      // For shapes, update the second point
      if (this.currentElement.points.length === 1) {
        this.currentElement.points.push({ x, y });
      } else {
        this.currentElement.points[1] = { x, y };
      }
      this.redrawAll();
    }
  }

  stopDrawing() {
    if (!this.isDrawing || !this.currentElement) return;

    this.isDrawing = false;
    this.elements.push(this.currentElement);
    this.currentElement = null;
  }

  private redrawAll() {
    this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    for (const element of this.elements) {
      this.drawElement(element);
    }

    if (this.currentElement) {
      this.drawElement(this.currentElement);
    }
  }

  private drawElement(element: DrawingElement) {
    this.context.strokeStyle = element.style.strokeColor;
    this.context.lineWidth = element.style.strokeWidth;

    switch (element.type) {
      case 'line':
        this.drawLine(element.points);
        break;
      case 'rectangle':
        this.drawRectangle(element.points);
        break;
      case 'circle':
        this.drawCircle(element.points);
        break;
      case 'arrow':
        this.drawArrow(element.points);
        break;
    }
  }

  private drawLine(points: Point[]) {
    if (points.length < 2) return;
    
    this.context.beginPath();
    this.context.moveTo(points[0].x, points[0].y);
    
    for (let i = 1; i < points.length; i++) {
      this.context.lineTo(points[i].x, points[i].y);
    }
    
    this.context.stroke();
  }

  private drawRectangle(points: Point[]) {
    if (points.length < 2) return;
    
    const [start, end] = points;
    const width = end.x - start.x;
    const height = end.y - start.y;
    
    this.context.beginPath();
    this.context.rect(start.x, start.y, width, height);
    this.context.stroke();
  }

  private drawCircle(points: Point[]) {
    if (points.length < 2) return;
    
    const [start, end] = points;
    const radius = Math.sqrt(Math.pow(end.x - start.x, 2) + Math.pow(end.y - start.y, 2));
    
    this.context.beginPath();
    this.context.arc(start.x, start.y, radius, 0, 2 * Math.PI);
    this.context.stroke();
  }

  private drawArrow(points: Point[]) {
    if (points.length < 2) return;
    
    const [start, end] = points;
    const headLength = 15;
    const angle = Math.atan2(end.y - start.y, end.x - start.x);
    
    // Draw line
    this.context.beginPath();
    this.context.moveTo(start.x, start.y);
    this.context.lineTo(end.x, end.y);
    this.context.stroke();
    
    // Draw arrowhead
    this.context.beginPath();
    this.context.moveTo(end.x, end.y);
    this.context.lineTo(
      end.x - headLength * Math.cos(angle - Math.PI / 6),
      end.y - headLength * Math.sin(angle - Math.PI / 6)
    );
    this.context.moveTo(end.x, end.y);
    this.context.lineTo(
      end.x - headLength * Math.cos(angle + Math.PI / 6),
      end.y - headLength * Math.sin(angle + Math.PI / 6)
    );
    this.context.stroke();
  }

  clear() {
    this.elements = [];
    this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
  }

  exportAsDataURL(): string {
    return this.canvas.toDataURL();
  }

  getElements(): DrawingElement[] {
    return [...this.elements];
  }

  loadElements(elements: DrawingElement[]) {
    this.elements = elements;
    this.redrawAll();
  }
}
