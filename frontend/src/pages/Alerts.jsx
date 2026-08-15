import {
    Search,
    Filter,
    Download,
    AlertTriangle,
    ShieldAlert,
    Clock,
    CheckCircle,
    X
} from "lucide-react";

import { useState } from "react";

function Alerts() {

    const [searchTerm, setSearchTerm] = useState("");
    const [severityFilter, setSeverityFilter] = useState("All");
    const [statusFilter, setStatusFilter] = useState("All");
    const [selectedAlert, setSelectedAlert] = useState(null);


    const alerts = [
        {
            id: "ALT-5821",
            transaction: "TXN-84921",
            customer: "John Smith",
            type: "Suspicious Transaction",
            description: "Unusually large transaction detected from a new location.",
            severity: "Critical",
            status: "Open",
            date: "Aug 15, 2026",
            time: "11:42 PM"
        },
        {
            id: "ALT-5820",
            transaction: "TXN-84920",
            customer: "Sarah Wilson",
            type: "Unusual Location",
            description: "Transaction originated from a location not previously associated with the customer.",
            severity: "High",
            status: "Investigating",
            date: "Aug 15, 2026",
            time: "11:38 PM"
        },
        {
            id: "ALT-5819",
            transaction: "TXN-84918",
            customer: "Emily Davis",
            type: "Velocity Anomaly",
            description: "Multiple transactions detected within a short period of time.",
            severity: "Critical",
            status: "Open",
            date: "Aug 15, 2026",
            time: "11:30 PM"
        },
        {
            id: "ALT-5818",
            transaction: "TXN-84917",
            customer: "Robert Johnson",
            type: "Device Anomaly",
            description: "Transaction originated from a previously unseen device.",
            severity: "Medium",
            status: "Investigating",
            date: "Aug 15, 2026",
            time: "11:26 PM"
        },
        {
            id: "ALT-5817",
            transaction: "TXN-84915",
            customer: "Daniel Anderson",
            type: "High Value Transaction",
            description: "Transaction amount exceeds the customer's normal spending pattern.",
            severity: "High",
            status: "Open",
            date: "Aug 15, 2026",
            time: "11:17 PM"
        },
        {
            id: "ALT-5816",
            transaction: "TXN-84914",
            customer: "Sophia Martinez",
            type: "Risk Pattern",
            description: "Transaction matched a known low-confidence fraud pattern.",
            severity: "Medium",
            status: "Resolved",
            date: "Aug 15, 2026",
            time: "11:12 PM"
        },
        {
            id: "ALT-5815",
            transaction: "TXN-84912",
            customer: "James Wilson",
            type: "Multiple Login",
            description: "Multiple account login attempts detected from different locations.",
            severity: "High",
            status: "Resolved",
            date: "Aug 15, 2026",
            time: "11:05 PM"
        },
        {
            id: "ALT-5814",
            transaction: "TXN-84910",
            customer: "Olivia Brown",
            type: "Behavioral Anomaly",
            description: "Transaction behavior differs from the customer's historical profile.",
            severity: "Medium",
            status: "Resolved",
            date: "Aug 15, 2026",
            time: "10:58 PM"
        }
    ];


    const filteredAlerts = alerts.filter((alert) => {

        const matchesSearch =
            alert.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
            alert.transaction.toLowerCase().includes(searchTerm.toLowerCase()) ||
            alert.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
            alert.type.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesSeverity =
            severityFilter === "All" ||
            alert.severity === severityFilter;

        const matchesStatus =
            statusFilter === "All" ||
            alert.status === statusFilter;

        return (
            matchesSearch &&
            matchesSeverity &&
            matchesStatus
        );

    });


    const handleExport = () => {

        if (filteredAlerts.length === 0) {
            alert("No alerts available to export.");
            return;
        }

        const headers = [
            "Alert ID",
            "Transaction",
            "Customer",
            "Alert Type",
            "Severity",
            "Status",
            "Date",
            "Time"
        ];

        const rows = filteredAlerts.map((alertItem) => [
            alertItem.id,
            alertItem.transaction,
            alertItem.customer,
            alertItem.type,
            alertItem.severity,
            alertItem.status,
            alertItem.date,
            alertItem.time
        ]);

        const csvContent = [
            headers,
            ...rows
        ]
            .map((row) =>
                row
                    .map((value) =>
                        `"${String(value).replace(/"/g, '""')}"`
                    )
                    .join(",")
            )
            .join("\n");

        const blob = new Blob(
            [csvContent],
            {
                type: "text/csv;charset=utf-8;"
            }
        );

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;

        link.download = "fraudshield-alerts.csv";

        document.body.appendChild(link);

        link.click();

        document.body.removeChild(link);

        URL.revokeObjectURL(url);
    };


    return (

        <div className="dashboard alerts-page">

            {/* Page Header */}

            <div className="dashboard-header">

                <div>

                    <h2>
                        Alerts
                    </h2>

                    <p>
                        Monitor, investigate and manage fraud alerts.
                    </p>

                </div>


                <button
                    className="export-button"
                    onClick={handleExport}
                >

                    <Download size={15} />

                    Export

                </button>

            </div>


            {/* Alert Statistics */}

            <section className="stats-grid">

                <div className="stat-card red">

                    <div className="stat-card-top">

                        <div className="stat-icon">
                            <AlertTriangle size={21} />
                        </div>

                    </div>

                    <div className="stat-card-content">

                        <span>
                            Critical Alerts
                        </span>

                        <strong>
                            248
                        </strong>

                    </div>

                </div>


                <div className="stat-card orange">

                    <div className="stat-card-top">

                        <div className="stat-icon">
                            <ShieldAlert size={21} />
                        </div>

                    </div>

                    <div className="stat-card-content">

                        <span>
                            High Priority
                        </span>

                        <strong>
                            684
                        </strong>

                    </div>

                </div>


                <div className="stat-card blue">

                    <div className="stat-card-top">

                        <div className="stat-icon">
                            <Clock size={21} />
                        </div>

                    </div>

                    <div className="stat-card-content">

                        <span>
                            Investigating
                        </span>

                        <strong>
                            426
                        </strong>

                    </div>

                </div>


                <div className="stat-card green">

                    <div className="stat-card-top">

                        <div className="stat-icon">
                            <CheckCircle size={21} />
                        </div>

                    </div>

                    <div className="stat-card-content">

                        <span>
                            Resolved
                        </span>

                        <strong>
                            1,892
                        </strong>

                    </div>

                </div>

            </section>


            {/* Alert Management Card */}

            <div className="dashboard-card alert-management-card">

                {/* Toolbar */}

                <div className="transaction-toolbar">

                    <div className="transaction-search">

                        <Search size={17} />

                        <input
                            type="text"
                            placeholder="Search alert, transaction, customer..."
                            value={searchTerm}
                            onChange={(event) =>
                                setSearchTerm(event.target.value)
                            }
                        />

                    </div>


                    <div className="transaction-filters">

                        {/* Severity */}

                        <div className="filter-select">

                            <Filter size={15} />

                            <select
                                value={severityFilter}
                                onChange={(event) =>
                                    setSeverityFilter(event.target.value)
                                }
                            >

                                <option value="All">
                                    All Severity
                                </option>

                                <option value="Critical">
                                    Critical
                                </option>

                                <option value="High">
                                    High
                                </option>

                                <option value="Medium">
                                    Medium
                                </option>

                            </select>

                        </div>


                        {/* Status */}

                        <div className="filter-select">

                            <Filter size={15} />

                            <select
                                value={statusFilter}
                                onChange={(event) =>
                                    setStatusFilter(event.target.value)
                                }
                            >

                                <option value="All">
                                    All Statuses
                                </option>

                                <option value="Open">
                                    Open
                                </option>

                                <option value="Investigating">
                                    Investigating
                                </option>

                                <option value="Resolved">
                                    Resolved
                                </option>

                            </select>

                        </div>

                    </div>

                </div>


                {/* Results */}

                <div className="transaction-results">

                    Showing{" "}

                    <strong>
                        {filteredAlerts.length}
                    </strong>{" "}

                    of{" "}

                    <strong>
                        {alerts.length}
                    </strong>{" "}

                    alerts

                </div>


                {/* Alerts Table */}

                <div className="transaction-table-wrapper">

                    <table>

                        <thead>

                            <tr>

                                <th>
                                    Alert
                                </th>

                                <th>
                                    Transaction
                                </th>

                                <th>
                                    Customer
                                </th>

                                <th>
                                    Alert Type
                                </th>

                                <th>
                                    Severity
                                </th>

                                <th>
                                    Status
                                </th>

                                <th>
                                    Date / Time
                                </th>

                                <th>
                                    Action
                                </th>

                            </tr>

                        </thead>


                        <tbody>

                            {filteredAlerts.map((alertItem) => (

                                <tr key={alertItem.id}>

                                    <td>

                                        <strong>
                                            {alertItem.id}
                                        </strong>

                                    </td>


                                    <td>
                                        {alertItem.transaction}
                                    </td>


                                    <td>
                                        {alertItem.customer}
                                    </td>


                                    <td>

                                        <span className="alert-type">
                                            {alertItem.type}
                                        </span>

                                    </td>


                                    <td>

                                        <span
                                            className={`alert-severity ${alertItem.severity.toLowerCase()}`}
                                        >
                                            {alertItem.severity}
                                        </span>

                                    </td>


                                    <td>

                                        <span
                                            className={`alert-status ${alertItem.status.toLowerCase()}`}
                                        >
                                            {alertItem.status}
                                        </span>

                                    </td>


                                    <td>

                                        <div className="transaction-time">

                                            <span>
                                                {alertItem.date}
                                            </span>

                                            <small>
                                                {alertItem.time}
                                            </small>

                                        </div>

                                    </td>


                                    <td>

                                        <button
                                            className="transaction-action"
                                            title="View alert"
                                            onClick={() =>
                                                setSelectedAlert(alertItem)
                                            }
                                        >
                                            →
                                        </button>

                                    </td>

                                </tr>

                            ))}


                            {filteredAlerts.length === 0 && (

                                <tr>

                                    <td
                                        colSpan="8"
                                        className="no-transactions"
                                    >
                                        No alerts found.
                                    </td>

                                </tr>

                            )}

                        </tbody>

                    </table>

                </div>

            </div>


            {/* Alert Details Modal */}

            {selectedAlert && (

                <div
                    className="transaction-modal-overlay"
                    onClick={() => setSelectedAlert(null)}
                >

                    <div
                        className="transaction-modal"
                        onClick={(event) =>
                            event.stopPropagation()
                        }
                    >

                        <div className="transaction-modal-header">

                            <div>

                                <span>
                                    Alert Details
                                </span>

                                <h3>
                                    {selectedAlert.id}
                                </h3>

                            </div>


                            <button
                                className="modal-close"
                                onClick={() =>
                                    setSelectedAlert(null)
                                }
                            >

                                <X size={17} />

                            </button>

                        </div>


                        <div className="transaction-modal-status">

                            <span
                                className={`alert-severity ${selectedAlert.severity.toLowerCase()}`}
                            >
                                {selectedAlert.severity}
                            </span>

                            <span
                                className={`alert-status ${selectedAlert.status.toLowerCase()}`}
                            >
                                {selectedAlert.status}
                            </span>

                        </div>


                        <div className="transaction-details-grid">

                            <div>

                                <span>
                                    Transaction
                                </span>

                                <strong>
                                    {selectedAlert.transaction}
                                </strong>

                            </div>


                            <div>

                                <span>
                                    Customer
                                </span>

                                <strong>
                                    {selectedAlert.customer}
                                </strong>

                            </div>


                            <div>

                                <span>
                                    Alert Type
                                </span>

                                <strong>
                                    {selectedAlert.type}
                                </strong>

                            </div>


                            <div>

                                <span>
                                    Date
                                </span>

                                <strong>
                                    {selectedAlert.date}
                                </strong>

                            </div>


                            <div>

                                <span>
                                    Time
                                </span>

                                <strong>
                                    {selectedAlert.time}
                                </strong>

                            </div>

                        </div>


                        <div className="ai-assessment">

                            <div className="ai-assessment-icon">

                                <ShieldAlert size={18} />

                            </div>


                            <div>

                                <strong>
                                    Alert Description
                                </strong>

                                <p>
                                    {selectedAlert.description}
                                </p>

                            </div>

                        </div>


                        <div className="transaction-modal-footer">

                            <button
                                className="modal-secondary-button"
                                onClick={() =>
                                    setSelectedAlert(null)
                                }
                            >
                                Close
                            </button>

                        </div>

                    </div>

                </div>

            )}

        </div>

    );
}

export default Alerts;