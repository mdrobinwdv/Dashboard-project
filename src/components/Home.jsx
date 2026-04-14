import React, { useState } from 'react'
import Header from './Header';

function Home() {
  const [dark,setDark] = useState(false);
  return (
    <>
      <div className={` ${dark ? "bg-black text-white" : "bg-white text-black"}`}>
          <Header dark={dark} setDark={setDark} />
      </div>
    </>
  )
}

export default Home;
