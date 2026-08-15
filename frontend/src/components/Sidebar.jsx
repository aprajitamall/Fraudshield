import { NavLink } from "react-router-dom";

import {
    LayoutDashboard,
    CreditCard,
    AlertTriangle,
    Network,
    UserCheck,
    ShieldCheck
} from "lucide-react";

function Sidebar() {

    const menuItems = [
        {
            name: "Dashboard",
            path: "/",
            icon: <LayoutDashboard size={20} />
        },
        {
            name: "Transactions",
            path: "/transactions",
            icon: <CreditCard size={20} />
        },
        {
            name: "Alerts",
            path: "/alerts",
            icon: <AlertTriangle size={20} />
        },
        {
            name: "Fraud Network",
            path: "/fraud-network",
            icon: <Network size={20} />
        },
        {
            name: "Analyst Review",
            path: "/analyst-review",
            icon: <UserCheck size={20} />
        }
    ];

    return (
        <aside className="sidebar">

            {/* Logo */}
            <div className="sidebar-logo">

                <div className="logo-icon">
                    <ShieldCheck size={28} />
                </div>

                <div>
                    <h2>FraudShield</h2>
                    <span>AI Intelligence</span>
                </div>

            </div>


            {/* Navigation */}
            <nav className="sidebar-navigation">

                <p className="navigation-title">
                    MONITORING
                </p>

                {menuItems.map((item) => (

                    <NavLink
                        key={item.path}
                        to={item.path}
                        end={item.path === "/"}
                        className={({ isActive }) =>
                            isActive
                                ? "nav-item active"
                                : "nav-item"
                        }
                    >

                        <span className="nav-icon">
                            {item.icon}
                        </span>

                        <span>
                            {item.name}
                        </span>

                    </NavLink>

                ))}

            </nav>


            {/* System Status */}
            <div className="sidebar-bottom">

                <div className="system-status">

                    <span className="status-dot"></span>

                    <div>
                        <strong>
                            System Operational
                        </strong>

                        <small>
                            Fraud engine online
                        </small>
                    </div>

                </div>


                <div className="sidebar-version">
                    FraudShield v1.0
                </div>

            </div>

        </aside>
    );
}

export default Sidebar;