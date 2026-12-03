class App extends React.Component {
  render() {
    return (
      <Student
        name="Amit"
        age={25}
        subjects={["phy", "chem", "maths"]}
        marks={[50, 60, 70]}
        isPass={true}
        address={{ city: "Bhopal", pincode: 462016 }}
      />
    );
  }
}
let root = ReactDOM.createRoot(document.querySelector("#root"));
root.render(<App />);
