import { useEffect, useState } from "react";

import {
    ShieldAlert,
    ShieldCheck,
    Activity,
    DollarSign,
    AlertTriangle,
    ArrowUpRight,
    ArrowDownRight
} from "lucide-react";

import {
    ResponsiveContainer,
    AreaChart,
    Area,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    PieChart,
    Pie,
    Cell
} from "recharts";
import { checkHealth } from "../services/api";

function Dashboard() {
        const [backendStatus, setBackendStatus] = useState("Checking...");

    useEffect(() => {
        checkHealth()
            .then((data) => {
                setBackendStatus(data.status);
            })
            .catch(() => {
                setBackendStatus("Offline");
            });
    }, []);

    const stats = [
        {
            title: "Total Transactions",
            value: "24,892",
            change: "+12.5%",
            trend: "up",
            icon: <Activity size={22} />,
            className: "blue"
        },
        {
            title: "Fraud Detected",
            value: "1,284",
            change: "+8.2%",
            trend: "up",
            icon: <ShieldAlert size={22} />,
            className: "red"
        },
        {
            title: "Fraud Rate",
            value: "5.16%",
            change: "-1.4%",
            trend: "down",
            icon: <AlertTriangle size={22} />,
            className: "orange"
        },
        {
            title: "Amount at Risk",
            value: "$284,620",
            change: "-6.8%",
            trend: "down",
            icon: <DollarSign size={22} />,
            className: "green"
        }
    ];


    const fraudActivityData = [
        {
            day: "Mon",
            transactions: 3200,
            fraud: 420
        },
        {
            day: "Tue",
            transactions: 4100,
            fraud: 510
        },
        {
            day: "Wed",
            transactions: 3600,
            fraud: 390
        },
        {
            day: "Thu",
            transactions: 4800,
            fraud: 620
        },
        {
            day: "Fri",
            transactions: 3900,
            fraud: 450
        },
        {
            day: "Sat",
            transactions: 5200,
            fraud: 710
        },
        {
            day: "Sun",
            transactions: 4400,
            fraud: 580
        }
    ];
const riskDistributionData = [
    {
        name: "High Risk",
        value: 12,
        className: "high"
    },
    {
        name: "Medium Risk",
        value: 28,
        className: "medium"
    },
    {
        name: "Low Risk",
        value: 60,
        className: "low"
    }
];

    const transactions = [
        {
            id: "TXN-84921",
            customer: "John Smith",
            amount: "$12,450",
            risk: "High",
            status: "Blocked",
            time: "2 min ago"
        },
        {
            id: "TXN-84920",
            customer: "Sarah Wilson",
            amount: "$8,920",
            risk: "Medium",
            status: "Review",
            time: "5 min ago"
        },
        {
            id: "TXN-84919",
            customer: "Michael Brown",
            amount: "$2,340",
            risk: "Low",
            status: "Approved",
            time: "8 min ago"
        },
        {
            id: "TXN-84918",
            customer: "Emily Davis",
            amount: "$15,780",
            risk: "High",
            status: "Blocked",
            time: "12 min ago"
        }
    ];


    const alerts = [
        {
            title: "Multiple failed transactions",
            description: "12 failed attempts detected",
            severity: "High",
            time: "3 min ago"
        },
        {
            title: "Unusual transaction location",
            description: "Transaction from new location",
            severity: "Medium",
            time: "7 min ago"
        },
        {
            title: "Velocity threshold exceeded",
            description: "High transaction frequency detected",
            severity: "High",
            time: "15 min ago"
        }
    ];


    return (

        <main className="dashboard">


            {/* Dashboard Header */}

            <div className="dashboard-header">

                <div>

                    <h2>
                        Dashboard Overview
                    </h2>

                    <p>
                        Monitor financial activity and detect fraudulent
                        transactions in real time.
                    </p>

                </div>


                <div className="dashboard-live">

                    <span className="status-dot"></span>

                    <span>
                         Backend: {backendStatus}
                    </span>

                </div>

            </div>


            {/* Statistics */}

            <section className="stats-grid">

                {stats.map((stat) => (

                    <div
                        className={`stat-card ${stat.className}`}
                        key={stat.title}
                    >

                        <div className="stat-card-top">

                            <div className="stat-icon">
                                {stat.icon}
                            </div>


                            <span className="stat-change">

                                {stat.trend === "up"
                                    ? <ArrowUpRight size={15} />
                                    : <ArrowDownRight size={15} />
                                }

                                {stat.change}

                            </span>

                        </div>


                        <div className="stat-card-content">

                            <span>
                                {stat.title}
                            </span>

                            <strong>
                                {stat.value}
                            </strong>

                        </div>

                    </div>

                ))}

            </section>


            {/* Main Dashboard Grid */}

            <section className="dashboard-grid">


                {/* Fraud Activity */}

                <div className="dashboard-card fraud-activity">

                    <div className="card-header">

                        <div>

                            <h3>
                                Fraud Activity
                            </h3>

                            <p>
                                Fraud detection over the last 7 days
                            </p>

                        </div>


                        <select defaultValue="7">

                            <option value="7">
                                Last 7 days
                            </option>

                            <option value="30">
                                Last 30 days
                            </option>

                        </select>

                    </div>


                    {/* Recharts Area Chart */}

                    <div className="fraud-chart">

                        <ResponsiveContainer
                            width="100%"
                            height={260}
                        >

                            <AreaChart
                                data={fraudActivityData}
                                margin={{
                                    top: 10,
                                    right: 10,
                                    left: -20,
                                    bottom: 0
                                }}
                            >

                                <CartesianGrid
                                    strokeDasharray="3 3"
                                    vertical={false}
                                    stroke="var(--border)"
                                />


                                <XAxis
                                    dataKey="day"
                                    tickLine={false}
                                    axisLine={false}
                                    tick={{
                                        fill: "var(--text-muted)",
                                        fontSize: 9
                                    }}
                                />


                                <YAxis
                                    tickLine={false}
                                    axisLine={false}
                                    tick={{
                                        fill: "var(--text-muted)",
                                        fontSize: 9
                                    }}
                                />


                                <Tooltip
                                    contentStyle={{
                                        background: "var(--surface)",
                                        border: "1px solid var(--border)",
                                        borderRadius: "8px",
                                        color: "var(--text-primary)"
                                    }}
                                />


                                <Area
                                    type="monotone"
                                    dataKey="transactions"
                                    name="Transactions"
                                    stroke="var(--primary)"
                                    fill="var(--primary-light)"
                                    strokeWidth={2}
                                />


                                <Area
                                    type="monotone"
                                    dataKey="fraud"
                                    name="Fraud"
                                    stroke="var(--danger)"
                                    fill="var(--danger-light)"
                                    strokeWidth={2}
                                />

                            </AreaChart>

                        </ResponsiveContainer>

                    </div>

                </div>


                {/* Risk Distribution */}

<div className="dashboard-card risk-card">

    <div className="card-header">

        <div>

            <h3>
                Risk Distribution
            </h3>

            <p>
                Current transaction risk levels
            </p>

        </div>

    </div>


    <div className="risk-content">


        {/* Donut Chart */}

        <div className="risk-chart">

            <ResponsiveContainer
                width="100%"
                height={190}
            >

                <PieChart>

                    <Pie
                        data={riskDistributionData}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        innerRadius={52}
                        outerRadius={68}
                        paddingAngle={3}
                        stroke="none"
                    >

                        {riskDistributionData.map(
                            (entry, index) => (

                                <Cell
                                    key={`cell-${index}`}
                                    className={`risk-pie-${entry.className}`}
                                />

                            )
                        )}

                    </Pie>

                    <Tooltip />

                </PieChart>

            </ResponsiveContainer>


            {/* Center text */}

            <div className="risk-chart-center">

                <strong>
                    5.16%
                </strong>

                <span>
                    Fraud Rate
                </span>

            </div>

        </div>


        {/* Risk Legend */}

        <div className="risk-list">

            {riskDistributionData.map((risk) => (

                <div key={risk.name}>

                    <span
                        className={`risk-indicator ${risk.className}`}
                    ></span>

                    <span>
                        {risk.name}
                    </span>

                    <strong>
                        {risk.value}%
                    </strong>

                </div>

            ))}

        </div>

    </div>

</div>

            </section>


            {/* Bottom Grid */}

            <section className="dashboard-bottom-grid">


                {/* Recent Transactions */}

                <div className="dashboard-card transactions-card">

                    <div className="card-header">

                        <div>

                            <h3>
                                Recent Transactions
                            </h3>

                            <p>
                                Latest financial activity
                            </p>

                        </div>


                        <button className="view-all-button">

                            View All

                        </button>

                    </div>


                    <div className="transaction-table-wrapper">

                        <table>

                            <thead>

                                <tr>

                                    <th>
                                        Transaction
                                    </th>

                                    <th>
                                        Customer
                                    </th>

                                    <th>
                                        Amount
                                    </th>

                                    <th>
                                        Risk
                                    </th>

                                    <th>
                                        Status
                                    </th>

                                    <th>
                                        Time
                                    </th>

                                </tr>

                            </thead>


                            <tbody>

                                {transactions.map((transaction) => (

                                    <tr key={transaction.id}>

                                        <td>

                                            <strong>
                                                {transaction.id}
                                            </strong>

                                        </td>


                                        <td>
                                            {transaction.customer}
                                        </td>


                                        <td>
                                            {transaction.amount}
                                        </td>


                                        <td>

                                            <span
                                                className={`risk-badge ${transaction.risk.toLowerCase()}`}
                                            >
                                                {transaction.risk}
                                            </span>

                                        </td>


                                        <td>

                                            <span
                                                className={`status-badge ${transaction.status.toLowerCase()}`}
                                            >
                                                {transaction.status}
                                            </span>

                                        </td>


                                        <td>
                                            {transaction.time}
                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                </div>


                {/* Alerts */}

                <div className="dashboard-card alerts-card">

                    <div className="card-header">

                        <div>

                            <h3>
                                Active Alerts
                            </h3>

                            <p>
                                Security events requiring attention
                            </p>

                        </div>


                        <ShieldCheck size={20} />

                    </div>


                    <div className="alerts-list">

                        {alerts.map((alert, index) => (

                            <div
                                className="alert-item"
                                key={index}
                            >

                                <div className="alert-icon">

                                    <AlertTriangle size={18} />

                                </div>


                                <div className="alert-content">

                                    <strong>
                                        {alert.title}
                                    </strong>

                                    <span>
                                        {alert.description}
                                    </span>

                                    <small>
                                        {alert.time}
                                    </small>

                                </div>


                                <span
                                    className={`severity ${alert.severity.toLowerCase()}`}
                                >
                                    {alert.severity}
                                </span>

                            </div>

                        ))}

                    </div>

                </div>

            </section>

        </main>
    );
}

export default Dashboard;