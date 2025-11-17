
import React, { useMemo } from 'react';
import { Reorder } from 'framer-motion';
import CenterLeftTable from './CenterLeftTable';
import CenterRightTable from './CenterRightTable';
import BottomTable from './BottomTable';

// Mock data generator
const generateMainData = () => {
  const data = [];
  for (let i = 0; i < 4; i++) {
    const strike = 47500 + i * 50;
    const row = { strike };
    for (let j = 1; j <= 7; j++) {
      row[`c${j}`] = parseFloat((Math.random() * 9999 - 3785).toFixed(2));
      row[`p${j}`] = parseFloat((Math.random() * 9999 - 5885).toFixed(2));
    }
    data.push(row);
  }
  return data;
};

// Cell background color
const getCellBgColor = (value) => {
  if (value > 0) return 'bg-green-200';
  if (value < 0) return 'bg-red-200';
  return 'bg-gray-100 text-gray-700';
};

// Main Option Chain Table (Full Width)
const MainTable = ({ headings, data, callKeys, putKeys, totals }) => (
  <div className="overflow-x-auto border border-gray-400  shadow-md bg-white">
    <table className="min-w-full text-[8px] text-center table-auto border-collapse">
      <thead className="sticky top-0 bg-gray-200 text-black z-20">
        <tr>
          {headings.map((h, i) => (
            <th key={i} className="p-1 border border-black font-extrabold text-[10px] min-w-[50px]">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row, i) => (
          <tr key={i} className="border border-black">
            {callKeys.map(j => (
              <td key={`c${j}`} className={`p-1 border border-black font-bold ${getCellBgColor(row[`c${j}`])}`}>
                {row[`c${j}`].toFixed(2)}
              </td>
            ))}
            <td className="p-1 border border-black font-extrabold bg-white text-black">
              {row.strike}
            </td>
            {putKeys.map(j => (
              <td key={`p${j}`} className={`p-1 border border-black font-bold ${getCellBgColor(row[`p${j}`])}`}>
                {row[`p${j}`].toFixed(2)}
              </td>
            ))}
          </tr>
        ))}
        {/* TOTAL ROW - */}
        <tr className="bg-blue-100 font-extrabold">
          {callKeys.map(j => (
            <td key={`t-c${j}`} className={`py-2 border border-black text-[11px] ${getCellBgColor(totals[`c${j}`])}`}>
              {totals[`c${j}`].toFixed(2)}
            </td>
          ))}
          <td className="p-1 border border-black bg-white text-[11px]">Total</td>
          {putKeys.map(j => (
            <td key={`t-p${j}`} className={`p-1 border border-black text-[11px] ${getCellBgColor(totals[`p${j}`])}`}>
              {totals[`p${j}`].toFixed(2)}
            </td>
          ))}
        </tr>
      </tbody>
    </table>
  </div>
);

function MainDataTable() {
  const headings = [
    'Days', '30 MIN', '15 MIN', '12 MIN', '9 MIN', '6 MIN', '3 MIN',
    'Strike',
    '3 MIN', '6 MIN', '9 MIN', '12 MIN', '15 MIN', '30 MIN', 'Day'
  ];

  const data = useMemo(() => generateMainData(), []);
  const callKeys = [1, 2, 3, 4, 5, 6, 7];
  const putKeys = [1, 2, 3, 4, 5, 6, 7];

  const totals = useMemo(() => {
    const t = {};
    callKeys.forEach(j => t[`c${j}`] = data.reduce((s, r) => s + r[`c${j}`], 0));
    putKeys.forEach(j => t[`p${j}`] = data.reduce((s, r) => s + r[`p${j}`], 0));
    return t;
  }, [data]);

  // Reorderable blocks - grouped correctly for perfect alignment
  const [blocks, setBlocks] = React.useState([
    {
      id: 'main',
      type: 'full',
      content: <MainTable headings={headings} data={data} callKeys={callKeys} putKeys={putKeys} totals={totals} />
    },
    {
      id: 'center-row',
      type: 'row',
      left: <CenterLeftTable />,
      right: <CenterRightTable />
    },
    {
      id: 'bottom-row',
      type: 'full',
      content: <div className="overflow-x-auto border border-gray-400 shadow-md bg-white"><BottomTable /></div>
    }
  ]);

  return (
    <div className=" w-full bg-gray-100  px-2">

        <Reorder.Group axis="y" values={blocks} onReorder={setBlocks}>
          {blocks.map((block) => (
            <Reorder.Item
              key={block.id}
              value={block}
              className="mb-2 cursor-grab active:cursor-grabbing"
              whileDrag={{
                scale: 1.02,
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.35)",
                zIndex: 999
              }}
              transition={{ duration: 0.2 }}
            >
              {/* Full Width Block */}
              {block.type === 'full' && block.content}

              {/* Two-Column Row */}
              {block.type === 'row' && (
                <div className="flex flex-col lg:flex-row gap-2">
                  {/* Left Column - Fixed width */}
                  <div className="w-full lg:w-[300px] xl:w-[320px] flex-shrink-0">
                    {block.left ? (
                      <div className="">
                        {block.left}
                      </div>
                    ) : (
                      <div className="" /> 
                    )}
                  </div>

                  {/* Right Column - Remaining space */}
                  <div className="flex-1 min-w-0">
                    <div className="">
                      {block.right}
                    </div>
                  </div>
                </div>
              )}
            </Reorder.Item>
          ))}
        </Reorder.Group>

      </div>
  );
}

