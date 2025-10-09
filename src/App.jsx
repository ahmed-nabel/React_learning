import { useEffect, useState } from "react";
import "./App.css";
import TheHeader from "./components/TheHeader/TheHeader";
import TheFooter from "./components/TheFooter/TheFooter";

const headerLinks = [
  { title: "Shop", path: "/shop" },
  { title: "On Sale", path: "/on-sale" },
  { title: "new Arrivals", path: "new-arrivals" },
  { title: "Brands", path: "brands" },
];

function App() {
  // use state Hook
  const [counter, setCounter] = useState(0);
  const [toggle, setToggle] = useState(true);

  const handleCounterButtons = (type, value) => {
    if (type === "increase") {
      setCounter((preValue) => preValue + value);
    } else if (type === "decrease") {
      setCounter((preValue) => preValue - value);
    } else {
      setCounter(0);
    }
  };
  console.log("hello from before useEffect");
  useEffect(() => console.log("hello from useEffect"), []);
  console.log("hello from after useEffect");
  return (
    <div className="app">
      <button onClick={() => setToggle(!toggle)}>toggleHeader</button>
      {toggle && <TheHeader headerLinks={headerLinks} />}
      <main>
        <section>
          <h1>hello from react</h1>
          <p>lorem 125</p>
        </section>
        <section>
          <h2>Counter</h2>
          <span>{counter}</span>
          <div className="buttons-wrapper">
            <button onClick={() => handleCounterButtons("increase", 1)}>
              increase
            </button>
            <button onClick={() => handleCounterButtons("decrease", 1)}>
              decrease
            </button>
            <button onClick={() => handleCounterButtons("reset")}>reset</button>
          </div>
        </section>
      </main>

      <TheFooter />
    </div>
  );
}

export default App;
