// // // // src/pages/Home.jsx
// // // import React, { useState } from 'react';
// // // import { useTranslation } from 'react-i18next';

// // // // Import all components
// // // import AreaConverter from '../components/AreaConverter';
// // // import SeedCalculator from '../components/SeedCalculator';
// // // import FertilizerCalculator from '../components/FertilizerCalculator';
// // // import CostCalculator from '../components/CostCalculator';
// // // import CropCalendar from '../components/CropCalendar';
// // // import FertilizerInfo from '../components/FertilizerInfo';

// // // import './Home.css';  // We'll add CSS below
// // // import Footer from '../components/Footer';

// // // const Home = () => {
// // //   const { t } = useTranslation();
// // //   const [activeTab, setActiveTab] = useState('area'); // default tab

// // //   const tabs = [
// // //     { id: 'area', label: t('Land Converter'), component: <AreaConverter /> },
// // //     { id: 'seed', label: t('Seed Calculator'), component: <SeedCalculator /> },
// // //     { id: 'fertilizer', label: t('Fertilizer Calculator'), component: <FertilizerCalculator /> },
// // //     { id: 'cost', label: t('Cost Estimator'), component: <CostCalculator /> },
// // //     { id: 'calendar', label: t('Crop Calendar'), component: <CropCalendar /> },
// // //     { id: 'info', label: t('Fertilizer Info'), component: <FertilizerInfo /> },
// // //   ];

// // //   return (
// // //     <div className="home-page">
// // //       {/* Header */}
// // //       <header className="header">
// // //         <div className="header-content">
// // //           <h1 className="main-title">{t('Smart Kisan Calculator & Planner')}</h1>
// // //           <p className="subtitle">
// // //             {t('बीज, खाद, लागत, कैलेंडर – सब एक जगह')}
// // //           </p>
// // //         </div>
// // //       </header>

// // //       {/* Tabs Navigation */}
// // //       <div className="tabs-container">
// // //         <div className="tabs">
// // //           {tabs.map((tab) => (
// // //             <button
// // //               key={tab.id}
// // //               className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
// // //               onClick={() => setActiveTab(tab.id)}
// // //             >
// // //               {tab.label}
// // //             </button>
// // //           ))}
// // //         </div>
// // //       </div>

// // //       {/* Active Tab Content */}
// // //       <main className="main-content">
// // //         <div className="tab-content">
// // //           {tabs.find((tab) => tab.id === activeTab)?.component}
// // //         </div>

// // //         {/* Footer */}
// // //         {/* <footer className="footer">
// // //           <p>© {new Date().getFullYear()} Smart Kisan App • Satna, MP</p>
// // //           <p>Made with ❤️ for Farmers</p>
// // //         </footer> */}


       
// // //       </main>
// // //        <Footer/>
      
// // //     </div>
// // //   );
// // // };

// // // export default Home;



// // // // src/pages/Home.jsx
// import React, { useState } from 'react';
// import { useTranslation } from 'react-i18next';

// // Components
// import AreaConverter from '../components/AreaConverter';
// import SeedCalculator from '../components/SeedCalculator';
// import FertilizerCalculator from '../components/FertilizerCalculator';
// import CostCalculator from '../components/CostCalculator';
// import CropCalendar from '../components/CropCalendar';
// import FertilizerInfo from '../components/FertilizerInfo';
// import FarmerProfitCalculator from '../components/FarmerProfitCalculator'; // ✅ ADD THIS

// import './Home.css';
// import Footer from '../components/Footer';

// const Home = () => {
//   const { t } = useTranslation();
//   const [activeTab, setActiveTab] = useState('area');

//   const tabs = [
//     { id: 'area', label: t('Land Converter'), component: <AreaConverter /> },
//     { id: 'seed', label: t('Seed Calculator'), component: <SeedCalculator /> },
//     { id: 'fertilizer', label: t('Fertilizer Calculator'), component: <FertilizerCalculator /> },
//     { id: 'cost', label: t('Cost Estimator'), component: <CostCalculator /> },
//     { id: 'profit', label: t('Profit Calculator'), component: <FarmerProfitCalculator /> }, // ✅ NEW
//     { id: 'calendar', label: t('Crop Calendar'), component: <CropCalendar /> },
//     { id: 'info', label: t('Fertilizer Info'), component: <FertilizerInfo /> },
//   ];

//   return (
//     <div className="home-page">

