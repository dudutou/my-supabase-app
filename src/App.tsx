import { useEffect, useState } from 'react'
import { supabase } from './lib/supabase'

function App() {
  const [todos, setTodos] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchTodos() {
      const { data, error } = await supabase
        .from('todos')
        .select('*')

      if (error) {
        setError(error.message)
      } else {
        setTodos(data ?? [])
      }

      setLoading(false)
    }

    fetchTodos()
  }, [])

  if (loading) return <div>Loading...</div>

  if (error) return <div>Error: {error}</div>

  return (
    <div>
      <h1>My Supabase Todos</h1>

      {todos.map((todo) => (
        <div key={todo.id}>
          {todo.title}
        </div>
      ))}
    </div>
  )
}

export default App