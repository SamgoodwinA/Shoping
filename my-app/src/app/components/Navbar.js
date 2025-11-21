'use client';

import { useRouter } from 'next/navigation';

import Link from 'next/link';

export default function Navbar(){

    const router = useRouter();
return (

<nav>

<h2>Vibeful</h2>

{/* <button onClick={()=> router.push('/login')}>Login</button> */}

<Link  className='btn btn-primary'  href='/login'>Login</Link>


</nav>

);




}

