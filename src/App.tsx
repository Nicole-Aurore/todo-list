import { useEffect, useState } from "react"
import TodoItem from "./TodoItem"
import { Construction } from "lucide-react"

type Priority = "Urgente" | "Moyenne" | "Basse"

type Todo = {
  id: number,
  text: string,
  priority: Priority
}

function App() {

  const [input, setInput] = useState("")
  const [priority, setPriority] = useState<Priority>("Moyenne")

  const savedTodos = localStorage.getItem("todos")
  const initialTodos = (() => {
    try {
      const parsed = savedTodos ? JSON.parse(savedTodos) : []
      return Array.isArray(parsed)
        ? parsed.filter(
          (todo) => todo && typeof todo.text === "string" && todo.text.trim() !== ""
        )
        : []
    } catch {
      return []
    }
  })()

  const [todos, setTodos] = useState<Todo[]>(initialTodos)
  const [filter, setFilter] = useState<Priority | "Tous">("Tous")

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }, [todos])

  function addTodo() {
    if (input.trim() === "") {
      return
    }

    const newTodo: Todo = {
      id: Date.now(),
      text: input.trim(),
      priority: priority
    }

    const newTodos = [newTodo, ...todos]
    setTodos(newTodos)
    setInput("")
    setPriority("Moyenne")
    console.log(todos)

  }

  let filtredTodos: Todo[] = []
  if (filter === "Tous") {
    filtredTodos = todos
  } else {
    filtredTodos = todos.filter(todo => todo.priority === filter)
  }
  const urgentCount = todos.filter((t) => t.priority === "Urgente").length
  const mediumCount = todos.filter((t) => t.priority === "Moyenne").length
  const lowCount = todos.filter((t) => t.priority === "Basse").length
  const totalcount = todos.length

  function deleteTodo(id: number) {
    const newTodo = todos.filter((todo) => todo.id !== id)
    setTodos(newTodo)
  }

  const [selectedTodos, setSelectedTodos] = useState<Set<number>>(new Set())

  function toggleSelect(id: number) {
    const newSelected = new Set(selectedTodos)
    if (newSelected.has(id)) {
      newSelected.delete(id)
    } else {
      newSelected.add(id)
    }
    setSelectedTodos(newSelected)
  }

  function finishSelected() {
    const newTodos = todos.filter((todo) =>{
      if(selectedTodos.has(todo.id)){
        return false
      } else {
        return true
      }
      
    })
    setTodos(newTodos)
    setSelectedTodos(new Set())
  }
  return (
    <div className="fex justify-center">
      <div className="w-2/3 flex flex-col  gap-4 my-15 bg-base-300 p-5 rounded-2xl">
        <div className="flex gap-4">
          <input
            type="text"
            placeholder="Ajouter une tâche"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="input w-full" />
          <select
            name=""
            value={priority}
            onChange={(e) => setPriority(e.target.value as Priority)}
            className="select w-full">
            <option value="Urgente">Urgente</option>
            <option value="Moyenne">Moyenne</option>
            <option value="Basse">Basse</option>
          </select>
          <button className="btn btn-primary" onClick={addTodo}>Ajouter</button>
        </div>
        <div className="space-y-2 flex-1 h-fit">
         <div className="flex items-center justify-between">
           <div className="flex flex-wrap gap-4">
            <button
              className={`btn btn-soft ${filter === "Tous" ? "btn-primary" : ""}`}
              onClick={() => setFilter("Tous")}
            >
              Tous ({totalcount})
            </button>
            <button
              className={`btn btn-soft ${filter === "Urgente" ? "btn-primary" : ""}`}
              onClick={() => setFilter("Urgente")}
            >
              Urgente ({urgentCount})
            </button>
            <button
              className={`btn btn-soft ${filter === "Moyenne" ? "btn-primary" : ""}`}
              onClick={() => setFilter("Moyenne")}
            >
              Moyenne ({mediumCount})
            </button>
            <button
              className={`btn btn-soft ${filter === "Basse" ? "btn-primary" : ""}`}
              onClick={() => setFilter("Basse")}
            >
              Basse ({lowCount})
            </button>

          </div>

          <button 
          onClick={finishSelected}
          className="btn btn-primary"
           disabled={selectedTodos.size==0}

          >
            Finir la selection {selectedTodos.size}
          </button>
         </div>


          {filtredTodos.length > 0 ? (
            <ul className="divide-y divide-primary/20">
              {filtredTodos.map((todo) => (
                <TodoItem
                  todo={todo}
                  isSelected={selectedTodos.has(todo.id)}
                  onDelete={() => deleteTodo(todo.id)}
                  onToggleSelect={toggleSelect}
                />
              ))}
            </ul>
          ) : (
            <div className="flex justify-center items-center flex-col p-5">
              <div>
                <Construction strokeWidth={1} className="w-40 h-40 text-primary" />
              </div>
              <p className="text-sm">Aucune tache pour ce filtre</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default App
