const heading = React.createElement("div", { id: "parent" }, [
  React.createElement("div", { id: "child1" }, [
    React.createElement("h1", null, "headTag"),
    React.createElement("h2", null, "Headtag2"),
  ]),
  React.createElement("div", { id: "child2" }, [
    React.createElement("h1", null, "headTag"),
    React.createElement("h2", null, "Headtag2"),
  ]),
]);
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(heading);
