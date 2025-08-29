import { TrashIcon } from "@heroicons/react/24/solid";

export default function TodoItem({ tarea, toggleCompletada, eliminarTarea, editarTarea }) {
  return (
    <div className="flex items-center justify-between p-3 bg-white shadow-md rounded">
      <span
        style={{ textDecoration: tarea.completada ? 'line-through' : 'none' }}
        className={`flex-1 ${tarea.completada ? 'text-gray-500' : ''}`}
      >
        {tarea.texto}
      </span>

      <div className="flex items-center gap-2">
        <button
          onClick={() => editarTarea(tarea)}
          className="text-blue-600 hover:underline"
          title="Editar tarea"
        >
          Editar
        </button>

        <input
          className="w-4 h-4"
          type="checkbox"
          onChange={() => toggleCompletada(tarea.id)}
          checked={tarea.completada}
          title="Marcar como completada"
        />

        <button
          onClick={() => eliminarTarea(tarea.id)}
          title="Eliminar tarea"
        >
          <TrashIcon className="w-5 h-5 text-red-500 hover:text-red-700" />
        </button>
      </div>
    </div>
  );
}
