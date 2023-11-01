
// import faker from 'faker';
import PermIdentityIcon from '@mui/icons-material/PermIdentity';
import RssFeedIcon from '@mui/icons-material/RssFeed';
import PetsIcon from '@mui/icons-material/Pets';
import React from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Pie } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

export const data = {
  labels: ['Human', 'Pets','Users'],
  datasets: [
    {
      label: 'Life Stones',
      data: [12, 19, 3],
      backgroundColor: [
        'rgba(255, 99, 132, 0.2)',
        'rgba(54, 162, 235, 0.2)',
        'rgba(255, 206, 86, 0.2)',
        // 'rgba(75, 192, 192, 0.2)',
        // 'rgba(153, 102, 255, 0.2)',
        // 'rgba(255, 159, 64, 0.2)',
      ],
      borderColor: [
        'rgba(255, 99, 132, 1)',
        'rgba(54, 162, 235, 1)',
        'rgba(255, 206, 86, 1)',
        // 'rgba(75, 192, 192, 1)',
        // 'rgba(153, 102, 255, 1)',
        // 'rgba(255, 159, 64, 1)',
      ],
      borderWidth: 1,
    },
  ],
};
function Dashboard() {
  return (
    <div className="bg-white m-5 overflow-hiddne">
      <div className="row g-3 px-5 ">
        <div className='py-2 ' style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-evenly', boxShadow: 'rgba(0, 0, 0, 0.35) 0px 5px 15px', borderRadius: '5px' }}>
          <div className='p-3' style={{ display: 'flex', borderRight: '1px solid #b9b7b7' }}>
            <div>
              <h5>54608</h5>
              <p>Human Life Stone Registered</p>
              <div style={{ display: 'flex', gap: '10px' }}>
                <span style={{ color: '#5cb491', fontWeight: 'bold' }}>+2.05%</span>
                <span>This week</span>
              </div>
            </div>
            <div>
              <PermIdentityIcon style={{ color: '#5bb4d6' }} />
            </div>
          </div>
          <div className='p-3' style={{ display: 'flex', borderRight: '1px solid #b9b7b7' }}>
            <div>
              <h5>65489</h5>
              <p>Pets Life Stones Registered</p>
              <div style={{ display: 'flex', gap: '10px' }}>
                <span style={{ color: '#5cb491', fontWeight: 'bold' }}>+4.89%</span>
                <span>This week</span>
              </div>
            </div>
            <div>
              <PetsIcon style={{ color: '#5bb4d6' }} />
            </div>
          </div>
          <div style={{ display: 'flex' }}>
            <div>
              <h5>9635</h5>
              <p>Total Feeds</p>
              <div style={{ display: 'flex', gap: '10px' }}>
                <span style={{ color: '#5cb491', fontWeight: 'bold' }}>+3.65%</span>
                <span>This week</span>
              </div>
            </div>
            <div>
              <RssFeedIcon style={{ color: '#5bb4d6' }} />
            </div>
          </div>
        </div>
        <div className='my-4' style={{ display: 'flex', justifyContent: 'center', height: '500px', boxShadow: 'rgba(0, 0, 0, 0.35) 0px 5px 15px', borderRadius: '5px' }}>
          {/* <Line options={options} data={data} /> */}
          <Pie data={data} />;
        </div>
      </div>
    </div>
  )
}

export default Dashboard