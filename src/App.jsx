import React, { useState } from 'react'

export default function App() {
  // const [name, setname] = useState('')
  // const [email, setemail] = useState('')
  // function handledata(e) {
  //   e.preventDefault()
  //   console.log(name);
  //   console.log(email);
  // }
  const[data,setdata]=useState([])
  function hello(e) { 
    console.log(e.target.value,e.target.checked)      
    if (e.target.checked) {
      setdata([...data,e.target.value])
      
     } 
     else {
      setdata([...data.filter((skill)=>skill != e.target.value)])
      
    }   
  }
  return (
    <div>
      {/* <form onSubmit={handledata}>
        <input onChange={(e) => setname(e.target.value)} type="text" placeholder='enter your name' /><br /><br />
        <input onChange={(e) => setemail(e.target.value)} type="email" placeholder='enter your email' /><br /><br />
        <button>submit</button>
      </form> */}

      <form action="">
        <input type="checkbox" onChange={hello} value={'PHP'} id='php' /> <label htmlFor="php">PHP</label><br />
        <input type="checkbox" onChange={hello} value={'REACT'} id='REACT' /> <label htmlFor="REACT">REACT</label><br />
        <input type="checkbox" onChange={hello} value={'HTML'} id='HTML' /> <label htmlFor="HTML">HTML</label><br />
      </form>
      {data.join(', ')}
    </div>
  )
}
