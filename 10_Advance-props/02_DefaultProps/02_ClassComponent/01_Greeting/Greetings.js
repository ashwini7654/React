class Greetings extends React.Component {
   static defaultProps = {
      who: "Guest",
      from: "Anonymous"
    };

  render() {
    let {who,from}=this.props
   
    return (
      <h1>
        Happy New Year To {String(who)} From {String(from)}
      </h1>
    );
  }
}
