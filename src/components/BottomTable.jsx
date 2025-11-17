import React, { useMemo } from 'react';

function BottomTable() {
  const headings = [
    'Delta', 'LTP', 'VWAP', 'DAY 01', 'CE', 'SMA', 'Strike', 'SMA', 'PE',
    'PCR', 'DAY 01', 'VWAP', 'LTP', 'DELTA', 'VSTR', 'STR'
  ];

  // Columns with + / - color logic (background + text)
  const specialColumns = ['DAY 01', 'CE', 'PCR', 'PE'];

  // Columns that MUST be non-negative (≥ 0)
  const nonNegativeColumns = ['Delta', 'DELTA', 'VWAP', 'SMA', 'STR', 'VSTR','Strike'];

  // -----------------------------------------------------------------
  // 1. Generate data with non-negative restriction
  // -----------------------------------------------------------------
  const generateData = () => {
    const data = [];
    for (let i = 0; i < 4; i++) {
      const strike = 47500 + i * 50;
      const row = { strike };

      headings.forEach((heading) => {
        if (heading === 'STRIKE') return;

        let value;

        if (nonNegativeColumns.includes(heading)) {
          // Non-negative only (0 to 10000)
          value = parseFloat((Math.random() * 10000).toFixed(2));
        } else {
          // Can be positive or negative (-5000 to 5000)
          value = parseFloat((Math.random() * 10000 - 5000).toFixed(2));
        }

        row[heading] = value;
      });

      data.push(row);
    }
    return data;
  };

  const data = useMemo(() => generateData(), []);

  // -----------------------------------------------------------------
  // 2. Background & Text Color Logic
  // -----------------------------------------------------------------
  const getCellStyle = (value, isStrike, isSpecial, isLTP) => {
    if (isStrike) {
      return { bg: 'bg-white', text: 'text-black font-extrabold' };
    }

    if (isLTP) {
      if (value > 0) {
        return {  text: 'text-green-700 font-bold' };
      }
      if (value < 0) {
        return {  text: 'text-red-700 font-bold' };
      }
      return {  text: 'text-black font-bold' };
    }

    if (isSpecial) {
      if (value > 0) {
        return { bg: 'bg-green-200', text: ' font-bold' };
      }
      if (value < 0) {
        return { bg: 'bg-red-200', text: ' font-bold' };
      }
      return { bg: 'bg-gray-100', text: 'text-black font-bold' };
    }

    return { bg: 'bg-gray-100', text: 'text-black font-bold' };
  };

  // -----------------------------------------------------------------
  // 3. Render
  // -----------------------------------------------------------------
  return (
    <table className="min-w-full text-xs md:text-[8px] text-center table-auto border-collapse border border-black">
        {/* Header */}
        <thead className="text-[11px] text-black">
          <tr>
            <th colSpan={6} className="p-1 text-left bg-gray-100 font-bold">
              CS DELTA: 109,207,623.75
            </th>
            <th colSpan={5} className="p-1 text-left bg-gray-100 font-bold">
              PE DELTA: 99,796,012.15
            </th>
            <th colSpan={5} className="p-1 text-left bg-gray-100 font-bold">
              DELTA RATIO: 0.91
            </th>
          </tr>
          <tr>
            {headings.map((heading, index) => (
              <th
                key={index}
                className="p-1 border border-black font-extrabold "
              >
                {heading}
              </th>
            ))}
          </tr>
        </thead>

        {/* Body */}
        <tbody>
          {data.map((row, rowIndex) => (
            <tr key={rowIndex} className="border border-black">
              {headings.map((heading, colIndex) => {
                const isStrike = heading === 'STRIKE';
                const isLTP = heading === 'LTP';
                const isSpecial = specialColumns.includes(heading);
                const value = isStrike ? row.strike : row[heading];

                const style = getCellStyle(value, isStrike, isSpecial, isLTP);

                return (
                  <td
                    key={colIndex}
                    className={`
                      p-1 border border-black whitespace-nowrap
                      ${style.bg} ${style.text}
                    `}
                  >
                    {isStrike ? value : value.toFixed(2)}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
  );
}

export default BottomTable;









// import React, { useMemo } from 'react';

// function BottomTable() {
//   const headings = [
//     'Delta', 'LTP', 'VWAP', 'DAY 01', 'CE', 'SMA', 'STRIKE', 'SMA', 'PE',
//     'PCR', 'DAY 01', 'VWAP', 'LTP', 'DELTA', 'VSTR', 'STR'
//   ];

//   // Columns with + / - color logic (background + text)
//   const specialColumns = ['DAY 01', 'CE', 'PCR', 'PE'];

//   // -----------------------------------------------------------------
//   // 1. Generate FULLY UNIQUE data for LTP, VWAP, DAY 01
//   // -----------------------------------------------------------------
//   const generateData = () => {
//     const data = [];
//     for (let i = 0; i < 15; i++) {
//       const strike = 47500 + i * 50;
//       const row = { strike };

//       headings.forEach((heading) => {
//         if (heading === 'STRIKE') return;

//         // Generate UNIQUE random value for EVERY cell
//         const randomValue = parseFloat((Math.random() * 10000 - 5000).toFixed(2));

//         row[heading] = randomValue;
//       });

//       data.push(row);
//     }
//     return data;
//   };

//   const data = useMemo(() => generateData(), []);

//   // -----------------------------------------------------------------
//   // 2. Background & Text Color Logic
//   // -----------------------------------------------------------------
//   const getCellStyle = (value, isStrike, isSpecial, isLTP) => {
//     if (isStrike) {
//       return { bg: 'bg-white', text: 'text-black font-extrabold' };
//     }

//     if (isLTP) {
//       return { bg: 'bg-gray-100', text: 'text-gray-700' };
//     }

//     if (isSpecial) {
//       if (value > 0) {
//         return { bg: 'bg-green-200', text: 'text-green-700 font-bold' };
//       }
//       if (value < 0) {
//         return { bg: 'bg-red-200', text: 'text-red-700 font-bold' };
//       }
//       return { bg: 'bg-gray-100', text: 'text-gray-700' };
//     }

//     return { bg: 'bg-gray-100', text: 'text-gray-700' };
//   };

//   // -----------------------------------------------------------------
//   // 3. Render
//   // -----------------------------------------------------------------
//   return (
//     <div className="overflow-x-auto">
//       <table className="min-w-full text-xs md:text-[8px] text-center table-auto border-collapse border border-black">
//         {/* Header */}
//         <thead className="text-xs text-black">
//           <tr>
//             <th colSpan={6} className="p-1 text-left bg-gray-100 font-bold">
//               CS DELTA: 109,207,623.75
//             </th>
//             <th colSpan={5} className="p-1 text-left bg-gray-100 font-bold">
//               PE DELTA: 99,796,012.15
//             </th>
//             <th colSpan={5} className="p-1 text-left bg-gray-100 font-bold">
//               DELTA RATIO: 0.91
//             </th>
//           </tr>
//           <tr>
//             {headings.map((heading, index) => (
//               <th
//                 key={index}
//                 className="p-1 text-[10px] border border-black font-extrabold uppercase min-w-[50px]"
//               >
//                 {heading}
//               </th>
//             ))}
//           </tr>
//         </thead>

//         {/* Body */}
//         <tbody>
//           {data.map((row, rowIndex) => (
//             <tr key={rowIndex} className="border border-black">
//               {headings.map((heading, colIndex) => {
//                 const isStrike = heading === 'STRIKE';
//                 const isLTP = heading === 'LTP';
//                 const isSpecial = specialColumns.includes(heading);
//                 const value = isStrike ? row.strike : row[heading];

//                 const style = getCellStyle(value, isStrike, isSpecial, isLTP);

//                 return (
//                   <td
//                     key={colIndex}
//                     className={`
//                       p-1 border border-black whitespace-nowrap
//                       ${style.bg} ${style.text}
//                     `}
//                   >
//                     {isStrike ? value : value.toFixed(2)}
//                   </td>
//                 );
//               })}
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }

// export default BottomTable;







