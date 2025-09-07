import './App.css'
import {Card} from "./components/Card.jsx";
import Data from "./dp/data.json"



function App() {
  return (
    <>
        {
            Data.map((card) => {
                const randomImg = Data[Math.floor(Math.random() * Data.length)].img;
                return <Card key={card.id} name={card.name} img={randomImg} id={card.id}/>

            })
        }
    </>
  )
}

export default App
