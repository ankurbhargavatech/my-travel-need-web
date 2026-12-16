




import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";

const CarDetails = () => {

   let id=0;
      let img= "/src/assets/img/car1.png";
      let name = "Cadillac Escalade";
        let price = "22,440";


  return (
    <>
    <Navbar />
    <div className=" container pt-24">
      <div>
        <h1 className=" font-bold text-4xl text-center">
          Car  <span className=" text-primary">Details</span>
        </h1>
      </div>

        
<Link
          to="/cars"
          className=" bg-secondary text-white text-base md:text-lg px-2 md:px-3 py-1 rounded-md hover:bg-primary transition duration-200 ease-linear"
        >
          Back to cars
        </Link>
<img  alt="img" />
      <h1 className=" font-bold text-xl pl-5 text-primary">jkljljljljljk</h1>
      <p className=" pl-5 pb-4">
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Pariatur,
        doloribus?
      </p>
      <h3 className=" font-semibold text-xl">22323233232</h3>
      
      <div>



<table class="table-auto table-auto border-collapse border border-slate-400 w-full mt-8">
  <thead>
    <tr>
      <th>Items</th>
      <th>Value</th>
      
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>The Sliding Mr. Bones (Next Stop, Pottersville)</td>
      <td>Malcolm Lockyer</td>
      
    </tr>
    <tr>
      <td>Witchy Woman</td>
      <td>The Eagles</td>
      
    </tr>
    <tr>
      <td>Shining Star</td>
      <td>Earth, Wind, and Fire</td>
      
    </tr>
     <tr>
      <td>The Sliding Mr. Bones (Next Stop, Pottersville)</td>
      <td>Malcolm Lockyer</td>
      
    </tr>
    <tr>
      <td>Witchy Woman</td>
      <td>The Eagles</td>
      
    </tr>
    <tr>
      <td>Shining Star</td>
      <td>Earth, Wind, and Fire</td>
      
    </tr>
     <tr>
      <td>The Sliding Mr. Bones (Next Stop, Pottersville)</td>
      <td>Malcolm Lockyer</td>
      
    </tr>
    <tr>
      <td>Witchy Woman</td>
      <td>The Eagles</td>
      
    </tr>
    <tr>
      <td>Shining Star</td>
      <td>Earth, Wind, and Fire</td>
      
    </tr>
     <tr>
      <td>The Sliding Mr. Bones (Next Stop, Pottersville)</td>
      <td>Malcolm Lockyer</td>
      
    </tr>
    <tr>
      <td>Witchy Woman</td>
      <td>The Eagles</td>
      
    </tr>
    <tr>
      <td>Shining Star</td>
      <td>Earth, Wind, and Fire</td>
      
    </tr>
     <tr>
      <td>The Sliding Mr. Bones (Next Stop, Pottersville)</td>
      <td>Malcolm Lockyer</td>
      
    </tr>
    <tr>
      <td>Witchy Woman</td>
      <td>The Eagles</td>
      
    </tr>
    <tr>
      <td>Shining Star</td>
      <td>Earth, Wind, and Fire</td>
      
    </tr>
     <tr>
      <td>The Sliding Mr. Bones (Next Stop, Pottersville)</td>
      <td>Malcolm Lockyer</td>
      
    </tr>
    <tr>
      <td>Witchy Woman</td>
      <td>The Eagles</td>
      
    </tr>
    <tr>
      <td>Shining Star</td>
      <td>Earth, Wind, and Fire</td>
      
    </tr>
     <tr>
      <td>The Sliding Mr. Bones (Next Stop, Pottersville)</td>
      <td>Malcolm Lockyer</td>
      
    </tr>
    <tr>
      <td>Witchy Woman</td>
      <td>The Eagles</td>
      
    </tr>
    <tr>
      <td>Shining Star</td>
      <td>Earth, Wind, and Fire</td>
      
    </tr>
     <tr>
      <td>The Sliding Mr. Bones (Next Stop, Pottersville)</td>
      <td>Malcolm Lockyer</td>
      
    </tr>
    <tr>
      <td>Witchy Woman</td>
      <td>The Eagles</td>
      
    </tr>
    <tr>
      <td>Shining Star</td>
      <td>Earth, Wind, and Fire</td>
      
    </tr>
  </tbody>
</table>

      </div>
    
    </div>
    <Footer />
</>
  );
};

export default CarDetails;




