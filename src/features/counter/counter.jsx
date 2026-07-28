
import { useDispatch, useSelector } from "react-redux";
import { increment, decrement,reset } from "./counterSlice";
import { Plus, Minus, RotateCcw } from "lucide-react";

const Counter = () => {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div className="bg-zinc-900 border-2 border-yellow-400 rounded-2xl shadow-xl p-8">
      <h2 className="text-3xl font-bold text-yellow-400">Counter</h2>

      <p className="text-gray-400 mt-2">Redux Toolkit State Example</p>

      <div className="flex justify-center mt-8">
        <h1 className="text-7xl font-extrabold text-white">{count}</h1>
      </div>

      <div className="flex flex-wrap justify-center gap-4 mt-8">
        <button
          onClick={() => dispatch(decrement())}
          className="bg-red-600 hover:bg-red-700 transition px-6 py-3 rounded-xl font-bold"
        >
          <Minus size={20} />
        </button>

        <button
          onClick={() => dispatch(reset())}
          className="bg-gray-700 hover:bg-gray-800 px-6 py-3 rounded-xl font-bold flex items-center gap-2"
        >
        
            <RotateCcw size={18} />
            Reset
        </button>

        <button
          onClick={() => dispatch(increment())}
          className="bg-yellow-400 hover:bg-yellow-500 text-black transition px-6 py-3 rounded-xl font-bold"
        >
          <Plus size={20} />
        </button>
      </div>
    </div>
  );
};

export default Counter;
