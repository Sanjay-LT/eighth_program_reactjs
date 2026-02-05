import React, { useState } from 'react'

function App() {
  const [activeTab,setactiveTab]=useState("Home")
  return (
    <div style={Styles.Cointainer}>
      <h2>Tab Component</h2>
      <div style={Styles.tabCointainer}>

        <button onClick={()=>setactiveTab("Home")}>Home</button>
        <button onClick={()=>setactiveTab("About")}>About</button>
        <button onClick={()=>setactiveTab("Contact")}>Contact</button>

      </div>
      <div style={Styles.contentBox}></div>
      {activeTab === "Home" && (
        <p>This is home page</p>
      )}
      {activeTab === "About" && (
        <p> Hi About page i'm reactjs</p>
      )}
    </div>
  )
}
const Styles={
  Cointainer:{
    minheight:"220vh",
    background:"skyblue",
    textAlign:"center",
  },
  tabCointainer:{
    padding:"50px",

  },
  contentBox:{
    height:"200px",
    width:"200px",
    border:"1px solid",
    borderRadius:"10px",
    marginLeft:"550px",
  }
}
export default App
