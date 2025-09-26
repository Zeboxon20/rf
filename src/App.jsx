import { useState } from 'react'
import './App.css'

function App () {
  const [showHide, setShowHide] = useState(false)

  function handleChange () {
    setShowHide(!showHide)
    console.log('show')
  }

  function handleChangeShow () {
    setShowHide(true)
    console.log('show')
  }
  function handleChangeHide () {
    setShowHide(false)
    console.log('hide')
  }
  return (
    <>
      <button onClick={handleChange}>showAndHide</button>
      <button onClick={handleChangeShow}>show</button>
      <button onClick={handleChangeHide}>hide</button>

      {showHide && <div className='ShowHide'></div>}
    </>
  )
}

export default App