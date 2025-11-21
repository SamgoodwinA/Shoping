import Navbar from "../components/Navbar"


export default function Welcome(){

    [{id: 1, img:"/images/p1.avif", title:"BIBA", description: "Women Yoke Embroidered Fit & Flare Dress with Dupatta", price: 3500, rating:4.5, show: true},
                 
                 {id: 2, img:"/images/p2.avif", title:"BIBA", description: "Women Floral Print Tiered Dress", price:1155, rating: 3.4, show:true},

                 {id: 3, img:"/images/p3.avif", title:"RIO", description:"Women Polka-Dot Print A-Line Dress with Ruffles", price: 2500, rating: 4.6,  show: true }
]

return(
<div>

<Navbar/>

 <h2>Welcome</h2>

</div>

);




}
