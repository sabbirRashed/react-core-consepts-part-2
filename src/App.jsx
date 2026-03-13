
import './App.css'
import Batter from './batter'
import Counter from './count'

function App() {

  function handleClick() {
    alert('you clicked the button')
  }
  const handleClick3 = () => {
    alert("you clicked 3rd button")
  }
  const handleClick5 = (number) => {
    alert(number + 5);
  }

  return (
    <>
      <div>
        <Batter></Batter>
        <Counter></Counter>
        <h1>Get started</h1>
        <button onClick={handleClick}>click me!</button>
        <button onClick={
          function handleClick() {
            alert('you clicked the 2nd button')
          }}>click me!</button>
        <button onClick={handleClick3}>click me3</button>
        <button onClick={() => { alert('clicked 4th button') }}>click me4</button>
        <button onClick={() => handleClick5(10)} >click me5</button>
      </div>

    </>
  )
}

export default App
