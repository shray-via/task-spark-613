import { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { CheckCircle2, ListTodo, LoaderCircle, Plus, Sparkles, Trash2 } from 'lucide-react';
import TodoItem from './components/TodoItem';

const listThemes = [
  { key: 'today', name: 'Today', color: 'from-brand-500 to-brand-700', accent: 'bg-brand-100 text-brand-700' },
  { key: 'work', name: 'Work', color: 'from-accent-500 to-accent-700', accent: 'bg-accent-100 text-accent-700' },
  { key: 'personal', name: 'Personal', color: 'from-fuchsia-500 to-pink-500', accent: 'bg-pink-100 text-pink-700' },
];

export default function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState('');
  const [listName, setListName] = useState(listThemes[0].key);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const groupedTodos = useMemo(
    () => listThemes.map((theme) => ({ ...theme, items: todos.filter((todo) => todo.listName === theme.key) })),
    [todos]
  );

  const loadTodos = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await axios.get('/api/todos');
      setTodos(response.data);
    } catch {
      setError('Could not load your lists right now. Try again in a moment.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTodos();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!title.trim()) return;

    try {
      setSubmitting(true);
      setError('');
      const response = await axios.post('/api/todos', { title: title.trim(), listName });
      setTodos((current) => [response.data, ...current]);
      setTitle('');
    } catch {
      setError('Your to-do could not be added. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    const previous = todos;
    setTodos((current) => current.filter((todo) => todo.id !== id));

    try {
      await axios.delete(`/api/todos/${id}`);
    } catch {
      setTodos(previous);
      setError('Delete failed, so your to-do was restored.');
    }
  };

  const totalCount = todos.length;

  return (
    <main className="min-h-screen px-4 py-6 text-ink-500 sm:px-5">
      <div className="mx-auto flex max-w-6xl flex-col gap-6">
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="overflow-hidden rounded-[28px] bg-gradient-to-br from-ink-600 via-brand-800 to-accent-700 p-6 text-white shadow-xl shadow-brand-200/60"
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-medium backdrop-blur">
                <Sparkles className="h-4 w-4" />
                Stay on top of everything
              </div>
              <div className="space-y-3">
                <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">GlowList keeps your day clear and focused.</h1>
                <p className="text-base leading-relaxed text-white/80 sm:text-lg">
                  Create to-dos in a tap, sort them into smart lists, and clear them out just as fast.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 rounded-3xl bg-white/10 p-4 backdrop-blur md:min-w-[260px]">
              <div className="rounded-2xl bg-white/10 p-4">
                <p className="text-sm text-white/70">Total to-dos</p>
                <p className="mt-2 text-3xl font-bold">{totalCount}</p>
              </div>
              <div className="rounded-2xl bg-white/10 p-4">
                <p className="text-sm text-white/70">Lists</p>
                <p className="mt-2 text-3xl font-bold">{listThemes.length}</p>
              </div>
            </div>
          </div>
        </motion.section>

        <section className="grid gap-6 lg:grid-cols-[1.1fr_1.4fr]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="rounded-[28px] bg-white/90 p-5 shadow-lg shadow-brand-100"
          >
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-2xl bg-brand-100 p-3 text-brand-700">
                <ListTodo className="h-6 w-6" />
              </div>
              <div>
                <h2 className="text-2xl font-bold tracking-tight">Add a new to-do</h2>
                <p className="text-base text-slate-600">Quick capture for tasks you do not want to forget.</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <label className="block space-y-2">
                <span className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Task</span>
                <input
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  placeholder="Finish project outline"
                  className="min-h-[52px] w-full rounded-2xl border-0 bg-slate-100 px-4 text-base text-ink-500 outline-none ring-2 ring-transparent transition focus:ring-brand-300"
                />
              </label>

              <label className="block space-y-2">
                <span className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">List</span>
                <select
                  value={listName}
                  onChange={(event) => setListName(event.target.value)}
                  className="min-h-[52px] w-full rounded-2xl border-0 bg-slate-100 px-4 text-base text-ink-500 outline-none ring-2 ring-transparent transition focus:ring-brand-300"
                >
                  {listThemes.map((theme) => (
                    <option key={theme.key} value={theme.key}>
                      {theme.name}
                    </option>
                  ))}
                </select>
              </label>

              <button
                type="submit"
                disabled={submitting}
                className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-brand-600 px-6 py-3 text-base font-semibold text-white transition hover:brightness-110 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {submitting ? <LoaderCircle className="h-5 w-5 animate-spin" /> : <Plus className="h-5 w-5" />}
                Add to-do
              </button>
            </form>

            {error ? (
              <div className="mt-4 rounded-2xl bg-rose-50 px-4 py-3 text-base text-rose-700">{error}</div>
            ) : null}
          </motion.div>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="space-y-4"
          >
            {loading ? (
              <div className="flex min-h-[280px] items-center justify-center rounded-[28px] bg-white/90 p-6 shadow-lg shadow-brand-100">
                <LoaderCircle className="h-8 w-8 animate-spin text-brand-600" />
              </div>
            ) : (
              groupedTodos.map((group, index) => (
                <motion.div
                  key={group.key}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: index * 0.08 }}
                  className="rounded-[28px] bg-white/90 p-5 shadow-lg shadow-brand-100"
                >
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <div>
                      <div className={`inline-flex rounded-full px-3 py-1 text-sm font-semibold ${group.accent}`}>{group.name}</div>
                      <h3 className="mt-3 text-xl font-bold tracking-tight">{group.items.length} task{group.items.length === 1 ? '' : 's'}</h3>
                    </div>
                    <div className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${group.color} text-white shadow-md`}>
                      <CheckCircle2 className="h-7 w-7" />
                    </div>
                  </div>

                  {group.items.length ? (
                    <div className="space-y-3">
                      {group.items.map((todo) => (
                        <TodoItem key={todo.id} todo={todo} onDelete={handleDelete} />
                      ))}
                    </div>
                  ) : (
                    <div className="rounded-3xl bg-slate-50 px-4 py-6 text-center text-base text-slate-500">
                      Nothing here yet. Add a task to your {group.name.toLowerCase()} list.
                    </div>
                  )}
                </motion.div>
              ))
            )}
          </motion.section>
        </section>
      </div>
    </main>
  );
}
