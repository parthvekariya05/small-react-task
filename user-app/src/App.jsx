import { useState } from 'react'
import './App.css'
import UserList from './component/UserList'
import ProductList from './component/ProductList'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>      
      <h1>task</h1>
      {/* <UserList /> */}
      <ProductList />
    </>
  )
}

export default App
