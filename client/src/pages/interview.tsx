import { useState } from "react";
import { NavigationHeader } from "@/components/navigation-header";
import { QuestionSidebar } from "@/components/question-sidebar";
import { DrawingCanvas } from "@/components/drawing-canvas";
import { ComponentLibrary } from "@/components/component-library";
import { DrawingToolbar } from "@/components/drawing-toolbar";
import { SessionHistoryModal } from "@/components/session-history-modal";
import { Question, Session } from "@shared/schema";

export default function Interview() {
  const [selectedQuestion, setSelectedQuestion] = useState<Question | null>(null);
  const [currentSession, setCurrentSession] = useState<Session | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isComponentLibraryOpen, setIsComponentLibraryOpen] = useState(true);
  const [isHistoryModalOpen, setIsHistoryModalOpen] = useState(false);
  const [selectedTool, setSelectedTool] = useState("pen");

  return (
    <div className="bg-background font-sans min-h-screen">
      <NavigationHeader 
        currentSession={currentSession}
        onOpenHistory={() => setIsHistoryModalOpen(true)}
      />
      
      <div className="flex h-screen">
        <QuestionSidebar 
          isOpen={isSidebarOpen}
          onToggle={() => setIsSidebarOpen(!isSidebarOpen)}
          selectedQuestion={selectedQuestion}
          onSelectQuestion={setSelectedQuestion}
          currentSession={currentSession}
          onSessionUpdate={setCurrentSession}
        />
        
        <div className="flex-1 flex flex-col">
          <DrawingToolbar 
            selectedTool={selectedTool}
            onToolChange={setSelectedTool}
            onToggleComponentLibrary={() => setIsComponentLibraryOpen(!isComponentLibraryOpen)}
          />
          
          <div className="flex-1 flex">
            <DrawingCanvas 
              selectedTool={selectedTool}
              currentSession={currentSession}
            />
            
            {isComponentLibraryOpen && (
              <ComponentLibrary 
                onToggle={() => setIsComponentLibraryOpen(false)}
                currentSession={currentSession}
              />
            )}
          </div>
        </div>
      </div>

      {/* Mobile Toggle Button */}
      <button 
        className="lg:hidden fixed bottom-4 left-4 z-50 p-3 bg-primary text-white rounded-full shadow-lg"
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
      >
        <i className="fas fa-bars"></i>
      </button>

      <SessionHistoryModal 
        isOpen={isHistoryModalOpen}
        onClose={() => setIsHistoryModalOpen(false)}
        onLoadSession={setCurrentSession}
      />
    </div>
  );
}
