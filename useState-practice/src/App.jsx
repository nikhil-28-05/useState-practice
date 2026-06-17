import Counter from "./components/Counter";
import Toggle from "./components/Toggle";
import TextInput from "./components/TextInput";
import LikeButton from "./components/LikeButton";
import TodoList from "./components/TodoList";
import FormExample from "./components/FormExample";

function App() {
  return (
    <div>
      <h1>useState Practice Project</h1>

      <Counter />
      <Toggle />
      <TextInput />
      <LikeButton />
      <TodoList />
      <FormExample />
    </div>
  );
}

export default App;