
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
  <div className="table-overflow">
    <table className="table-main">
      <thead className="table-sticky-header">
        <tr>
          {headings.map((h, i) => (
            <th key={i} className="table-header-cell">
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
        <tr className="table-total-row">
          {callKeys.map(j => (
            <td key={`t-c${j}`} className={`table-total-cell ${getCellBgColor(totals[`c${j}`])}`}>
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
      content: <div className="table-overflow"><BottomTable /></div>
    }
  ]);

  return (
    <div className="main-data-container">

        <Reorder.Group axis="y" values={blocks} onReorder={setBlocks}>
          {blocks.map((block) => (
            <Reorder.Item
              key={block.id}
              value={block}
              className="main-data-reorder-group"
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
                <div className="main-data-row-flex">
                  {/* Left Column - Fixed width */}
                  <div className="main-data-left-column">
                    {block.left ? (
                      <div className="main-data-left-inner">
                        {block.left}
                      </div>
                    ) : (
                      <div className="main-data-left-inner" />
                    )}
                  </div>

                  {/* Right Column - Remaining space */}
                  <div className="main-data-right-column">
                    <div className="main-data-right-inner">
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




