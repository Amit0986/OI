import React from 'react'

function CenterLeftTable() {
  // Sample data for the table
  const data = [
    { timeFrame: '3 Min', oiChange: '+5456', spotChange: '7856' },
    { timeFrame: '6 Min', oiChange: '-2235', spotChange: '-986' },
    { timeFrame: '9 Min', oiChange: '+1023', spotChange: '+1065' },
    { timeFrame: '12 Min', oiChange: '+1023', spotChange: '+1065' },
    { timeFrame: '15 Min', oiChange: '+103', spotChange: '-1065' },
    { timeFrame: '18 Min', oiChange: '+1828', spotChange: '-1065' },
    { timeFrame: '21 Min', oiChange: '+162', spotChange: '+1065' },
    { timeFrame: '24 Min', oiChange: '-1623', spotChange: '+1065' },
    { timeFrame: '27 Min', oiChange: '-1828', spotChange: '+8085' },
    { timeFrame: '30 Min', oiChange: '-123', spotChange: '+8085' },
    { timeFrame: '45 Min', oiChange: '+1023', spotChange: '+1065' },
    { timeFrame: '1 Hour', oiChange: '-1023', spotChange: '-1065' },
    { timeFrame: '2 Hour', oiChange: '+103', spotChange: '-1065' },
    { timeFrame: '3 Hour', oiChange: '-823', spotChange: '-8085' },
    { timeFrame: '4 Hour', oiChange: '+1023', spotChange: '+1065' },
    { timeFrame: '5 Hour', oiChange: '-1023', spotChange: '+1065' },
  ];

  return (
    <div className="center-table-container">
      <table className="center-table">
        <thead className="center-table-sticky-header">
          <tr>
            <th className="center-table-header-cell">Time Frame</th>
            <th className="center-table-header-cell">OI Change</th>
            <th className="center-table-header-cell">Spot Change</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => (
            <tr key={index} className="border border-black">
              <td className="p-1 border border-black font-bold whitespace-nowrap bg-gray-100">{row.timeFrame}</td>
              <td className={`p-1 border border-black font-bold whitespace-nowrap ${row.oiChange.startsWith('+') ? 'bg-green-200' : 'bg-red-200'}`}>{row.oiChange}</td>
              <td className={`p-1 border border-black font-bold whitespace-nowrap ${row.spotChange.startsWith('+') ? 'bg-green-200' : 'bg-red-200'}`}>{row.spotChange}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default CenterLeftTable
