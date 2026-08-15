import {
    Search,
    Bell,
    Moon,
    Sun,
    ShieldCheck,
    AlertTriangle,
    ShieldAlert,
    CheckCircle,
    X
} from "lucide-react";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Topbar() {

    const [darkMode, setDarkMode] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [showNotifications, setShowNotifications] = useState(false);

    const navigate = useNavigate();


    const notifications = [
        {
            id: 1,
            title: "High Risk Transaction",
            message: "Transaction TXN-84921 requires immediate review.",
            time: "3 min ago",
            type: "danger",
            icon: <ShieldAlert size={17} />
        },
        {
            id: 2,
            title: "Fraud Network Detected",
            message: "New suspicious network involving 18 entities.",
            time: "12 min ago",
            type: "warning",
            icon: <AlertTriangle size={17} />
        },
        {
            id: 3,
            title: "Investigation Completed",
            message: "Case CASE-4817 has been reviewed.",
            time: "25 min ago",
            type: "success",
            icon: <CheckCircle size={17} />
        }
    ];


    const toggleTheme = () => {

        setDarkMode(!darkMode);

        document.body.classList.toggle("dark-mode");

    };


    // Ctrl + K → focus search

    useEffect(() => {

        const handleShortcut = (event) => {

            if (
                (event.ctrlKey || event.metaKey) &&
                event.key.toLowerCase() === "k"
            ) {

                event.preventDefault();

                document
                    .getElementById("global-search-input")
                    ?.focus();

            }

        };


        window.addEventListener("keydown", handleShortcut);

        return () => {
            window.removeEventListener("keydown", handleShortcut);
        };

    }, []);


    // Search

    const handleSearch = (event) => {

        setSearchTerm(event.target.value);

    };


    const handleSearchKeyDown = (event) => {

        if (event.key === "Enter") {

            if (searchTerm.trim() === "") {
                return;
            }

            navigate("/transactions");

        }

    };


    // Open notification

    const toggleNotifications = () => {

        setShowNotifications(!showNotifications);

    };


    // Open relevant page

    const handleNotificationClick = (notification) => {

        setShowNotifications(false);

        if (notification.type === "danger") {
            navigate("/analyst-review");
        }

        else if (notification.type === "warning") {
            navigate("/fraud-network");
        }

        else {
            navigate("/analyst-review");
        }

    };


    return (

        <header className="topbar">

            {/* Page Identity */}

            <div className="topbar-title">

                <div className="mobile-logo">

                    <ShieldCheck size={24} />

                </div>


                <div>

                    <h1>
                        Fraud Intelligence Center
                    </h1>

                    <p>
                        Real-time financial fraud monitoring
                    </p>

                </div>

            </div>


            {/* Topbar Actions */}

            <div className="topbar-actions">


                {/* Search */}

                <div className="global-search">

                    <Search size={18} />

                    <input
                        id="global-search-input"
                        type="text"
                        placeholder="Search transaction..."
                        value={searchTerm}
                        onChange={handleSearch}
                        onKeyDown={handleSearchKeyDown}
                    />

                    <span className="search-shortcut">
                        Ctrl K
                    </span>

                </div>


                {/* System Status */}

                <div className="topbar-status">

                    <span className="status-dot"></span>

                    <span>
                        Live
                    </span>

                </div>


                {/* Notifications */}

                <div className="notification-wrapper">

                    <button
                        className="icon-button notification-button"
                        title="Notifications"
                        onClick={toggleNotifications}
                    >

                        <Bell size={20} />

                        <span className="notification-count">
                            {notifications.length}
                        </span>

                    </button>


                    {showNotifications && (

                        <div className="notification-panel">

                            <div className="notification-header">

                                <div>

                                    <strong>
                                        Notifications
                                    </strong>

                                    <span>
                                        {notifications.length} new alerts
                                    </span>

                                </div>


                                <button
                                    className="notification-close"
                                    onClick={() =>
                                        setShowNotifications(false)
                                    }
                                >

                                    <X size={16} />

                                </button>

                            </div>


                            <div className="notification-list">

                                {notifications.map((notification) => (

                                    <button
                                        key={notification.id}
                                        className="notification-item"
                                        onClick={() =>
                                            handleNotificationClick(
                                                notification
                                            )
                                        }
                                    >

                                        <div
                                            className={`notification-icon ${notification.type}`}
                                        >
                                            {notification.icon}
                                        </div>


                                        <div className="notification-content">

                                            <strong>
                                                {notification.title}
                                            </strong>

                                            <p>
                                                {notification.message}
                                            </p>

                                            <span>
                                                {notification.time}
                                            </span>

                                        </div>

                                    </button>

                                ))}

                            </div>


                            <button
                                className="view-all-notifications"
                                onClick={() => {
                                    setShowNotifications(false);
                                    navigate("/alerts");
                                }}
                            >

                                View all alerts

                            </button>

                        </div>

                    )}

                </div>


                {/* Theme */}

                <button
                    className="icon-button"
                    onClick={toggleTheme}
                    title={
                        darkMode
                            ? "Switch to light mode"
                            : "Switch to dark mode"
                    }
                >

                    {darkMode
                        ? <Sun size={20} />
                        : <Moon size={20} />
                    }

                </button>


                {/* Analyst Profile */}

                <div className="user-profile">

                    <div className="user-avatar">
                        A
                    </div>


                    <div className="user-info">

                        <strong>
                            Analyst
                        </strong>

                        <span>
                            Security Team
                        </span>

                    </div>

                </div>

            </div>

        </header>

    );
}

export default Topbar;