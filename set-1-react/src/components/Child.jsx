function Child({ name, age }) {
  return (
    <div className="card">
      <h2>Details</h2>
      <p>Name: {name}</p>
      <p>Age: {age}</p>
    </div>
  )
}

export default Child