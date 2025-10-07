import './App.css'
import ProductCard from './assets/productCard'
import SuperProduct from './assets/superProduct'  

function App() {
  
  return (
    <>
      <div className = "w-full h-screen bg-blue-300">
        <div className = "w-[600px]> h-[600px] justify-around items-center  bg-black flex flex-col">
            <div className = "w-[75px] h-[75px] bg-yellow-600"></div>
            <div className = "w-[75px] h-[75px] bg-amber-800"></div>
            <div className = "w-[75px] h-[75px] bg-pink-300"></div>
            <div className = "w-[75px] h-[75px] bg-purple-300"></div>
        </div>
      </div>
    </>
  ) 
}

export default App
