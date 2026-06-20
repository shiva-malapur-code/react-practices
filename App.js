// Nested elements

const parent = React.createElement(
  "div",
  { id: "parent" },
  React.createElement(
    "h1",
    {
      id: "heading",
    },
    "h1 Tag"
  )
);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);
