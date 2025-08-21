import { Session } from "@shared/schema";
import { useTimer } from "@/hooks/use-timer";

interface NavigationHeaderProps {
  currentSession: Session | null;
  onOpenHistory: () => void;
}

export function NavigationHeader({ currentSession, onOpenHistory }: NavigationHeaderProps) {
  const { timeDisplay } = useTimer(currentSession);

  return (
    <nav className="bg-surface border-b border-gray-200 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <i className="fas fa-project-diagram text-primary text-xl"></i>
          <h1 className="text-xl font-semibold text-gray-900">SystemDesign Prep</h1>
        </div>
      </div>
      
      <div className="flex items-center space-x-4">
        {currentSession && (
          <div className="flex items-center space-x-2 bg-accent/10 text-accent px-3 py-1 rounded-lg text-sm font-medium">
            <i className="fas fa-clock"></i>
            <span>{timeDisplay}</span>
          </div>
        )}
        
        <div className="flex items-center space-x-2">
          <button 
            className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
            onClick={onOpenHistory}
          >
            <i className="fas fa-history"></i>
          </button>
          <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
            <i className="fas fa-cog"></i>
          </button>
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-sm font-medium">
            <span>JD</span>
          </div>
        </div>
      </div>
    </nav>
  );
}
