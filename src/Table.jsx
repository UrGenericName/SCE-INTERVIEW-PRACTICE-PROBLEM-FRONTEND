function Table( {rows} ) {

    const tableStyle = { width: '100%', borderCollapse: 'separate', borderSpacing: '0 5px'};
    const rowStyle = { padding: '10px', textAlign: 'left' };

    return(
        <table style={tableStyle}> 
            <thead>
                <tr>
                <th style={rowStyle}>Open Price</th>
                <th style={rowStyle}>High Price</th>
                <th style={rowStyle}>Low Price</th>
                <th style={rowStyle}>Current Price</th>
                <th style={rowStyle}>Previous Close Price</th>
                <th style={rowStyle}>Time</th>
                </tr>
            </thead>

            <tbody>
                {rows.map((row, index) => ( // Iterates through rows, where row is the value of the current array[index]

                    <tr>
                        <td style={rowStyle}>{row.open}</td>
                        <td style={rowStyle}>{row.high}</td>
                        <td style={rowStyle}>{row.low}</td>
                        <td style={rowStyle}>{row.current}</td>
                        <td style={rowStyle}>{row.prevClose}</td>
                        <td style={rowStyle}>{row.time}</td>
                    </tr>

                ))}
            </tbody>

        </table>
    )
}

export default Table