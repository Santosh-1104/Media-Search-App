// import React from 'react'
import {Route, Routes} from 'react-router-dom'
import HomePage from './pages/HomePage'
import Navbar from './components/Navbar'
// import SearchBar from './components/SearchBar'
// import { setActiveTabs } from './redux/features/searchSlice'
import Tabs from './components/Tabs'
import { ToastContainer } from 'react-toastify'
import CollectionPages from './pages/CollectionPages'

const App = () => {
  return (
    <div className='min-h-screen text-white w-full bg-gray-950'>
      
      <Navbar />
      <Routes>
        <Route path='/' element={<HomePage/>} />
        <Route path='/collection' element={<CollectionPages/>} />
      </Routes>

      <ToastContainer/>

    </div>
  )
}


export default App