export default MainDataTable;














// // MainDataTable.jsx - ULTIMATE VERSION (Drag & Drop + Save Layout + Dark Mode)
// import React, { useMemo, useState, useEffect } from 'react';
// import { Reorder, motion } from 'framer-motion';
// import CenterLeftTable from './CenterLeftTable';
// import CenterRightTable from './CenterRightTable';
// import BottomTable from './BottomTable';

// // Mock data
// const generateMainData = () => {
//   const data = [];
//   for (let i = 0; i < 5; i++) {
//     const strike = 47500 + i * 50;
//     const row = { strike };
//     for (let j = 1; j <= 7; j++) {
//       row[`c${j}`] = parseFloat((Math.random() * 9999 - 3785).toFixed(2));
//       row[`p${j}`] = parseFloat((Math.random() * 9999 - 5885).toFixed(2));
//     }
//     data.push(row);
//   }
//   return data;
// };

// const getCellBgColor = (value) => {
//   if (value > 0) return 'bg-green-200 dark:bg-green-900';
//   if (value < 0) return 'bg-red-200 dark:bg-red-900';
//   return 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300';
// };

// const MainTable = ({ headings, data, callKeys, putKeys, totals }) => (
//   <div className="overflow-x-auto border border-gray-400 dark:border-gray-600 rounded-lg shadow-md bg-white dark:bg-gray-800 mb-6">
//     <table className="min-w-full text-[8px] text-center table-auto border-collapse">
//       <thead className="sticky top-0 bg-gray-200 dark:bg-gray-900 text-black dark:text-white z-20">
//         <tr>
//           {headings.map((h, i) => (
//             <th key={i} className="p-1 border border-black dark:border-gray-600 font-extrabold text-[10px] min-w-[50px]">
//               {h}
//             </th>
//           ))}
//         </tr>
//       </thead>
//       <tbody>
//         {data.map((row, i) => (
//           <tr key={i} className="border border-black dark:border-gray-600">
//             {callKeys.map(j => (
//               <td key={`c${j}`} className={`p-1 border border-black dark:border-gray-600 font-bold ${getCellBgColor(row[`c${j}`])}`}>
//                 {row[`c${j}`].toFixed(2)}
//               </td>
//             ))}
//             <td className="p-1 border border-black dark:border-gray-600 font-extrabold bg-white dark:bg-gray-800 text-black dark:text-white">
//               {row.strike}
//             </td>
//             {putKeys.map(j => (
//               <td key={`p${j}`} className={`p-1 border border-black dark:border-gray-600 font-bold ${getCellBgColor(row[`p${j}`])}`}>
//                 {row[`p${j}`].toFixed(2)}
//               </td>
//             ))}
//           </tr>
//         ))}
//         <tr className="bg-blue-100 dark:bg-blue-900 font-extrabold">
//           {callKeys.map(j => (
//             <td key={`t-c${j}`} className={`py-2 border border-black dark:border-gray-600 text-[11px] ${getCellBgColor(totals[`c${j}`])}`}>
//               {totals[`c${j}`].toFixed(2)}
//             </td>
//           ))}
//           <td className="p-1 border border-black dark:border-gray-600 bg-white dark:bg-gray-800 text-[11px]">Total</td>
//           {putKeys.map(j => (
//             <td key={`t-p${j}`} className={`p-1 border border-black dark:border-gray-600 text-[11px] ${getCellBgColor(totals[`p${j}`])}`}>
//               {totals[`p${j}`].toFixed(2)}
//             </td>
//           ))}
//         </tr>
//       </tbody>
//     </table>
//   </div>
// );

// const DEFAULT_LAYOUT = [
//   { id: 'main',   type: 'main',   content: null },
//   { id: 'left',   type: 'left',   content: null },
//   { id: 'right',  type: 'right',  content: null },
//   { id: 'bottom', type: 'bottom', content: null },
// ];

