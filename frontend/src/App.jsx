import { useEffect, useState } from "react"
import axios from "axios"

const API = "http://localhost:5000/api/todos"

function App() {
  const [todos, setTodos] = useState([])
  const [title, setTitle] = useState("")

  const fetchTodos = async () => {
    const res = await axios.get(API)
    setTodos(res.data)
  }

  useEffect(() => {
    fetchTodos()
  }, [])

  const addTodo = async () => {
    if (!title) return
    await axios.post(API, { title })
    setTitle("")
    fetchTodos()
  }

  const toggleTodo = async (todo) => {
    await axios.put(`${API}/${todo._id}`, {
      completed: !todo.completed
    })
    fetchTodos()
  }

  const deleteTodo = async (id) => {
    await axios.delete(`${API}/${id}`)
    fetchTodos()
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Welcome to</h1>
      <h2>Muttahar Todo App</h2>

      <input
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="New todo"
      />
      <button onClick={addTodo}>Add</button>

      <ul>
        {todos.map(todo => (
          <li key={todo._id}>
            <span
              onClick={() => toggleTodo(todo)}
              style={{
                textDecoration: todo.completed ? "line-through" : ""
              }}
            >
              {todo.title}
            </span>
            <button onClick={() => deleteTodo(todo._id)}>X</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App
