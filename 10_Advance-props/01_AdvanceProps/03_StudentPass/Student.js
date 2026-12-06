class Student extends React.Component {
    render() {
      let { name, age, subjects, marks } = this.props;
      let total = 0;
     let marksShow=marks.map((m) => {
        total += m;
        return <li>{m}</li>;
      });
      let sub=subjects.map((s) => {
        return <li>{s}</li>;
      });
      return (
        <div>
          <p>Name:{name}</p>
          <p>{name}'s Age:{age}</p>
          <div>
            Subjects:
            <ul>
              {sub}
            </ul>
          </div>
          <div>
            Marks:
            <ul>
              {marksShow}
            </ul>
          </div>
          <p>
            Total: <strong>{total}</strong>
          </p>
          <p>
            Result: <strong>{total >= 150 ? "Pass" : "Fail"}</strong>
          </p>
        </div>
      );
    }
  }
  