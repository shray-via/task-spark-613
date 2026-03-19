import { motion } from 'framer-motion';
import { Trash2 } from 'lucide-react';

export default function TodoItem({ todo, onDelete }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      className="flex items-center justify-between gap-3 rounded-3xl bg-slate-50 p-4"
    >
      <div className="min-w-0">
        <p className="truncate text-base font-semibold text-ink-500">{todo.title}</p>
        <p className="mt-1 text-sm text-slate-500">Added to your {todo.listName} list</p>
      </div>
      <button
        type="button"
        onClick={() => onDelete(todo.id)}
        aria-label={`Delete ${todo.title}`}
        className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-2xl bg-white text-rose-500 shadow-sm transition hover:-translate-y-0.5 hover:bg-rose-50"
      >
        <Trash2 className="h-5 w-5" />
      </button>
    </motion.div>
  );
}
