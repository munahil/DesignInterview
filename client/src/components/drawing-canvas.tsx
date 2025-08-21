import { useRef, useEffect, useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Session, CanvasComponent } from "@shared/schema";
import { useCanvas } from "@/hooks/use-canvas";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { componentTemplates } from "@/lib/component-templates";

interface DrawingCanvasProps {
  selectedTool: string;
  currentSession: Session | null;
}

export function DrawingCanvas({ selectedTool, currentSession }: DrawingCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [draggedComponent, setDraggedComponent] = useState<any>(null);

  const { data: components = [] } = useQuery({
    queryKey: ["/api/sessions", currentSession?.id, "components"],
    enabled: !!currentSession,
  });

  const createComponentMutation = useMutation({
    mutationFn: async (componentData: any) => {
      if (!currentSession) throw new Error("No active session");
      const response = await apiRequest("POST", `/api/sessions/${currentSession.id}/components`, componentData);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/sessions", currentSession?.id, "components"] });
    },
  });

  const updateComponentMutation = useMutation({
    mutationFn: async ({ id, ...updates }: any) => {
      if (!currentSession) throw new Error("No active session");
      const response = await apiRequest("PATCH", `/api/sessions/${currentSession.id}/components/${id}`, updates);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/sessions", currentSession?.id, "components"] });
    },
  });

  const { initCanvas, startDrawing, draw, stopDrawing, addComponent, updateComponentPosition } = useCanvas({
    onAddComponent: (componentData) => createComponentMutation.mutate(componentData),
    onUpdateComponent: (id, updates) => updateComponentMutation.mutate({ id, ...updates }),
  });

  useEffect(() => {
    if (canvasRef.current && containerRef.current) {
      initCanvas(canvasRef.current, containerRef.current);
    }
  }, [initCanvas]);

  useEffect(() => {
    const handleDrop = (e: DragEvent) => {
      e.preventDefault();
      if (!draggedComponent || !containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const template = componentTemplates[draggedComponent.type];
      if (template) {
        addComponent({
          type: draggedComponent.type,
          label: template.label,
          x,
          y,
          width: template.width,
          height: template.height,
          properties: template.properties,
        });
      }

      setDraggedComponent(null);
    };

    const handleDragOver = (e: DragEvent) => {
      e.preventDefault();
    };

    const handleDragEnter = (e: DragEvent) => {
      e.preventDefault();
    };

    if (containerRef.current) {
      const container = containerRef.current;
      container.addEventListener('drop', handleDrop);
      container.addEventListener('dragover', handleDragOver);
      container.addEventListener('dragenter', handleDragEnter);

      return () => {
        container.removeEventListener('drop', handleDrop);
        container.removeEventListener('dragover', handleDragOver);
        container.removeEventListener('dragenter', handleDragEnter);
      };
    }
  }, [draggedComponent, addComponent]);

  // Listen for component drag events from component library
  useEffect(() => {
    const handleComponentDrag = (e: CustomEvent) => {
      setDraggedComponent(e.detail);
    };

    window.addEventListener('componentDrag', handleComponentDrag as EventListener);
    return () => window.removeEventListener('componentDrag', handleComponentDrag as EventListener);
  }, []);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (selectedTool === "pen") {
      startDrawing(e);
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (selectedTool === "pen") {
      draw(e);
    }
  };

  const handleMouseUp = () => {
    if (selectedTool === "pen") {
      stopDrawing();
    }
  };

  return (
    <div 
      ref={containerRef}
      className="flex-1 bg-gray-50 relative overflow-hidden"
      style={{
        backgroundImage: 'radial-gradient(circle, #64748b 1px, transparent 1px)',
        backgroundSize: '20px 20px',
        backgroundPositionX: '10px',
        backgroundPositionY: '10px',
      }}
    >
      <canvas 
        ref={canvasRef}
        className={`absolute inset-0 w-full h-full ${
          selectedTool === "pen" ? "cursor-crosshair" : "cursor-default"
        }`}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
      />
      
      {/* Render Canvas Components */}
      {components.map((component: CanvasComponent) => {
        const template = componentTemplates[component.type];
        if (!template) return null;

        return (
          <div
            key={component.id}
            className="absolute bg-white rounded-lg shadow-lg border border-gray-200 p-4 cursor-move select-none"
            style={{
              left: component.x,
              top: component.y,
              width: component.width,
              height: component.height,
              minWidth: '120px',
            }}
            onMouseDown={(e) => {
              const startX = e.clientX - component.x;
              const startY = e.clientY - component.y;
              
              const handleMouseMove = (e: MouseEvent) => {
                const newX = e.clientX - startX;
                const newY = e.clientY - startY;
                updateComponentPosition(component.id, newX, newY);
              };
              
              const handleMouseUp = () => {
                document.removeEventListener('mousemove', handleMouseMove);
                document.removeEventListener('mouseup', handleMouseUp);
              };
              
              document.addEventListener('mousemove', handleMouseMove);
              document.addEventListener('mouseup', handleMouseUp);
            }}
          >
            <div className="flex items-center space-x-2 mb-2">
              <i className={`fas ${template.icon} ${template.color}`}></i>
              <span className="text-sm font-medium">{component.label}</span>
            </div>
            <div className="text-xs text-gray-500">{template.subtitle}</div>
          </div>
        );
      })}
    </div>
  );
}
