import TodoItem from './Todoitem.jsx';
import { useState } from 'react';

export default function App() {
  const [tareas, setTareas] = useState([]);
  const [input, setInput] = useState('');
  const [editandoId, setEditandoId] = useState(null);

  const agregarOActualizarTarea = () => {
    if (input.trim()) {
      if (editandoId) {
        // Actualizar tarea existente
        setTareas(
          tareas.map(tarea =>
            tarea.id === editandoId ? { ...tarea, texto: input.trim() } : tarea
          )
        );
        setEditandoId(null);
      } else {
        // Agregar nueva tarea
        setTareas([
          ...tareas,
          { id: Date.now(), texto: input.trim(), completada: false }
        ]);
      }
      setInput('');
    }
  };

  const toggleCompletada = (id) => {
    setTareas(
      tareas.map(tarea =>
        tarea.id === id ? { ...tarea, completada: !tarea.completada } : tarea
      )
    );
  };

  const eliminarTarea = (id) => {
    setTareas(tareas.filter(tarea => tarea.id !== id));
    // Si estás editando esa tarea, cancela la edición
    if (editandoId === id) {
      setEditandoId(null);
      setInput('');
    }
  };

  const editarTarea = (tarea) => {
    setInput(tarea.texto);
    setEditandoId(tarea.id);
  };

  return (
    <div className='max-w-md mx-auto mt-10 px-4'>
      <h1 className='text-3xl font-bold mb-5 text-center'>Mi lista de tareas React</h1>
      <div className='flex gap-3 mb-4'>
        <input
          className='flex-1 p-2 border rounded'
          type="text"
          placeholder='Agregar tarea'
          value={input}
          onChange={e => setInput(e.target.value)}
        />
        <button
          onClick={agregarOActualizarTarea}
          className='bg-blue-500 text-white px-4 py-2 rounded'
        >
          {editandoId ? 'Actualizar' : 'Añadir tarea'}
        </button>
      </div>

      <div className='space-y-2'>
        {tareas.map(tarea => (
          <TodoItem
            key={tarea.id}
            tarea={tarea}
            toggleCompletada={toggleCompletada}
            eliminarTarea={eliminarTarea}
            editarTarea={editarTarea}
          />
        ))}
      </div>
    </div>
  );
}
