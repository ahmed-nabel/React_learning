import { increment } from "@/store/counterSlice/counterSlice";
import { useSelector, useDispatch } from "react-redux";

export default function Home() {
  const { value: counterValue } = useSelector(({ counter }) => counter);
  const dispatch = useDispatch();
  return (
    <div className="home-page">
      <h1>homepage</h1>
      <h2>counter: {counterValue}</h2>
      <button onClick={() => dispatch(increment())}>increase</button>
    </div>
  );
}
