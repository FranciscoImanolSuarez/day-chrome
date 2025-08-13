
import { useState } from "react";
import { Timer, List, Clock, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "./Button/Button";
import PomodoroTimer from "./PomodoroTimer";
import TodoList from "./TodoList";

const FloatingPanel = () => {
  const [activeTab, setActiveTab] = useState<'pomodoro' | 'todos' | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);

  const togglePanel = (tab: 'pomodoro' | 'todos') => {
    if (activeTab === tab && isExpanded) {
      setIsExpanded(false);
      setTimeout(() => setActiveTab(null), 300);
    } else {
      setActiveTab(tab);
      setIsExpanded(true);
    }
  };

  return (
    <div className="fixed left-6 top-1/2 -translate-y-1/2 z-40">
      <div className="flex items-center">
        {/* Panel Content */}
        <div 
          className={`bg-white/10 backdrop-blur-md border border-white/20 rounded-l-2xl transition-all duration-300 ease-in-out ${
            isExpanded ? 'w-80 opacity-100' : 'w-0 opacity-0'
          } overflow-hidden`}
        >
          {activeTab && (
            <div className="p-6 h-96 overflow-y-auto">
              {activeTab === 'pomodoro' && <PomodoroTimer />}
              {activeTab === 'todos' && <TodoList />}
            </div>
          )}
        </div>

        {/* Control Buttons */}
        <div className="flex flex-col gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-r-2xl p-2">
          <Button
            onClick={() => togglePanel('pomodoro')}
            variant="ghost"
            size="icon"
            className={`text-white hover:bg-white/20 ${
              activeTab === 'pomodoro' ? 'bg-white/20' : ''
            }`}
          >
            <Timer size={20} />
          </Button>
          
          <Button
            onClick={() => togglePanel('todos')}
            variant="ghost"
            size="icon"
            className={`text-white hover:bg-white/20 ${
              activeTab === 'todos' ? 'bg-white/20' : ''
            }`}
          >
            <List size={20} />
          </Button>

          {isExpanded && (
            <Button
              onClick={() => {
                setIsExpanded(false);
                setTimeout(() => setActiveTab(null), 300);
              }}
              variant="ghost"
              size="icon"
              className="text-white hover:bg-white/20"
            >
              <ChevronLeft size={16} />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default FloatingPanel;
