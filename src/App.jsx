import { createSignal, createEffect, createMemo, Show } from "solid-js";
import { createStore, produce } from "solid-js/store";
import { ButtonDarkMode } from "./components/ButtonDarkMode";
import { Todo } from "./components/Todo";
import { Completed } from "./components/Completed";


const App = () => {
  const todosLS = JSON.parse(window.localStorage.getItem("todos"));
  const [newItem, setNewItem] = createSignal("");
  const [todos, setTodos] = createStore(todosLS ?? [
    { text: "Abrazar un pingüino", completed: true },
    { text: "Saludar un pingüino", completed: false },
    { text: "Tomar foto a un pingüino", completed: false },
  ]);

  createEffect(() => {
    window.localStorage.setItem("todos", JSON.stringify(todos));
  })

  const completedCount = createMemo(() => todos.filter((t) => t.completed).length);

  function addTodo() {
    if (newItem()) {
      setTodos(produce(todos => todos.push({ text: newItem(), completed: false })))
      setNewItem("");
    }
  }

  function removeTodo(index) {
    setTodos(produce((todos) => todos.splice(index, 1)));
  }

  return (
    <div class="w-full h-full  min-h-screen flex items-center justify-center dark:bg-gray-600 dark:text-white">
      <ButtonDarkMode />

      <div class="flex flex-col items-center justify-center">
        <h1 class="text-2xl text-center">Solid Todo App</h1>
        <input class="border dark:text-black bg-white m-5" type="text" value={newItem()} onInput={(e) => setNewItem(e.target.value)} />
        <button class="px-2 border" onClick={() => addTodo()}>Add</button>

        <div class="flex">
          <ul class="m-5">
            <h2 class="font-bold underline">ToDo</h2>
            <For each={todos} fallback="No hay tareas pendientes.">
              {((todo, index) => (
                <Show when={todo.completed === false}>
                  <li>
                    <Todo
                      todo={todo}
                      index={index()} onInputChange={() => {
                        setTodos(produce((todos) => {
                          todos[index()].completed = !todos[index()].completed
                        }))
                      }}
                      onTextChange={(text) => {
                        setTodos(produce((todos) => {
                          todos[index()].text = text;
                        }))
                      }}
                    >
                      {todo.text}
                    </Todo>
                  </li>
                </Show>
              ))}
            </For>
          </ul>
          <ul class="m-5">
            <h2 class="font-bold underline">Completed</h2>
            <For each={todos} fallback="No se han completado tareas.">
              {((todo, index) => (
                <Show when={todo.completed === true}>
                  <li>
                    <Completed
                      todo={todo}
                      index={index()} onInputChange={() => {
                        setTodos(produce((todos) => {
                          todos[index()].completed = !todos[index()].completed
                        }))
                      }}
                      onTextChange={(text) => {
                        setTodos(produce((todos) => {
                          todos[index()].text = text;
                        }))
                      }}
                      onRemove={() => removeTodo(index())}
                    >
                      {todo.text}
                    </Completed>
                  </li>
                </Show>
              ))}
            </For>
          </ul>
        </div>
        <p class="text-sm mt-4">Completed count: {completedCount()}</p>
      </div>
    </div>
  );
};

export default App;
