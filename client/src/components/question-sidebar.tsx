import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Question, Session } from "@shared/schema";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface QuestionSidebarProps {
  isOpen: boolean;
  onToggle: () => void;
  selectedQuestion: Question | null;
  onSelectQuestion: (question: Question) => void;
  currentSession: Session | null;
  onSessionUpdate: (session: Session | null) => void;
}

export function QuestionSidebar({ 
  isOpen, 
  onToggle, 
  selectedQuestion, 
  onSelectQuestion, 
  currentSession,
  onSessionUpdate 
}: QuestionSidebarProps) {
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [difficultyFilter, setDifficultyFilter] = useState("all");
  const { toast } = useToast();

  const { data: questions = [], isLoading } = useQuery({
    queryKey: ["/api/questions", { category: categoryFilter, difficulty: difficultyFilter }],
  });

  const startSessionMutation = useMutation({
    mutationFn: async (questionId: string) => {
      const question = questions.find(q => q.id === questionId);
      if (!question) throw new Error("Question not found");

      const sessionData = {
        questionId: question.id,
        questionTitle: question.title,
        category: question.category,
        difficulty: question.difficulty,
        startTime: new Date(),
        status: "active" as const,
      };

      const response = await apiRequest("POST", "/api/sessions", sessionData);
      return response.json();
    },
    onSuccess: (session) => {
      onSessionUpdate(session);
      toast({
        title: "Interview Started",
        description: `Timer started for ${session.questionTitle}`,
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to start interview session",
        variant: "destructive",
      });
    },
  });

  const endSessionMutation = useMutation({
    mutationFn: async () => {
      if (!currentSession) return;
      
      const endTime = new Date();
      const duration = Math.floor((endTime.getTime() - new Date(currentSession.startTime).getTime()) / 1000);
      
      const response = await apiRequest("PATCH", `/api/sessions/${currentSession.id}`, {
        endTime,
        duration,
        status: "completed",
      });
      return response.json();
    },
    onSuccess: () => {
      onSessionUpdate(null);
      queryClient.invalidateQueries({ queryKey: ["/api/sessions"] });
      toast({
        title: "Interview Completed",
        description: "Session saved successfully",
      });
    },
  });

  const pauseSessionMutation = useMutation({
    mutationFn: async () => {
      if (!currentSession) return;
      
      const response = await apiRequest("PATCH", `/api/sessions/${currentSession.id}`, {
        status: currentSession.status === "paused" ? "active" : "paused",
      });
      return response.json();
    },
    onSuccess: (session) => {
      onSessionUpdate(session);
    },
  });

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

  if (!isOpen) return null;

  return (
    <div className="w-80 bg-surface border-r border-gray-200 flex flex-col" id="questionSidebar">
      {/* Question Categories Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-gray-900">Interview Questions</h2>
          <button 
            className="text-gray-400 hover:text-gray-600 lg:hidden" 
            onClick={onToggle}
          >
            <i className="fas fa-times"></i>
          </button>
        </div>
        
        {/* Category Filter */}
        <div className="space-y-2">
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="All Categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="social">Social Media</SelectItem>
              <SelectItem value="ecommerce">E-commerce</SelectItem>
              <SelectItem value="chat">Chat Systems</SelectItem>
              <SelectItem value="streaming">Video Streaming</SelectItem>
              <SelectItem value="data">Data Processing</SelectItem>
            </SelectContent>
          </Select>
          
          <div className="flex space-x-2">
            <Select value={difficultyFilter} onValueChange={setDifficultyFilter}>
              <SelectTrigger className="flex-1">
                <SelectValue placeholder="All Levels" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Levels</SelectItem>
                <SelectItem value="easy">Easy</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="hard">Hard</SelectItem>
              </SelectContent>
            </Select>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => {
                const randomQuestion = questions[Math.floor(Math.random() * questions.length)];
                if (randomQuestion) onSelectQuestion(randomQuestion);
              }}
            >
              <i className="fas fa-random"></i>
            </Button>
          </div>
        </div>
      </div>
      
      {/* Current Question */}
      {selectedQuestion && (
        <div className="p-4 border-b border-gray-200 bg-blue-50/50">
          <div className="flex items-center space-x-2 mb-2">
            <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(selectedQuestion.difficulty)}`}>
              {selectedQuestion.difficulty.charAt(0).toUpperCase() + selectedQuestion.difficulty.slice(1)}
            </span>
            <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(selectedQuestion.category)}`}>
              {selectedQuestion.category.charAt(0).toUpperCase() + selectedQuestion.category.slice(1)}
            </span>
          </div>
          <h3 className="font-semibold text-gray-900 mb-3">{selectedQuestion.title}</h3>
          <div className="text-sm text-gray-600 space-y-2">
            <div>
              <strong>Requirements:</strong>
              <ul className="list-disc list-inside mt-1 space-y-1">
                {selectedQuestion.requirements.map((req, index) => (
                  <li key={index}>{req}</li>
                ))}
              </ul>
            </div>
            <div>
              <strong>Scale:</strong>
              <p>{selectedQuestion.scale}</p>
            </div>
          </div>
        </div>
      )}
      
      {/* Question List */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-4 space-y-3">
          {isLoading ? (
            <div className="text-center text-gray-500">Loading questions...</div>
          ) : questions.length === 0 ? (
            <div className="text-center text-gray-500">No questions found</div>
          ) : (
            questions.map((question: Question) => (
              <div 
                key={question.id}
                className={`p-3 border border-gray-200 rounded-lg hover:border-primary hover:bg-blue-50/30 cursor-pointer transition-all ${
                  selectedQuestion?.id === question.id ? 'border-primary bg-blue-50/30' : ''
                }`}
                onClick={() => onSelectQuestion(question)}
              >
                <div className="flex items-center space-x-2 mb-2">
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(question.difficulty)}`}>
                    {question.difficulty.charAt(0).toUpperCase() + question.difficulty.slice(1)}
                  </span>
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(question.category)}`}>
                    {question.category.charAt(0).toUpperCase() + question.category.slice(1)}
                  </span>
                </div>
                <h4 className="font-medium text-gray-900 text-sm">{question.title}</h4>
                <p className="text-xs text-gray-500 mt-1">{question.description}</p>
              </div>
            ))
          )}
        </div>
      </div>
      
      {/* Session Controls */}
      <div className="p-4 border-t border-gray-200 space-y-3">
        <div className="flex space-x-2">
          {!currentSession ? (
            <Button 
              className="flex-1 bg-accent hover:bg-green-600 text-white"
              onClick={() => selectedQuestion && startSessionMutation.mutate(selectedQuestion.id)}
              disabled={!selectedQuestion || startSessionMutation.isPending}
            >
              <i className="fas fa-play mr-2"></i>
              {startSessionMutation.isPending ? "Starting..." : "Start Interview"}
            </Button>
          ) : (
            <Button 
              variant="outline"
              className="flex-1"
              onClick={() => pauseSessionMutation.mutate()}
              disabled={pauseSessionMutation.isPending}
            >
              <i className={`fas fa-${currentSession.status === "paused" ? "play" : "pause"} mr-2`}></i>
              {currentSession.status === "paused" ? "Resume" : "Pause"}
            </Button>
          )}
        </div>
        
        {currentSession && (
          <Button 
            variant="outline" 
            className="w-full"
            onClick={() => endSessionMutation.mutate()}
            disabled={endSessionMutation.isPending}
          >
            <i className="fas fa-stop mr-2"></i>
            {endSessionMutation.isPending ? "Ending..." : "End & Export"}
          </Button>
        )}
      </div>
    </div>
  );
}