//       {/* Header */}
//       <header className="header">
//         <div className="header-content">
//           <h1 className="main-title">{t('Smart Kisan Calculator & Planner')}</h1>
//           <p className="subtitle">
//             {t('बीज, खाद, लागत, मुनाफा, कैलेंडर – सब एक जगह')}
//           </p>
//         </div>
//       </header>

//       {/* Tabs */}
//       <div className="tabs-container">
//         <div className="tabs">
//           {tabs.map((tab) => (
//             <button
//               key={tab.id}
//               className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
//               onClick={() => setActiveTab(tab.id)}
//             >
//               {tab.label}
//             </button>
//           ))}
//         </div>
//       </div>

//       {/* Content */}
//       <main className="main-content">
//         <div className="tab-content">
//           {tabs.find((tab) => tab.id === activeTab)?.component}
//         </div>
//       </main>

//       <Footer />
//     </div>
//   );
// };

// export default Home;



// // src/pages/Home.jsx

// import React, { useState } from 'react';
// import { useTranslation } from 'react-i18next';

// // OLD Components
// import AreaConverter from '../components/AreaConverter';
// import SeedCalculator from '../components/SeedCalculator';
// import FertilizerCalculator from '../components/FertilizerCalculator';
// import CostCalculator from '../components/CostCalculator';
// import CropCalendar from '../components/CropCalendar';
// import FertilizerInfo from '../components/FertilizerInfo';
// import FarmerProfitCalculator from '../components/FarmerProfitCalculator';

// // ✅ NEW Components
// import CropPlanner from '../components/CropPlanner';
// import ExpenseTracker from '../components/ExpenseTracker';
// import MandiPrices from '../components/MandiPrices';
// import Weather from '../components/Weather';
// import LoanCalculator from '../components/LoanCalculator';
// import FertilizerGuide from '../components/FertilizerGuide';

// import './Home.css';
// import Footer from '../components/Footer';

// const Home = () => {

//   const { t } = useTranslation();
//   const [activeTab, setActiveTab] = useState('dashboard');

//   const tabs = [

//     // ⭐ Dashboard
    


//     {
//       id: 'profit',
//       label: 'Profit Calculator',
//       component: <AreaConverter />,
//     },

//     {
//       id: 'profit',
//       label: 'Profit Calculator',
//       component: <SeedCalculator />
//     },

//     {
//       id: 'profit',
//       label: 'Profit Calculator',
//       component: <FertilizerCalculator />
//     },



//     {
//       id: 'profit',
//       label: 'Profit Calculator',
//       component: <FarmerProfitCalculator />,
//     },

//     {
//       id: 'planner',
//       label: 'Crop Planner',
//       component: <CropPlanner />,
//     },

//     {
//       id: 'expense',
//       label: 'Expense Tracker',
//       component: <ExpenseTracker />,
//     },

//     {
//       id: 'mandi',
//       label: 'Mandi Prices',
//       component: <MandiPrices />,
//     },

//     {
//       id: 'weather',
//       label: 'Weather',
//       component: <Weather />,
//     },

//     {
//       id: 'loan',
//       label: 'Loan Calculator',
//       component: <LoanCalculator />,
//     },

//     {
//       id: 'fertilizerGuide',
//       label: 'Fertilizer Guide',
//       component: <FertilizerGuide />,
//     },

//     {
//       id: 'calendar',
//       label: 'Crop Calendar',
//       component: <CropCalendar />,
//     },

//     {
//       id: 'cost',
//       label: 'Cost Estimator',
//       component: <CostCalculator />,
//     },

//     {
//       id: 'info',
//       label: 'Fertilizer Info',
//       component: <FertilizerInfo />,
//     },
//   ];

//   return (
//     <div className="home-page">

//       {/* Header */}
//       <header className="header">
//         <div className="header-content">
//           <h1 className="main-title">
//             🚜 Smart Kisan Dashboard
//           </h1>

//           <p className="subtitle">
//             बीज, खाद, लागत, मुनाफा, मौसम और मंडी भाव – सब एक जगह
//           </p>
//         </div>
//       </header>


//       {/* Tabs */}
//       <div className="tabs-container">
//         <div className="tabs">

//           {tabs.map((tab) => (
//             <button
//               key={tab.id}
//               className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
//               onClick={() => setActiveTab(tab.id)}
//             >
//               {tab.label}
//             </button>
//           ))}

//         </div>
//       </div>


