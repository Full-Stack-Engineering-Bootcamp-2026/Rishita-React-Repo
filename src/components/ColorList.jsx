function ColorList() {
  const colors = ["Blue", "Purple", "Yellow", "Brown", "Black"];

  return (
    <div>
      <h2>Color List</h2>

      <ul>
        {colors.map((color, index) => (<li key={index}>{color}</li>))}
      </ul>
    </div>
  );
}

export default ColorList;