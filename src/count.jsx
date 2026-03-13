import { useState } from "react"

export default function Counter() {
    const [count, setCount] = useState(0)
    const handleClick = ()=>{
        const newCount = count + 1;
        setCount(newCount);
    }

    const counterStyle = { border: '2px solid green', maxWidth: '700px', margin: '20px auto', width: "100%", padding: '20px' };
    return (
        <div style={counterStyle}>
            <h2>Count: {count}</h2>
            <button onClick={handleClick}>add</button>
        </div>
    )
}