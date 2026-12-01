class App extends React.Component {
  render() {
    return (
      <div>
        <RandomNum />
        <Greetings />
      </div>
    );
  }
}
let root = ReactDOM.createRoot(document.querySelector("#root"));
root.render(<App />);
