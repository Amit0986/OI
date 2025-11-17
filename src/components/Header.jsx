
import { useEffect, useState } from 'react';
import { Download, Clock } from "lucide-react";

function Header() {
  const [time, setTime] = useState(new Date());

  // Hook to update the clock time every second
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // generate table data as an Excel file
  const handleExcelDownload = () => {
    
    import('xlsx').then(XLSX => {
      // Get data from the tables

      const mainTableData = generateMainTableData();
      const centerLeftData = generateCenterLeftData();
      const centerRightData = generateCenterRightData();
      const bottomData = generateBottomData();

      // Create workbook
      const wb = XLSX.utils.book_new();

      // Add sheets
      XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(mainTableData), 'Main Table');
      XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(centerLeftData), 'Center Left Table');
      XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(centerRightData), 'Center Right Table');
      XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(bottomData), 'Bottom Table');

      // Generate and download file
      XLSX.writeFile(wb, 'table_data.xlsx');
    });
  };

  // Data generators for each table
  const generateMainTableData = () => {
    const data = [];
    for (let i = 0; i < 5; i++) {
      const strike = 47500 + i * 50;
      const row = { Strike: strike };
      for (let j = 1; j <= 7; j++) {
        row[`Call_${j}`] = parseFloat((Math.random() * 9999 - 3785).toFixed(2));
        row[`Put_${j}`] = parseFloat((Math.random() * 9999 - 5885).toFixed(2));
      }
      data.push(row);
    }
    return data;
  };

  const generateCenterLeftData = () => {
    return [
      { TimeFrame: '3 Min', OI_Change: '+5456', Spot_Change: '7856' },
      { TimeFrame: '6 Min', OI_Change: '-2235', Spot_Change: '-986' },
      { TimeFrame: '9 Min', OI_Change: '+1023', Spot_Change: '+1065' },
      { TimeFrame: '12 Min', OI_Change: '+1023', Spot_Change: '+1065' },
      { TimeFrame: '15 Min', OI_Change: '+1023', Spot_Change: '-1065' },
      { TimeFrame: '18 Min', OI_Change: '+1828', Spot_Change: '-1065' },
      { TimeFrame: '21 Min', OI_Change: '+1623', Spot_Change: '+1065' },
      { TimeFrame: '24 Min', OI_Change: '-1623', Spot_Change: '+1065' },
      { TimeFrame: '27 Min', OI_Change: '-1828', Spot_Change: '+8085' },
      { TimeFrame: '30 Min', OI_Change: '-1023', Spot_Change: '+8085' },
      { TimeFrame: '45 Min', OI_Change: '+1023', Spot_Change: '+1065' },
      { TimeFrame: '1 Hour', OI_Change: '+1023', Spot_Change: '-1065' },
      { TimeFrame: '2 Hour', OI_Change: '+1023', Spot_Change: '-1065' },
      { TimeFrame: '3 Hour', OI_Change: '+-1023', Spot_Change: '-8085' },
      { TimeFrame: '4 Hour', OI_Change: '+-1023', Spot_Change: '+1065' },
      { TimeFrame: '5 Hour', OI_Change: '+-1023', Spot_Change: '+1065' },
    ];
  };

  const generateCenterRightData = () => {
    const data = [];
    for (let i = 0; i < 12; i++) {
      const strike = 47500 + i * 50;
      const row = { Strike: strike };
      for (let j = 1; j <= 6; j++) {
        row[`Call_${j}`] = parseFloat((Math.random() * 699 - 385).toFixed(2));
        row[`Put_${j}`] = parseFloat((Math.random() * 969 - 588).toFixed(2));
      }
      data.push(row);
    }
    return data;
  };

  const generateBottomData = () => {
    const data = [];
    for (let i = 0; i < 5; i++) {
      const strike = 47500 + i * 50;
      const row = { Strike: strike };
      const headings = ['Delta', 'LTP', 'VWAP', 'DAY 01', 'CE', 'SMA', 'PE', 'PCR', 'DAY 01', 'VWAP', 'LTP', 'DELTA', 'VSTR', 'STR NAD'];
      headings.forEach(heading => {
        if (heading !== 'Strike') {
          row[heading] = parseFloat((Math.random() * 10000 - 5000).toFixed(2));
        }
      });
      data.push(row);
    }
    return data;
  };

  return (
    <>
      <header style={{backgroundColor:'#8EC5FD'}} className=" text-white shadow-md w-full overflow-x-auto">
        <div className="flex flex-col md:flex-row justify-start items-center px-1 py-1 md:px-1 md:py-1 min-w-max md:min-w-0">

          {/* 1. LEFT SECTION (15%) */}
          <div className="flex gap-1 md:gap-2 flex-wrap justify-center md:justify-start order-2 md:order-1 mb-2 md:mb-0 w-full md:w-3/20 pr-2">
            <button className="cursor-pointer bg-blue-700 hover:bg-blue-800 px-2 py-1 md:px-2 md:py-2 rounded-md font-semibold shadow text-xs md:text-[8px]" style={{ fontSize: '8px' }}>
              Client Login
            </button>
            <button className="cursor-pointer bg-blue-700 hover:bg-blue-800 px-2 py-1 md:px-2 md:py-2 rounded-md font-semibold shadow text-xs md:text-[8px]" style={{ fontSize: '8px' }}>
              Market Login
            </button>
            <button className="cursor-pointer px-2 py-1 md:px-3 md:py-1 rounded-md text-black font-semibold shadow flex items-center gap-1 text-xs md:text-[8px]" style={{ background: 'rgb(188 228 237 / 88%)', border: '1px solid', fontSize: '8px' }}>
              VRSVIPS
            </button>
          </div>

          {/* 2. CENTER SECTION (70%) */}
          <div className="overflow-x-auto text-center border-2 border-black  p-[5px] order-1 md:order-2 w-full md:w-7/10">
            <table className="w-full text-xs md:text-[10px]  text-black border-collapse" style={{ fontSize: '10px' }}>
              <thead>
                <tr>
                  <th className="font-bold p text-left whitespace-nowrap"></th>
                  <th className="font-bold p whitespace-nowrap">B Spot</th>
                  <th className="font-bold p whitespace-nowrap">B Future</th>
                  <th className="font-bold p whitespace-nowrap">N Spot</th>
                  <th className="font-bold p whitespace-nowrap">N Future</th>
                </tr>
              </thead>
              <tbody className='font-bold' >
                <tr>
                  <td className="font-bold p text-left w-24 whitespace-nowrap">LTP </td>
                  <td className="p whitespace-nowrap">47840.15</td>
                  <td className="p whitespace-nowrap">47840.15</td>
                  <td className="p whitespace-nowrap">47840.15</td>
                  <td className="p whitespace-nowrap">0.00</td>
                </tr>
                <tr>
                  <td className="font-bold p text-left whitespace-nowrap">VWAP</td>
                  <td className="p whitespace-nowrap">48105.10</td>
                  <td className="p whitespace-nowrap">48090.00</td>
                  <td className="p whitespace-nowrap">47850.00</td>
                  <td className="p whitespace-nowrap">+255.10</td>
                </tr>
                <tr>
                  <td className="font-bold p text-left whitespace-nowrap">Pclose </td>
                  <td className="p whitespace-nowrap">21255.20</td>
                  <td className="p whitespace-nowrap">21200.50</td>
                  <td className="p whitespace-nowrap">21190.00</td>
                  <td className="p whitespace-nowrap">+65.20</td>
                </tr>
                <tr>
                  <td className="font-bold p text-left whitespace-nowrap">Net CHG</td>
                  <td className="p whitespace-nowrap">21350.00</td>
                  <td className="p whitespace-nowrap">21310.00</td>
                  <td className="p whitespace-nowrap">21270.00</td>
                  <td className="p whitespace-nowrap">+80.00</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* 3. RIGHT SECTION (15%) */}
          <div className="flex flex-col gap-4 md:flex-row justify-center md:justify-center items-center order-3 w-full md:w-3/20 mt-2 md:mt-0 pl-2">

            {/* Export Button */}
            <button
              // onClick={handleExcelDownload}pm start
              className="bg-black hover:bg-black px-2 py-1 flex items-center gap-1 text-xs border-2 border-white text-white whitespace-nowrap cursor-pointer"
              style={{ fontSize: '8px', fontWeight:'700' }}
            >
              <Download size={12} /> Export to Excel
            </button>

            {/* Clock Display */}
            <div className="text-xs text-white flex flex-col items-center md:items-start whitespace-nowrap">
              <div className="flex items-center">
                <Clock style={{ marginRight: '4px', color: 'white' }} size={14} />
                <p className="text-sm flex items-baseline">
                  {time.toLocaleTimeString()}
                </p>
              </div>
              <p className="text-sm flex items-baseline">
                <sup style={{ fontSize: '8px', fontWeight: 'bold', marginRight: '2px', lineHeight: '1' }}>LUT</sup> {time.toLocaleTimeString()}
              </p>
            </div>
          </div>
        </div>
      </header>


      {/* Secondary data */}
      <div
        className="text-xs text-black bg-white py-2 flex flex-wrap justify-center md:justify-start items-center gap-1 md:gap-2 px-2 md:px-2 shadow-lg border-b border-gray-300 overflow-x-auto"
        style={{
          fontSize:'9px',
          fontWeight: '700',
        }}
      >
        {/* Static market details */}
        <p className="whitespace-nowrap">Script: BANKNIFTY</p>
        <p className="whitespace-nowrap">Option Expiry: 28-Dec-2023</p>
        <p className="whitespace-nowrap">Future Expiry: 28-Dec-2023</p>
        <p className="whitespace-nowrap">OI Date: 21-Dec-2023</p>

        <div className="flex items-center gap-1 whitespace-nowrap">
          <p>Center :</p>
          <input
            type="text"
            className="w-32 text-center text-black bg-white border border-gray-400  px-1 py-0.5 shadow-inner"
          />
        </div>

        <div
          className="text-black font-semibold  shadow px-2 py-1 w-42 text-center whitespace-nowrap"
          style={{ backgroundColor: '#c7ffc7', border: '1px solid #75c975' }}
        >
          CUMM CE OI: 659823
        </div>

        <div
          className="text-black font-semibold  shadow px-2 py-1 w-42 text-center whitespace-nowrap"
          style={{ backgroundColor: '#ffc7d0', border: '1px solid #c97581' }}
        >
          CUMM PE OI: 785698
        </div>
      </div>
    </>
  );
}

export default Header;
