class Greetings extends React.Component {
  render() {
    this.props = { job: "Developer", company: "Google" };
    return (
      <h1>
        Happy New Year To {this.props.job} From {this.props.company}
      </h1>
    );
  }
}
