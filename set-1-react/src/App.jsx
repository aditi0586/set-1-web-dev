import Child from "./components/Child"
import Users from "./components/Users"
import "./App.css"

function App() {
  const name = "Aditi"
  const age = 19

  return (
    <div className="app">
      <h1>component</h1>

      <Child name={name} age={age} />

      <Users />
    </div>
  )
}

export default App