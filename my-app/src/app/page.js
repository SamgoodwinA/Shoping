'use client';

import Index from "../app/index" 

import {createContext} from 'react';

const data = "Sam"

export const dataContext = createContext(data);


export default function Home() {
  return (
    <div >
      <main >
       
       <dataContext.Provider value={data}>

          <Index/>


       </dataContext.Provider>
          
      </main>
    </div>
  );
}
