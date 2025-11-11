import { useState } from 'react'


const App = () =>{
  const [counter, setCounter] = useState(0);
  /*setTimeout(
    () => setCounter(counter+1),
    1000
  );*/

  const reseteo = () => setCounter(0);

  const decremento = () => setCounter(counter - 1);

  const incremento = () => setCounter(counter+1);
  
  
  return(
    <div>
      <div>{counter}</div>
      <button onClick={incremento}>
        +1
      </button>

      <button onClick={reseteo}>
        Reiniciar
      </button>

      <button onClick={decremento}>
        Decremento
      </button>
    </div>
  )

}

export default App
