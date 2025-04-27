

import "bootstrap/dist/css/bootstrap.min.css";
import { useState } from "react";

const Dashboard = () => {
    const [activeTab, setActiveTab] = useState("admin");

    return (
        <div className="container dashboard-container mt-5">
            <h2 className="text-center mb-4">Dashboard</h2>
            <ul className="nav nav-pills justify-content-center">
                <li className="nav-item">
                    <button 
                        className={`nav-link ${activeTab === "admin" ? "active" : ""}`} 
                        onClick={() => setActiveTab("admin")}
                    >
                        Admin
                    </button>
                </li>
                <li className="nav-item">
                    <button 
                        className={`nav-link ${activeTab === "user" ? "active" : ""}`} 
                        onClick={() => setActiveTab("user")}
                    >
                        User
                    </button>
                </li>
                <li className="nav-item">
                    <button 
                        className={`nav-link ${activeTab === "vendor" ? "active" : ""}`} 
                        onClick={() => setActiveTab("vendor")}
                    >
                        Vendor
                    </button>
                </li>
            </ul>
            
            <div className="tab-content mt-4">
                {activeTab === "admin" && (
                    <div className="card p-4">
                        <h3 className="section-title">Admin Panel</h3>
                        <p>Manage users, vendors, and website settings here.</p>
                    </div>
                )}
                {activeTab === "user" && (
                    <div className="card p-4">
                        <h3 className="section-title">User Dashboard</h3>
                        <p>View your orders, profile, and settings.</p>
                    </div>
                )}
                {activeTab === "vendor" && (
                    <div className="card p-4">
                        <h3 className="section-title">Vendor Portal</h3>
                        <p>Manage your products, track orders, and view earnings.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;























// // import { Link } from "react-router-dom";
// import Sidebar from "./Sidebar";
// import Widgets from "./Widgets";
// import Table from "./Table";
// import PanelHeader from "./panelHeader";


// const Dashboard = () => {
//     return (
//       <div className="dashboard-container">
//         <Sidebar />
//         <div className="main-content">
//           <PanelHeader />
//           <div className="container-fluid">
//             <Widgets />
//             <Table />
//           </div>
//         </div>
//       </div>
//     );
//   };

// // const Dashboard = () => {
// //   return (
// //     <>
// //     <h1 className="">Dashboard</h1>

// //     <Link to="/roles/admin">Admin</Link>
// //     <Link to="/roles/vendor">Vender</Link>
// //     <Link to="/roles/user">Users</Link>
// //     </>
// //   );
// // };

// export default Dashboard;


