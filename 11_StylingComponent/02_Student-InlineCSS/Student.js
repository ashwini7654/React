class Student extends React.Component {
  render() {
    let { name, age, subjects, marks } = this.props;
    let total = 0;
    let arr = marks.map((m, index) => {
      total += m;
      return <li key={index}>{m}</li>;
    });

    return (
      <div style={{
        border: "1px solid black",
        width: "display: inline-block",
        padding: "10px",
        backgroundColor: "lightblue",
      }}>
        <div>
          <p>Name:{name}</p>
          <p>{name}'s Age:{age}</p>
          <div>
            Subjects:
            <ul>
              {subjects.map((s, index) => (
                <li key={index}>{s}</li>
              ))}
            </ul>
          </div>
          <div>
            Marks:
            <ul>{arr} </ul>
          </div>
          <p>
            Total: <strong>{total}</strong>
          </p>
          <p>
            Result: <strong>{total >= 150 ? "Pass" : "Fail"}</strong>
          </p>
        </div>
      </div>
    );
  }
}
  