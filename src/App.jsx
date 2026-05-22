
import { Suspense } from 'react'
import './App.css'
import Bottoles from './components/bottle/bottoles'

// const bottlesPromis = fetch('./bottle.json')
// .then(res => res.json())

// const bottlesPromis2 = fetch('https://raw.githubusercontent.com/neamat221/bottles/refs/heads/main/bottles.json')
// .then(res => res.json())


const bottlesPromis = fetch('./bottles.json')
.then(res => res.json())


function App() {
  // const bottles = [
  //   {id: 1, name:'pink nick bottle', price:500, color:'pink'},
  //   {id: 2, name:'pink nick bottle', price:500, color:'pink'},
  //   {id: 3, name:'pink nick bottle', price:5005, color:'pink'},
  //   {id: 4, name:'pink nick bottle', price:501, color:'pink'},
  //   {id: 5, name:'pink nick bottle', price:5010, color:'pink'},          
  //   {id: 6, name:'pink nick bottle', price:50, color:'pink'},
  // ]


  return (
    <>
      <section id="center">
          <h1>Water bottle</h1>
          <Suspense fallback={<h3>Bottles are loading.....</h3>}>
          <Bottoles bottlesPromis={bottlesPromis}></Bottoles>
          </Suspense>
     
      </section>

      
    </>
  )
}

export default App
