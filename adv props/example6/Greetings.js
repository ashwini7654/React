class Greetings extends React.Component {
  static defaultProps={who:"Everyone",from:"Team SCA"}
  render() {
    return (
      <h1>
        Happy New Year To {this.props.who} From {this.props.from}
      </h1>
    );
  }
}
