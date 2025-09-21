import React from "react"
import { useState } from "react";

const semaforo =(props)=>{

    const colorInicial = props.colorInicial;

    const [ligth, setlight] = useState(colorInicial)

    const changeColor = (color)=>{

        setlight(color);


    }

    return (
         <div>

            <div className= "boxlight">
            <div 
                className= {`red ${ligth == "red" ? "light-on" : ""}`}
                
            
            ></div>
            <div 
                className= {`yellow ${ligth == "yellow" ? "light-on" : ""}`}
                
            ></div>

            <div 
                className= {`green ${ligth == "green" ? "light-on" : ""}`}
                
            ></div>
         </div>

            <div className="button">

                <button onClick={()=>changeColor("red") }  >Red</button>
                <button onClick={()=>changeColor("yellow")}>Yellow</button>
                <button onClick={()=>changeColor("green")}>Green</button>

            </div>
         

    
    



         </div>

)





   
}

export default semaforo;

