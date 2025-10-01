import "./App.css";
import TheHeader from "./components/TheHeader/TheHeader";
import TheFooter from "./components/TheFooter/TheFooter";

function App() {
  return (
    <div className="app">
      <TheHeader />
      <main>
        <section>
          <h1>hello from react</h1>
          <p>lorem 125</p>
        </section>
      </main>

      <TheFooter />
    </div>
  );
}

export default App;
