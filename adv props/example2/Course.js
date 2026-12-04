class Course extends React.Component {
  render() {
    let { name, titles } = this.props;

    return (
      <div>
        <p>Course Name:{name}</p>
        <div>
          Titles
          <ul>
            {titles.map((t) => (
              <li>{t}</li>
            ))}
          </ul>
        </div>
      </div>
    );
  }
}
