// import Counting from './features/counter/counter.jsx'
// import ToDoMain  from './features/todo/Todo.jsx';
// let App=()=>{
//   return(
//     <div>
//       <ToDoMain />
//     </div>
//   )
// }

// export default App;


import Counter from "./features/counter/Counter";
import ToDoMain from "./features/todo/Todo";

function App() {
  return (
    <div className="min-h-screen bg-black">

      {/* Navigation */}

      <nav className="border-b border-yellow-400 bg-zinc-950">

        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">

          <div>

            <h1 className="text-3xl font-bold text-yellow-400">
              ReduxToolkit -- Implementation
            </h1>

            <p className="text-gray-400 mt-1">
              Mini Hackathon 2026
            </p>

          </div>

          <div className="text-gray-300 hidden md:block">

            Tech Stack -- • React • Redux Toolkit • Tailwind CSS

          </div>

        </div>

      </nav>

      {/* Dashboard */}

      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* Counter */}

        <Counter />

        {/* Todo */}

        <div className="mt-10">

          <ToDoMain />

        </div>

      </div>

      {/* Footer */}

      <footer className="border-t border-yellow-400 mt-12">

        <div className="max-w-7xl mx-auto px-6 py-6 text-center text-gray-500">

          Built by using React, Redux Toolkit & Tailwind CSS -- 2026

        </div>

      </footer>

    </div>
  );
}

export default App;