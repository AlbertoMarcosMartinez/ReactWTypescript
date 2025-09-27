import { useState } from "react";
import './ItemCounter.css'

interface Props{
    name: string;
    quantity? : number;
}

const ItemCounter = ({name, quantity = 0}: Props) => {
    const [count, setCount] = useState(quantity);    

    const HandleAdd = () => { 
        setCount(count + 1);
    }

    const HandleRemove = () => {
        if(count===1) return;
        setCount(count - 1);
    }

    return (
    <div>
        <section>
            <span 
                className="item-name"
                style={{color: count > 1 ? 'black' : 'red'}}>{name}
            </span>            
            <button
            onMouseOver={() => {console.log(`Mouse over ${name}`)}}
            onClick={HandleAdd}
            >+1</button>
            <span className="item-name">{count}</span>
            <button
            onClick={HandleRemove}
            >-1</button>
        </section>
    </div>
  )
}

export default ItemCounter