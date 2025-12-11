import TaskItem from "./TaskItem";

export default function TaskList({ tasks, onToggle, onDelete, onEdit }) {
  if (!tasks || tasks.length === 0)
    return (
      <p className="text-center text-sm text-gray-500 py-6">
        No Tasks - add your first one.
      </p>
    );

  return (
    <div className="space-y-3">
      {TaskList.map((t) => (
        <TaskItem
          key={t.id}
          task={t}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
}
