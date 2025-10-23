import { useState } from "react";
import Cem from "./components/Cem.jsx"
import Deneme from "./components/Deneme.jsx"


function App() {
 
  const [count, setCount]= useState('blue')

  console.log("count",count)

  const deneme = "konsola yazılan yazı içeriği";
  const ogrencifonksiyonu = [
    {name:'ogrenci1', id:"11 - C"},
    {name:'ogrenci2', id:"12- A"},
    {name:'ogrenci3', id:"9-B"},
    {name:'topogrenci',id:4},
  ]

  console.log(ogrencifonksiyonu,"ogrenci,")

  const butonatikla= () => {
    if(count >=1){
      setCount(count - 1)
    }
    return
  }

  return (
    <div className="App">
    <div>Cem</div>
  <Cem ibo={deneme} />
 <Deneme/>
 
 {count}

 {
  ogrencifonksiyonu.map((ar,i)=>(
    <div key={ar.id}>{ar.name}</div>
  ))
 };

<div style={}>
  ibocem
</div>

 <button onClick={butonatikla}>Bana Tıkla</button>
    </div>
  );
}

export default App;
