import * as React from "react";
import * as ReactDOM from "react-dom";
import Home from "./pages/Home";

class App extends React.Component {
  constructor(props: any) {
    super(props);
  }

  render() {
    return (
      <Home name="世界" />
    );
  }
}

ReactDOM.render(<App />, document.getElementById("root"));
