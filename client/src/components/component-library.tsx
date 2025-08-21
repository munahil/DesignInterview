import { Session } from "@shared/schema";
import { componentTemplates } from "@/lib/component-templates";
import { Button } from "@/components/ui/button";

interface ComponentLibraryProps {
  onToggle: () => void;
  currentSession: Session | null;
}

export function ComponentLibrary({ onToggle, currentSession }: ComponentLibraryProps) {
  const categories = [
    {
      name: "Client Side",
      components: ["client", "web"]
    },
    {
      name: "Infrastructure", 
      components: ["loadbalancer", "cdn", "apigateway"]
    },
    {
      name: "Services",
      components: ["apiserver", "microservice", "worker"]
    },
    {
      name: "Storage",
      components: ["database", "nosql", "cache", "objectstore"]
    },
    {
      name: "Messaging",
      components: ["queue", "pubsub", "kafka"]
    }
  ];

  const handleDragStart = (e: React.DragEvent, componentType: string) => {
    e.dataTransfer.setData("text/plain", componentType);
    // Dispatch custom event for canvas to listen to
    window.dispatchEvent(new CustomEvent('componentDrag', { 
      detail: { type: componentType } 
    }));
  };

  if (!currentSession) {
    return (
      <div className="w-64 bg-surface border-l border-gray-200 flex flex-col">
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-gray-900">Components</h3>
            <Button variant="ghost" size="sm" onClick={onToggle}>
              <i className="fas fa-times"></i>
            </Button>
          </div>
        </div>
        <div className="flex-1 flex items-center justify-center text-gray-500 text-sm">
          Start an interview session to use components
        </div>
      </div>
    );
  }

  return (
    <div className="w-64 bg-surface border-l border-gray-200 flex flex-col">
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-gray-900">Components</h3>
          <Button variant="ghost" size="sm" onClick={onToggle}>
            <i className="fas fa-times"></i>
          </Button>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto">
        <div className="p-4 space-y-4">
          {categories.map((category) => (
            <div key={category.name} className="space-y-2">
              <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                {category.name}
              </h4>
              <div className="space-y-2">
                {category.components.map((componentType) => {
                  const template = componentTemplates[componentType];
                  if (!template) return null;

                  return (
                    <div
                      key={componentType}
                      className="flex items-center space-x-3 p-2 bg-gray-50 rounded-lg cursor-grab hover:bg-gray-100 transition-colors active:cursor-grabbing"
                      draggable
                      onDragStart={(e) => handleDragStart(e, componentType)}
                    >
                      <i className={`fas ${template.icon} ${template.color}`}></i>
                      <span className="text-sm">{template.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
