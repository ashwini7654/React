class App extends React.Component{
    render()
    {
        return <div>
            <Hello/>
            <Bye/>
        </div>
    }
  }
  let root=ReactDOM.createRoot(document.querySelector("#root"));
  root.render(<App/>);