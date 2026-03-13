import { useState } from "react"

export default function Batter() {
    const [runs, setRuns] = useState(0);
    const [sixes, setSixes] = useState(0);

    const handleSingle = () => {
        const updatedRuns = runs + 1;
        setRuns(updatedRuns);
    }
    const handleFour = () => {
        const updatedRuns = runs + 4;
        setRuns(updatedRuns);
    }
    const handleSix = () => {
        const updatedRuns = runs + 6;
        const updatedSixes = sixes + 1;
        setRuns(updatedRuns);
        setSixes(updatedSixes);
    }
    return (
        <div>
            <div style={{marginBottom: '100px'}}>
                
                <h3>Banladesh</h3>
                {
                    runs > 50 && <h5>Your score 50+</h5>
                }
                <p>total sixes: {sixes}</p>
                <h1>Score: {runs}</h1>
            </div>
            <button onClick={handleSingle}>Single</button>
            <button onClick={handleFour}>Four</button>
            <button onClick={handleSix}>Six</button>
        </div>
    )
}