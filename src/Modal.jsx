import { useState } from 'react'
import './App.css'
import Modal from '/Modal'
function App () {
  const [isOpen, setIsOpen] = useState(false)

  let modalni_ochish = () => {
    setIsOpen(e => !e)
  }

  return (
    <div className='p-5 m-5'>
      <h1 className='text-xl my-5'>MY Books</h1>
      <button
        onClick={modalni_ochish}
        className='text-white py-3 px-5 rounded-xl border-none bg-blue-500 hover:bg-blue-400'
      >
        Add book
      </button>

      {!isOpen && <Modal setIsOpen={setIsOpen} />}
    </div>
  )
}

export default App