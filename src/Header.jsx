import { useState } from 'react';

function Header( {rowLoop} ) {

  const [min, setMin] = useState("");
  const [sec, setSec] = useState("");
  const [symbol, setSymbol] = useState("");

    return(
        <header>
            <div style={{ display: 'flex', gap: '10px' }}>
                <input type="text" placeholder="MIN" value={min} onChange={(e) => setMin(e.target.value)}></input>
                <input type="text" placeholder="SEC" value={sec} onChange={(e) => setSec(e.target.value)}></input>
                <input type="text" placeholder="SYMBOL" value={symbol} onChange={(e) => setSymbol(e.target.value.toUpperCase())}></input>
                <button type="button" onClick={() => rowLoop(min, sec, symbol)}>Submit</button>
            </div>
        </header>
    )

}

export default Header