//       {/* Content */}
//       <main className="main-content">
//         <div className="tab-content">
//           {tabs.find((tab) => tab.id === activeTab)?.component}
//         </div>
//       </main>

//       <Footer />

//     </div>
//   );
// };

// export default Home;




// src/pages/Home.jsx

import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

// Farming Tools
import AreaConverter from '../components/AreaConverter';
import SeedCalculator from '../components/SeedCalculator';
import FertilizerCalculator from '../components/FertilizerCalculator';
import CostCalculator from '../components/CostCalculator';
import CropCalendar from '../components/CropCalendar';
import FertilizerInfo from '../components/FertilizerInfo';
import FarmerProfitCalculator from '../components/FarmerProfitCalculator';

// Advanced Tools
import CropPlanner from '../components/CropPlanner';
import ExpenseTracker from '../components/ExpenseTracker';
import MandiPrices from '../components/MandiPrices';
import Weather from '../components/Weather';
import LoanCalculator from '../components/LoanCalculator';
import FertilizerGuide from '../components/FertilizerGuide';

import './Home.css';
import Footer from '../components/Footer';
import ProjectFeatures from '../components/ProjectFeatures';

const Home = () => {

  const { t } = useTranslation();

  // ✅ Default tab
  const [activeTab, setActiveTab] = useState('area');

  const tabs = [

    // 🌾 Core Farming Tools
    {
      id: 'area',
      label: 'Land Converter',
      component: <AreaConverter />,
    },

    {
      id: 'seed',
      label: 'Seed Calculator',
      component: <SeedCalculator />
    },

    {
      id: 'fertilizerCalc',
      label: 'Fertilizer Calculator',
      component: <FertilizerCalculator />
    },

    {
      id: 'fertilizerGuide',
      label: 'Fertilizer Guide',
      component: <FertilizerGuide />,
    },

    {
      id: 'calendar',
      label: 'Crop Calendar',
      component: <CropCalendar />,
    },

    // 💰 Financial Tools
    {
      id: 'profit',
      label: 'Profit Calculator',
      component: <FarmerProfitCalculator />,
    },

    {
      id: 'expense',
      label: 'Expense Tracker',
      component: <ExpenseTracker />,
    },

    {
      id: 'loan',
      label: 'Loan Calculator',
      component: <LoanCalculator />,
    },

    {
      id: 'cost',
      label: 'Cost Estimator',
      component: <CostCalculator />,
    },

    // 📊 Smart Planning
    {
      id: 'planner',
      label: 'Crop Planner',
      component: <CropPlanner />,
    },

    {
      id: 'mandi',
      label: 'Mandi Prices',
      component: <MandiPrices />,
    },

    {
      id: 'weather',
      label: 'Weather',
      component: <Weather />,
    },

    {
      id: 'info',
      label: 'Fertilizer Info',
      component: <FertilizerInfo />,
    },

    {
  id:'features',
  label:'About Project',
  component:<ProjectFeatures/>
},

  ];

  return (
    <div className="home-page">

      {/* ✅ Header */}
      {/* <header className="header">
        <div className="header-content">

          <h1 className="main-title">
            🚜 Smart Kisan Dashboard
          </h1>

          <p className="subtitle">
            {t('बीज, खाद, लागत, मुनाफा, मौसम और मंडी भाव – सब एक जगह')}
          </p>

        </div>
      </header> */}

      <header className="header">

  {/* Overlay */}
  <div className="header-overlay">

    <div className="header-content">
      <h1 className="main-title">
        🚜 Smart Kisan Dashboard
      </h1>

      <p className="subtitle">
        {t('बीज, खाद, लागत, मुनाफा, मौसम और मंडी भाव – सब एक जगह')}
      </p>
    </div>

  </div>

</header>



      {/* ✅ Tabs */}
      {/* <div className="tabs-container">
        <div className="tabs">

          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}

        </div>
      </div> */}


      <div className="tabs-container">
  <div className="tabs">

    {tabs.map((tab) => (
      <button
        key={tab.id}
        className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
        onClick={() => setActiveTab(tab.id)}
      >
        {tab.label}
      </button>
    ))}

  </div>
</div>



      {/* ✅ Active Content */}
      <main className="main-content">
        <div className="tab-content">
          {tabs.find(tab => tab.id === activeTab)?.component}
        </div>
      </main>

      <Footer />

    </div>
  );
};

export default Home;
