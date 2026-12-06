class Greetings extends React.Component {
  render() {
    this.props = {who:"everyone", job: "Developer", company: "Google",from:this.props.from};
    // Ye normal object assignment hai.
    // static defaultProps = {
    //   who: "everyone",
    //   job: "Developer",
    //   company: "Google",
    //   from: "Unknown"
    // };  

    return (
      <h1>
        Happy New Year To {this.props.who} From {this.props.company} & {this.props.from}
        
      </h1>
    );
  }
}
