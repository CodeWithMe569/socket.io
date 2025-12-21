import React, { useState, useEffect } from 'react';
import io from 'socket.io-client';
import './App.css';

const socket = io.connect("http://localhost:8000");

function App() {
  let btn = document.querySelector('#btn');

  const [value, setValue] = useState("");
  const [messageRecieved, setMessageRecieved] = useState("");

  btn.addEventListener('click', () => {
    socket.emit("send_message", {messsage: value});
  });

  useEffect(() => {
    socket.on("recieve_message", (data) => {
      setMessageRecieved(data.message);
    })
  }, [socket]);

  return (
    <div className='App'>
      <form>
        <input type="text" placeholder='Message...' id='message' className="h-3 w-9 m-4 bg-gray-400" value={value} onChange={(e)=>{setValue(e.target.value)}}/>
        <button id='btn' className='bg-emerald-700 w-5 h-2 hover:cursor-pointer'>Send</button>
      </form>
      <h2>Message:</h2>
      {messageRecieved}
    </div>
  )
}

export default App
