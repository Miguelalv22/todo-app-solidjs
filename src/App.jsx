import { createSignal, createEffect } from "solid-js";


const App = () => {
  const [darkMode, setDarkMode] = createSignal(false);
  const [todos, setTodos] = createSignal([
    { text: "Abrazar un pingüino", completed: true },
    { text: "Saludar un pingüino", completed: false },
    { text: "Tomar foto a un pingüino", completed: false },
  ]);
  const [newItem, setNewItem] = createSignal("");

  createEffect(() => {
    document.body.classList.toggle("dark", darkMode())
  })

  function toggleDarkMode() {
    setDarkMode(!darkMode());
  }

  function addTodo() {
    if (newItem()) {
      setTodos([...todos(), { text: newItem(), completed: false }])
      setNewItem("");
    }
  }

  function removeTodo(index) {
    const newTodos = [...todos()];
    newTodos.splice(index, 1);
    setTodos(newTodos);
  }

  return (
    <div class="w-full h-full  min-h-screen flex items-center justify-center dark:bg-gray-600 dark:text-white">
      <button class="text-2xl fixed top-0 right-0" onClick={() => toggleDarkMode()}>
        {darkMode() ? "🌚" : "🌞"}
      </button>

      <div>
        <h1 class="text-2xl text-center">Solid Todo App</h1>
        <input class="border dark:text-black bg-white" type="text" value={newItem()} onInput={(e) => setNewItem(e.target.value)} />
        <button class="px-2 border" onClick={() => addTodo()}>Add</button>
        <ul>
          <For each={todos()}>
            {((todo, index) => (
              <li>
                <input type="checkbox" checked={todo.completed}
                  onChange={() => {
                    setTodos((todos) =>
                      todos.map((t, i) => {
                        return i === index() ? {
                          ...t, completed: !t.completed
                        } : t;
                      })
                    )
                  }}
                />
                <span onDblClick={(e) => {
                  e.target.setAttribute("contenteditable", true);
                  e.target.focus();
                }}
                  onBlur={(e) => {
                    e.target.removeAttribute("contenteditable");
                    setTodos((todos) => todos.map((t, i) => {
                      return i === index() ? { ...t, text: e.target.innerText } : t;
                    }))
                  }}
                >
                  <Show when={todo.completed} fallback={todo.text}>
                    <s style="pointer-events: none">{todo.text}</s>
                  </Show>
                </span>
                <button onClick={() => removeTodo(index())}>❌</button>
              </li>
            ))}
          </For>
        </ul>
        <p class="text-sm mt-4">Completed count: {0}</p>
      </div>
    </div>
  );
};

export default App;
