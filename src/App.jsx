import { createSignal, createEffect } from "solid-js";


const App = () => {
  const [darkMode, setDarkMode] = createSignal(false);
  const [todos, setTodos] = createSignal([
    { text: "Abrazar un pingüino", completed: true },
    { text: "Saludar un pingüino", completed: false },
    { text: "Tomar foto a un pingüino", completed: false },
  ])

  createEffect(() => {
    document.body.classList.toggle("dark", darkMode())
  })

  function toggleDarkMode() {
    setDarkMode(!darkMode());
  }

  return (
    <div class="w-full h-full  min-h-screen flex items-center justify-center dark:bg-gray-600 dark:text-white">
      <button class="text-2xl fixed top-0 right-0" onClick={() => toggleDarkMode()}>
        {darkMode() ? "🌚" : "🌞"}
      </button>

      <div>
        <h1 class="text-2xl text-center">Solid Todo App</h1>
        <input class="border dark:text-black bg-white" type="text" />
        <button class="px-2 border">Add</button>
        <ul>
          <For each={todos()}>
            {((todo, index) => (
              <li>
                <input type="checkbox" checked={todo.completed}
                  onchange={() => {
                    setTodos((todos) =>
                      todos.map((t, i) => {
                        return i === index() ? {
                          ...t, completed: !t.completed
                        } : t;
                      })
                    )
                  }}
                />
                <span>
                  <Show when={todo.completed} fallback={todo.text}>
                    <s style="pointer-events: none">{todo.text}</s>
                  </Show>
                </span>
                <button>❌</button>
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
