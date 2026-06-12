import { useState,useEffect } from 'react'


function App() {
  const fruits = [
          "Apple",
          "Banana",
          "Orange",
          "Mango",
          "Grapes",
          "Pineapple",
          "Papaya",
          "Kiwi"
        ];
    const [searchItem,setSearchItem] = useState('');
    const [darktheme,setDarktheme] = useState(false);
        function handleEvent(e){
          setSearchItem(e.target.value);
        }

        
        const filteredFruit = fruits.filter((x)=>{
              return x.toLowerCase().includes(searchItem.toLowerCase());
            })
        
    function handleClickEvent(){
      setSearchItem('');
    }
  
    function handletheme(){
      setDarktheme(darktheme => !darktheme);
    }

  return (
    <div style={{backgroundColor:darktheme?"green":"white"}}>
      <button onClick={handletheme}>{darktheme?"light theme":"dark theme"}</button>
      <input onChange={handleEvent} placeholder='fruit name' value={searchItem}/>
      {filteredFruit.map((x,index)=>{
        return <li key={x}>{x}</li>
      })}
      <br></br>
      <button onClick={handleClickEvent}>Clear</button>
      {filteredFruit.length === 0 && "NO fruits found"}
      
      <p>Total Fruits :8 <br></br>Showing :{filteredFruit.length}</p>
    </div>
    
  )
}

export default App
