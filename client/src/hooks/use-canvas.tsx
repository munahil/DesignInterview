import { useCallback, useRef } from "react";

interface UseCanvasProps {
  onAddComponent: (componentData: any) => void;
  onUpdateComponent: (id: string, updates: any) => void;
}

export function useCanvas({ onAddComponent, onUpdateComponent }: UseCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const contextRef = useRef<CanvasRenderingContext2D | null>(null);
  const isDrawingRef = useRef(false);

  const initCanvas = useCallback((canvas: HTMLCanvasElement, container: HTMLDivElement) => {
    canvasRef.current = canvas;
    
    const resizeCanvas = () => {
      const rect = container.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
      
      const context = canvas.getContext("2d");
      if (context) {
        context.scale(1, 1);
        context.lineCap = "round";
        context.strokeStyle = "#000000";
        context.lineWidth = 2;
        contextRef.current = context;
      }
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    return () => window.removeEventListener('resize', resizeCanvas);
  }, []);

  const startDrawing = useCallback((e: React.MouseEvent) => {
    if (!contextRef.current) return;
    
    isDrawingRef.current = true;
    const rect = canvasRef.current?.getBoundingClientRect();
    if (rect) {
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      contextRef.current.beginPath();
      contextRef.current.moveTo(x, y);
    }
  }, []);

  const draw = useCallback((e: React.MouseEvent) => {
    if (!isDrawingRef.current || !contextRef.current) return;
    
    const rect = canvasRef.current?.getBoundingClientRect();
    if (rect) {
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      contextRef.current.lineTo(x, y);
      contextRef.current.stroke();
    }
  }, []);

  const stopDrawing = useCallback(() => {
    if (!contextRef.current) return;
    
    isDrawingRef.current = false;
    contextRef.current.closePath();
  }, []);

  const addComponent = useCallback((componentData: any) => {
    onAddComponent(componentData);
  }, [onAddComponent]);

  const updateComponentPosition = useCallback((id: string, x: number, y: number) => {
    onUpdateComponent(id, { x, y });
  }, [onUpdateComponent]);

  const clearCanvas = useCallback(() => {
    if (!contextRef.current || !canvasRef.current) return;
    
    contextRef.current.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
  }, []);

  return {
    initCanvas,
    startDrawing,
    draw,
    stopDrawing,
    addComponent,
    updateComponentPosition,
    clearCanvas,
  };
}
