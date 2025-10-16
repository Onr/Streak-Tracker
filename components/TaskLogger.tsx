import React from 'react';

interface TaskLoggerProps {
  onLogTask: () => void;
}

const TaskLogger: React.FC<TaskLoggerProps> = ({ onLogTask }) => {
    return (
        <button
            onClick={onLogTask}
            className="w-full py-6 px-6 bg-cyan-600 text-white font-bold text-2xl rounded-lg hover:bg-cyan-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-cyan-400 transition-all duration-150 ease-in-out transform active:scale-95 active:brightness-90"
        >
            DONE
        </button>
    );
};

export default TaskLogger;
