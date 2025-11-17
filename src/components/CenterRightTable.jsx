import { useMemo } from 'react';

// Data for the main table 

const generateMainData = () => {
  const data = [];

  // Generate rows of data 

  for (let i = 0; i < 15; i++) {
    const strike = 47500 + i * 50;
    const row = { strike };

    // Generate 7 Call values (c1-c7)

    for (let j = 1; j <= 6; j++) {
      row[`c${j}`] = parseFloat((Math.random() * 699 - 385).toFixed(2));
    }
    // Generate 7 Put values (p1-p7)
    for (let j = 1; j <= 6; j++) {
      row[`p${j}`] = parseFloat((Math.random() * 969 - 588).toFixed(2));
    }
    data.push(row);
  }
  return data;
};

//background coloring logic
const getCellBgColor = (value, isStrike) => {
  if (isStrike) return 'bg-white text-black font-extrabold';
  if (value > 0) return 'bg-green-200 '; // light green
  if (value < 0) return 'bg-red-200';   // light red
  return 'bg-gray-100 text-gray-700';
};

function CenterRightTable() {

  const headings = [
     '5 Hour', '4 Hour', '3 Hour', '2 Hour', '1 Hour', '1/2 Hour', // Call Side (7)
    'Strike',
    '1/2 Hour', '1 Hour', '2 Hour', '3 Hour', '4 Hour', '5 Hour', // Put Side (7)
  ];

  const data = useMemo(() => generateMainData(), []);

  // Data keys : c1 to c7
  const callKeys = [1, 2, 3, 4, 5, 6];

  // Data keys : p1 to p7
  const putKeys = [1, 2, 3, 4, 5, 6];

  // Calculate totals for each column except strike
  const totals = useMemo(() => {
    const totalRow = {};
    callKeys.forEach(j => {
      totalRow[`c${j}`] = data.reduce((sum, row) => sum + row[`c${j}`], 0);
    });
    putKeys.forEach(j => {
      totalRow[`p${j}`] = data.reduce((sum, row) => sum + row[`p${j}`], 0);
    });
    return totalRow;
  }, [data]);


  
  

  return (
    <div className="flex-grow mt-2 bg-gray-100 overflow-x-auto">

     
      <div className="  ">
        <table className="w-full text-xs md:text-[8px] text-center table-auto border-collapse">
          <thead className="sticky top-0 text-xs text-black z-20">
              
              
              {/* STRIKE */}

            <tr>
              {headings.map((h, i) => (
                <th
                  key={i}                
                  className={`p-1 text-[10px] border border-black font-extrabold  sticky top-0 z-10 min-w-[50px] ${i === 6 ? ' text-black' : ' text-black'}`}
                >
                  {h}
                </th>
              ))}
            </tr>

          </thead>


          <tbody>
            {data.map((row, rowIndex) => (
              <tr key={rowIndex} className="border border-black">

                {/* CALL VALUES (7 Columns: c1 to c7) */}

                {callKeys.map((j) => {
                  const value = row[`c${j}`];
                  return (
                    <td
                      key={`c${j}`}
                      className={`p-1 border border-black font-bold whitespace-nowrap ${getCellBgColor(value, false)}`}
                    >
                      {value.toFixed(2)}
                    </td>
                  );
                })}

                {/* STRIKE PRICE (Center Column) */}

                <td
                  key="strike"
                  className={`p-1 border border-black whitespace-nowrap ${getCellBgColor(row.strike, true)}`}
                >
                  {row.strike}
                </td>

                {/* PUT VALUES (7 Columns: p1 to p7) */}

                {putKeys.map((j) => {
                  const value = row[`p${j}`];
                  return (
                    <td
                      key={`p${j}`}
                      className={`p-1 border border-black font-bold whitespace-nowrap ${getCellBgColor(value, false)}`}
                    >
                      {value.toFixed(2)}
                    </td>

                  );
                })}
              </tr>

            ))}

            {/* TOTAL ROW */}
            <tr className="border border-black bg-blue-100 mt-3">
              {callKeys.map((j) => {
                const value = totals[`c${j}`];
                return (
                  <td
                    key={`total-c${j}`}
                    className={`p-1 border border-black font-extrabold text-[11px] whitespace-nowrap ${getCellBgColor(value, false)}`}
                  >
                    {value.toFixed(2)}
                  </td>
                );
              })}
              <td className="p-1 border border-black whitespace-nowrap bg-white font-extrabold text-[11px]">
                Total
              </td>
              {putKeys.map((j) => {
                const value = totals[`p${j}`];
                return (
                  <td
                    key={`total-p${j}`}
                    className={`p-1 border border-black font-extrabold text-[11px] whitespace-nowrap ${getCellBgColor(value, false)}`}
                  >
                    {value.toFixed(2)}
                  </td>
                );
              })}
            </tr>
          </tbody>
        </table>
      </div>

    </div>
  );
}

export default CenterRightTable;
