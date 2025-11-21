'use client';
 import 'bootstrap/dist/css/bootstrap.min.css';

import React, { useState} from 'react';

export default function Login(){

 
const [matchPass,setMatchPass] = useState(true);

const [pass1,setPass1] = useState('');

const [pass2,setPass2] = useState('');


function handlePass1(e){

  setPass1(e.target.value);
  


}

function handlePass2(e){

    setPass2(e.target.value);

    if(pass1 != e.target.value){

      setMatchPass(false);
    }else{

      setMatchPass(true);
    }

}



return(

<>





  <form>
  <div className="mb-3">
    <label className="form-label">Email address</label>
    <input type="email" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp"/>

  </div>
  <div className="mb-3">
    <label  className="form-label">Password</label>
    <input value={pass1} type="password" onChange={handlePass1} className="form-control" id="exampleInputPassword1"/>
  </div>
   <div className="mb-3">
    <label  className="form-label">Re-Enter Password</label>
    <input value={pass2} type="password" onChange={handlePass2} className="form-control" id="exampleInputPassword2"/>
  </div>
  <div className="mb-3 form-check">
    <input type="checkbox" className="form-check-input" id="exampleCheck1"/>
    <label className="form-check-label" >Check me out</label>
  </div>
  { !matchPass && <p>password not matched!</p>}
  <button type="submit" className="btn btn-primary">Submit</button>
</form>


</>

)



}