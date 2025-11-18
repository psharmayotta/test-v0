import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';

interface Task {
  id: number;
  title: string;
  due_date: string;
  category: string;
  done: boolean;
}

const App: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    axios.get('/api/tasks').then(response => {
      setTasks(response.data);
    });
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const handleOnDragEnd = (result: any) => {
    if (!result.destination) return;
    const items = Array.from(tasks);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);
    setTasks(items);
  };

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="bg-gray-100 dark:bg-gray-800 min-h-screen transition duration-500">
        <button onClick={toggleDarkMode} className="m-4 p-2 text-white bg-indigo-600 rounded">
          Toggle Dark Mode
        </button>
        <DragDropContext onDragEnd={handleOnDragEnd}>
          <Droppable droppableId="tasks">
            {(provided) => (
              <ul className="p-4" {...provided.droppableProps} ref={provided.innerRef}>
                {tasks.map(({ id, title, due_date, category, done }, index) => (
                  <Draggable key={id} draggableId={id.toString()} index={index}>
                    {(provided) => (
                      <li
                        className={`p-4 mb-2 bg-white dark:bg-gray-700 ${done ? 'line-through' : ''} rounded`}
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                      >
                        <div className="flex justify-between">
                          <span>{title}</span>
                          <span>{due_date}</span>
                        </div>
                        <div className="text-sm text-gray-500">{category}</div>
                      </li>
                    )}
                  </Draggable>
                ))}
                {provided.placeholder}
              </ul>
            )}
          </Droppable>
        </DragDropContext>
      </div>
    </div>
  );
};

export default App;
