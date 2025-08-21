import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface DrawingToolbarProps {
  selectedTool: string;
  onToolChange: (tool: string) => void;
  onToggleComponentLibrary: () => void;
}

export function DrawingToolbar({ selectedTool, onToolChange, onToggleComponentLibrary }: DrawingToolbarProps) {
  const tools = [
    { id: "select", icon: "fa-mouse-pointer", title: "Select" },
    { id: "pen", icon: "fa-pen", title: "Draw" },
    { id: "rectangle", icon: "fa-square", title: "Rectangle" },
    { id: "circle", icon: "fa-circle", title: "Circle" },
    { id: "arrow", icon: "fa-long-arrow-alt-right", title: "Arrow" },
    { id: "text", icon: "fa-font", title: "Text" },
  ];

  return (
    <div className="bg-surface border-b border-gray-200 px-4 py-3 flex items-center justify-between">
      <div className="flex items-center space-x-2">
        {/* Drawing Tools */}
        <div className="flex items-center space-x-1 bg-gray-100 rounded-lg p-1">
          {tools.map((tool) => (
            <Button
              key={tool.id}
              variant="ghost"
              size="sm"
              className={`p-2 ${
                selectedTool === tool.id 
                  ? "bg-white text-primary shadow-sm" 
                  : "text-gray-600 hover:text-gray-900 hover:bg-white"
              } rounded transition-all`}
              onClick={() => onToolChange(tool.id)}
              title={tool.title}
            >
              <i className={`fas ${tool.icon} text-sm`}></i>
            </Button>
          ))}
        </div>
        
        <div className="h-6 w-px bg-gray-300"></div>
        
        {/* Stroke & Fill */}
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1">
            <div className="w-6 h-6 border-2 border-gray-900 rounded cursor-pointer" title="Stroke Color"></div>
            <Select defaultValue="2">
              <SelectTrigger className="w-16 h-8 text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">1px</SelectItem>
                <SelectItem value="2">2px</SelectItem>
                <SelectItem value="3">3px</SelectItem>
                <SelectItem value="4">4px</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>
      
      <div className="flex items-center space-x-2">
        <Button variant="ghost" size="sm" title="Undo">
          <i className="fas fa-undo text-sm"></i>
        </Button>
        <Button variant="ghost" size="sm" title="Redo">
          <i className="fas fa-redo text-sm"></i>
        </Button>
        <Button variant="ghost" size="sm" title="Clear All">
          <i className="fas fa-trash text-sm"></i>
        </Button>
        
        <div className="h-6 w-px bg-gray-300"></div>
        
        <Button variant="ghost" size="sm" title="Zoom Out">
          <i className="fas fa-search-minus text-sm"></i>
        </Button>
        <span className="text-sm text-gray-600 min-w-[3rem] text-center">100%</span>
        <Button variant="ghost" size="sm" title="Zoom In">
          <i className="fas fa-search-plus text-sm"></i>
        </Button>
        
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={onToggleComponentLibrary}
        >
          <i className="fas fa-shapes mr-1"></i>Components
        </Button>
      </div>
    </div>
  );
}
