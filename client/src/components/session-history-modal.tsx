import { useQuery } from "@tanstack/react-query";
import { Session } from "@shared/schema";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface SessionHistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoadSession: (session: Session) => void;
}

export function SessionHistoryModal({ isOpen, onClose, onLoadSession }: SessionHistoryModalProps) {
  const { data: sessions = [], isLoading } = useQuery({
    queryKey: ["/api/sessions"],
    enabled: isOpen,
  });

  const completedSessions = sessions.filter((session: Session) => session.status === "completed");

  const formatDuration = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "easy": return "bg-green-100 text-green-800";
      case "medium": return "bg-orange-100 text-orange-800";
      case "hard": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "social": return "bg-purple-100 text-purple-800";
      case "ecommerce": return "bg-yellow-100 text-yellow-800";
      case "chat": return "bg-blue-100 text-blue-800";
      case "streaming": return "bg-pink-100 text-pink-800";
      case "data": return "bg-indigo-100 text-indigo-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] flex flex-col">
        <DialogHeader>
          <DialogTitle>Session History</DialogTitle>
        </DialogHeader>
        
        <div className="flex-1 overflow-y-auto">
          {isLoading ? (
            <div className="flex items-center justify-center py-8">
              <div className="text-gray-500">Loading sessions...</div>
            </div>
          ) : completedSessions.length === 0 ? (
            <div className="flex items-center justify-center py-8">
              <div className="text-gray-500">No completed sessions found</div>
            </div>
          ) : (
            <div className="space-y-4">
              {completedSessions.map((session: Session) => (
                <div 
                  key={session.id} 
                  className="border border-gray-200 rounded-lg p-4 hover:border-primary transition-colors"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium text-gray-900">{session.questionTitle}</h3>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-gray-500">
                        {session.endTime ? formatDate(session.endTime) : formatDate(session.startTime)}
                      </span>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          onLoadSession(session);
                          onClose();
                        }}
                        className="text-primary hover:text-blue-700"
                      >
                        <i className="fas fa-external-link-alt"></i>
                      </Button>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    {session.duration && (
                      <span>
                        <i className="fas fa-clock mr-1"></i>
                        {formatDuration(session.duration)}
                      </span>
                    )}
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(session.category)}`}>
                      <i className="fas fa-tag mr-1"></i>
                      {session.category.charAt(0).toUpperCase() + session.category.slice(1)}
                    </span>
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(session.difficulty)}`}>
                      <i className="fas fa-signal mr-1"></i>
                      {session.difficulty.charAt(0).toUpperCase() + session.difficulty.slice(1)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
