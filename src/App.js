import './App.css';
import { useRef } from 'react';
import { Timer } from './components/Timer/Timer'

function App() {
  const test = useRef(null)

  console.log(test)
  return (
    <div className="App">
      <form>
        <input placeholder='name' ref={test} />
        <input placeholder='birthday' />
        <input placeholder='password' />
        <button type='submit'>Send data</button>
      </form>
      <Timer />
    </div>
  );
}

export default App;