// function MainDataTable() {
//   const headings = ['Days', '30 MIN', '15 MIN', '12 MIN', '9 MIN', '6 MIN', '3 MIN', 'Strike', '3 MIN', '6 MIN', '9 MIN', '12 MIN', '15 MIN', '30 MIN', 'Day'];
//   const data = useMemo(() => generateMainData(), []);
//   const callKeys = [1,2,3,4,5,6,7];
//   const putKeys = [1,2,3,4,5,6,7];
//   const totals = useMemo(() => {
//     const t = {};
//     callKeys.forEach(j => t[`c${j}`] = data.reduce((s,r) => s + r[`c${j}`], 0));
//     putKeys.forEach(j => t[`p${j}`] = data.reduce((s,r) => s + r[`p${j}`], 0));
//     return t;
//   }, [data]);

//   const [darkMode, setDarkMode] = useState(false);
//   const [items, setItems] = useState(() => {
//     const saved = localStorage.getItem('trading-dashboard-layout');
//     return saved ? JSON.parse(saved) : DEFAULT_LAYOUT;
//   });

//   useEffect(() => {
//     localStorage.setItem('trading-dashboard-layout', JSON.stringify(items));
//   }, [items]);

//   useEffect(() => {
//     if (darkMode) document.documentElement.classList.add('dark');
//     else document.documentElement.classList.remove('dark');
//   }, [darkMode]);

//   const resetLayout = () => setItems(DEFAULT_LAYOUT);

//   const renderItem = (item, index) => {
//     const prev = items[index - 1];
//     const next = items[index + 1];

//     const isLeftRightAdjacent = (item.type === 'left' && next?.type === 'right') || (item.type === 'right' && prev?.type === 'left');
//     const isRightBottomAdjacent = (item.type === 'right' && next?.type === 'bottom') || (item.type === 'bottom' && prev?.type === 'right');

//     if (isLeftRightAdjacent) {
//       const leftItem = item.type === 'left' ? item : prev;
//       const rightItem = item.type === 'right' ? item : next;

//       return (
//         <div className="flex flex-col lg:flex-row gap-6 mb-6">
//           <div className="w-full lg:w-[300px] xl:w-[320px] flex-shrink-0">
//             <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-300 dark:border-gray-700 p-4 min-h-96">
//               <CenterLeftTable />
//             </div>
//           </div>
//           <div className="flex-1 min-w-0">
//             <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-300 dark:border-gray-700 p-4">
//               <CenterRightTable />
//             </div>
//             {isRightBottomAdjacent && (
//               <div className="mt-6 bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-300 dark:border-gray-700 p-4">
//                 <BottomTable />
//               </div>
//             )}
//           </div>
//         </div>
//       );
//     }

//     if (item.type === 'main') return <MainTable headings={headings} data={data} callKeys={callKeys} putKeys={putKeys} totals={totals} />;
//     if (item.type === 'left') return <div className="mb-6"><div className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-300 dark:border-gray-700 p-4 min-h-96"><CenterLeftTable /></div></div>;
//     if (item.type === 'right') return <div className="mb-6"><div className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-300 dark:border-gray-700 p-4"><CenterRightTable /></div></div>;
//     if (item.type === 'bottom') return <div className="mb-6"><div className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-300 dark:border-gray-700 p-4"><BottomTable /></div></div>;

//     return null;
//   };

//   return (
//     <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-gray-900' : 'bg-gray-100'} p-4`}>
//       {/* Header Controls */}
//       <div className="max-w-screen-2xl mx-auto mb-4 flex justify-between items-center">
//         <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Option Chain Dashboard</h1>
//         <div className="flex gap-3">
//           <button onClick={() => setDarkMode(!darkMode)} className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded hover:bg-gray-300 dark:hover:bg-gray-600 transition">
//             {darkMode ? 'Light' : 'Dark'} Mode
//           </button>
//           <button onClick={resetLayout} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
//             Reset Layout
//           </button>
//         </div>
//       </div>

//       <div className="max-w-screen-2xl mx-auto">
//         <Reorder.Group axis="y" values={items} onReorder={setItems}>
//           {items.map((item, i) => (
//             <Reorder.Item key={item.id} value={item} className="cursor-grab active:cursor-grabbing">
//               <motion.div whileDrag={{ scale: 1.02, boxShadow: "0 25px 50px -12px rgba(0,0,0,0.35)", zIndex: 999 }}>
//                 {renderItem(item, i)}
//               </motion.div>
//             </Reorder.Item>
//           ))}
//         </Reorder.Group>
//       </div>
//     </div>
//   );
// }

// export default MainDataTable;
