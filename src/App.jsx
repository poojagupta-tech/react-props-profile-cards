import React, { useState } from 'react'
import Card from './Components/Card'

function App() {
  const data = [
    {name: "Jonii", profession: "makeupArtist", image:"https://imgs.search.brave.com/eBAiNVU0tOb0PUtY40bR3oM1jxrGo6YwLmLEhSBmAeE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly91cy4x/MjNyZi5jb20vNDUw/d20vc3ZldGFtYXJ0/L3N2ZXRhbWFydDE0/MDMvc3ZldGFtYXJ0/MTQwMzAwMDYxLzI2/NjI5Mzk0LWN1dGUt/bGl0dGxlLWdpcmwt/d2l0aC1saXBzdGlj/ay1hbmQtbWlycm9y/LmpwZz92ZXI9Ng",friends:false},
    {name: "Juhiii", profession: "coder", image:"https://imgs.search.brave.com/o3sGoX5V0gSpSkRy-gkyJ5wrBqVEjtYAZy9qvJbq48o/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5lYXN5LXBlYXN5/LmFpL2M2MDVlOWI4/LTM4MTEtNGUwMC04/ZDRlLTdlOTA5ODZh/MTA5Yy85NDQ5OWIz/OS05ZWVmLTQ1YTEt/OTgzMS05MDlkY2U0/NmFjOTRfbWVkaXVt/LndlYnA",friends:false},
    {name: "Ruhiii", profession: "Army",image:"https://imgs.search.brave.com/SYk7iN239um4tG42jJoLHrxvTb1szp7TwR3pyuVWuFk/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90aGVk/YWlseWd1YXJkaWFu/LmNvbS93cC1jb250/ZW50L3VwbG9hZHMv/MjAyNS8wOS9iZWF1/dGlmdWwtd29tZW4t/c29sZGllcnMtb2Yt/cGFraXN0YW4tYXJt/eS1waW50ZXJlc3Qu/anBn",friends: false},
    {name: "Neha", profession: "painting",image:"https://imgs.search.brave.com/VOHLlNCQ4ky7sPBMoyYdz4h_ScG2Z9ABF1mo4pigKTk/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90NC5m/dGNkbi5uZXQvanBn/LzA0LzA5LzAwLzk5/LzM2MF9GXzQwOTAw/OTkwMl9HU1hGeEFV/YjRBWGJ6Mkp4alhO/N3FlYUVKSExsVGll/Wi5qcGc",friends: false}
  ];

  const [realdata, setRealData] = useState(data);
  const handleFriendButton = (cardindex)=>{
    setRealData((previous)=>{
      return previous.map((item,index)=>{
        if(index === cardindex){
          return {...item, friends : !item.friends}
        }
        return item;
      })
    })
  }
  return (
    <>
    <div className='w-full h-screen bg-zinc-300 flex gap-4 items-center justify-center'>
      {realdata.map((item, index)=>(
        <Card values={item} key={index} index={index} handleClick={handleFriendButton}/>
      ))}
      
    </div>
    </>
  )
}

export default App
