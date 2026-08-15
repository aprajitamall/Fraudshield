
import { demoPredict } from "../services/api";
import {
    Search,
    Filter,
    Download,
    ArrowUpDown,
    ShieldAlert,
    ShieldCheck,
    Clock
} from "lucide-react";

import { useState } from "react";

function Transactions() {
        const [aiResult, setAiResult] = useState(null);
    const [aiLoading, setAiLoading] = useState(false);

    const runAIPrediction = async () => {
        setAiLoading(true);

        try {
            const result = await demoPredict();
            setAiResult(result);
        } catch (error) {
            console.error(error);
            alert("Unable to connect to the FraudShield AI backend.");
        } finally {
            setAiLoading(false);
        }
    };

    const [searchTerm, setSearchTerm] = useState("");
    const [riskFilter, setRiskFilter] = useState("All");
    const [statusFilter, setStatusFilter] = useState("All");
    const [selectedTransaction, setSelectedTransaction] = useState(null);

    const transactions = [
        {
            id: "TXN-84921",
            customer: "John Smith",
            amount: "$12,450",
            location: "New York, USA",
            riskScore: 94,
            risk: "High",
            status: "Blocked",
            date: "Aug 15, 2026",
            time: "11:42 PM"
        },
        {
            id: "TXN-84920",
            customer: "Sarah Wilson",
            amount: "$8,920",
            location: "London, UK",
            riskScore: 68,
            risk: "Medium",
            status: "Review",
            date: "Aug 15, 2026",
            time: "11:38 PM"
        },
        {
            id: "TXN-84919",
            customer: "Michael Brown",
            amount: "$2,340",
            location: "Toronto, Canada",
            riskScore: 21,
            risk: "Low",
            status: "Approved",
            date: "Aug 15, 2026",
            time: "11:35 PM"
        },
        {
            id: "TXN-84918",
            customer: "Emily Davis",
            amount: "$15,780",
            location: "Los Angeles, USA",
            riskScore: 91,
            risk: "High",
            status: "Blocked",
            date: "Aug 15, 2026",
            time: "11:30 PM"
        },
        {
            id: "TXN-84917",
            customer: "Robert Johnson",
            amount: "$4,620",
            location: "Berlin, Germany",
            riskScore: 46,
            risk: "Medium",
            status: "Review",
            date: "Aug 15, 2026",
            time: "11:26 PM"
        },
        {
            id: "TXN-84916",
            customer: "Jessica Taylor",
            amount: "$1,850",
            location: "Paris, France",
            riskScore: 12,
            risk: "Low",
            status: "Approved",
            date: "Aug 15, 2026",
            time: "11:21 PM"
        },
        {
            id: "TXN-84915",
            customer: "Daniel Anderson",
            amount: "$22,400",
            location: "Mumbai, India",
            riskScore: 97,
            risk: "High",
            status: "Blocked",
            date: "Aug 15, 2026",
            time: "11:17 PM"
        },
        {
            id: "TXN-84914",
            customer: "Sophia Martinez",
            amount: "$3,760",
            location: "Madrid, Spain",
            riskScore: 34,
            risk: "Low",
            status: "Approved",
            date: "Aug 15, 2026",
            time: "11:12 PM"
        }
    ];


    const filteredTransactions = transactions.filter((transaction) => {

        const matchesSearch =
            transaction.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
            transaction.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
            transaction.location.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesRisk =
    riskFilter === "All" ||
    transaction.risk === riskFilter;

const matchesStatus =
    statusFilter === "All" ||
    transaction.status === statusFilter;

return matchesSearch && matchesRisk && matchesStatus;

    });
const handleExport = () => {

    if (filteredTransactions.length === 0) {
        alert("No transactions available to export.");
        return;
    }

    const headers = [
        "Transaction ID",
        "Customer",
        "Amount",
        "Location",
        "Risk Score",
        "Risk",
        "Status",
        "Date",
        "Time"
    ];

    const rows = filteredTransactions.map((transaction) => [
        transaction.id,
        transaction.customer,
        transaction.amount,
        transaction.location,
        transaction.riskScore,
        transaction.risk,
        transaction.status,
        transaction.date,
        transaction.time
    ]);

    const csvContent = [
        headers,
        ...rows
    ]
        .map((row) =>
            row
                .map((value) => `"${String(value).replace(/"/g, '""')}"`)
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
    link.download = "fraudshield-transactions.csv";

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    URL.revokeObjectURL(url);
};

    return (

        <div className="dashboard transactions-page">

            {/* Page Header */}

            <div className="dashboard-header">

                <div>

                    <h2>
                        Transactions
                    </h2>

                    <p>
                        Monitor and analyze all financial transactions.
                    </p>

                </div>

                <button
    className="export-button"
    onClick={handleExport}
>

                    <Download size={15} />

                    Export

                </button>
                <button
    className="export-button"
    onClick={runAIPrediction}
    disabled={aiLoading}
>
    <ShieldAlert size={15} />
    {aiLoading ? "Analyzing..." : "Run AI Detection"}
</button>

            </div>
            {aiResult && (
    <div className="dashboard-card" style={{ marginBottom: "20px" }}>

        <div className="card-header">
            <div>
                <h3>AI Fraud Assessment</h3>
                <p>Real-time prediction from the FraudShield ML model</p>
            </div>

            <ShieldAlert size={20} />
        </div>

        <div style={{
            display: "flex",
            gap: "30px",
            alignItems: "center",
            flexWrap: "wrap",
            padding: "20px"
        }}>

            <div>
                <span>Fraud Probability</span>
                <h2>{aiResult.fraud_probability}%</h2>
            </div>

            <div>
                <span>Risk Level</span>
                <h2>{aiResult.risk}</h2>
            </div>

            <div>
                <span>AI Decision</span>
                <h2>{aiResult.decision}</h2>
            </div>

        </div>

    </div>
)}


            {/* Transaction Statistics */}

            <section className="stats-grid">

                <div className="stat-card blue">

                    <div className="stat-card-top">

                        <div className="stat-icon">
                            <ShieldCheck size={21} />
                        </div>

                    </div>

                    <div className="stat-card-content">

                        <span>
                            Total Transactions
                        </span>

                        <strong>
                            24,892
                        </strong>

                    </div>

                </div>


                <div className="stat-card red">

                    <div className="stat-card-top">

                        <div className="stat-icon">
                            <ShieldAlert size={21} />
                        </div>

                    </div>

                    <div className="stat-card-content">

                        <span>
                            High Risk
                        </span>

                        <strong>
                            1,284
                        </strong>

                    </div>

                </div>


                <div className="stat-card orange">

                    <div className="stat-card-top">

                        <div className="stat-icon">
                            <Clock size={21} />
                        </div>

                    </div>

                    <div className="stat-card-content">

                        <span>
                            Under Review
                        </span>

                        <strong>
                            426
                        </strong>

                    </div>

                </div>


                <div className="stat-card green">

                    <div className="stat-card-top">

                        <div className="stat-icon">
                            <ShieldCheck size={21} />
                        </div>

                    </div>

                    <div className="stat-card-content">

                        <span>
                            Approved
                        </span>

                        <strong>
                            23,182
                        </strong>

                    </div>

                </div>

            </section>


            {/* Transaction Table Card */}

            <div className="dashboard-card transaction-management-card">

                {/* Filters */}

                <div className="transaction-toolbar">

                    <div className="transaction-search">

                        <Search size={17} />

                        <input
                            type="text"
                            placeholder="Search transaction, customer or location..."
                            value={searchTerm}
                            onChange={(event) =>
                                setSearchTerm(event.target.value)
                            }
                        />

                    </div>


                    <div className="transaction-filters">

                        <div className="filter-select">

                            <Filter size={15} />

                            <select
                                value={riskFilter}
                                onChange={(event) =>
                                    setRiskFilter(event.target.value)
                                }
                            >

                                <option value="All">
                                    All Risk Levels
                                </option>

                                <option value="High">
                                    High Risk
                                </option>

                                <option value="Medium">
                                    Medium Risk
                                </option>

                                <option value="Low">
                                    Low Risk
                                </option>

                            </select>

                        </div>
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

        <option value="Blocked">
            Blocked
        </option>

        <option value="Review">
            Review
        </option>

        <option value="Approved">
            Approved
        </option>

    </select>

</div>

                    </div>

                </div>


                {/* Results */}

                <div className="transaction-results">

                    Showing{" "}
                    <strong>
                        {filteredTransactions.length}
                    </strong>{" "}
                    of{" "}
                    <strong>
                        {transactions.length}
                    </strong>{" "}
                    transactions

                </div>


                {/* Table */}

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
                                    Location
                                </th>

                                <th>
                                    Risk Score
                                </th>

                                <th>
                                    Risk
                                </th>

                                <th>
                                    Status
                                </th>

                                <th>
                                    Date / Time
                                </th>

                                <th>
                                    <ArrowUpDown size={13} />
                                </th>

                            </tr>

                        </thead>


                        <tbody>

                            {filteredTransactions.map((transaction) => (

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

                                        <strong>
                                            {transaction.amount}
                                        </strong>

                                    </td>


                                    <td>
                                        {transaction.location}
                                    </td>


                                    <td>

                                        <div className="risk-score">

                                            <span>
                                                {transaction.riskScore}
                                            </span>

                                            <div className="risk-score-bar">

                                                <div
                                                    className={`risk-score-fill ${transaction.risk.toLowerCase()}`}
                                                    style={{
                                                        width: `${transaction.riskScore}%`
                                                    }}
                                                ></div>

                                            </div>

                                        </div>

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

                                        <div className="transaction-time">

                                            <span>
                                                {transaction.date}
                                            </span>

                                            <small>
                                                {transaction.time}
                                            </small>

                                        </div>

                                    </td>


                                    <td>

                                        <button
    className="transaction-action"
    title="View transaction"
    onClick={() => setSelectedTransaction(transaction)}
>
    →
</button>
                                         
                                    </td>

                                </tr>

                            ))}


                            {filteredTransactions.length === 0 && (

                                <tr>

                                    <td
                                        colSpan="9"
                                        className="no-transactions"
                                    >

                                        No transactions found.

                                    </td>

                                </tr>

                            )}

                        </tbody>

                    </table>
                </div>

            </div>


            {/* Transaction Details Modal */}

            {selectedTransaction && (

                <div
                    className="transaction-modal-overlay"
                    onClick={() => setSelectedTransaction(null)}
                >

                    <div
                        className="transaction-modal"
                        onClick={(event) => event.stopPropagation()}
                    >

                        <div className="transaction-modal-header">

                            <div>

                                <span>
                                    Transaction Details
                                </span>

                                <h3>
                                    {selectedTransaction.id}
                                </h3>

                            </div>

                            <button
                                className="modal-close"
                                onClick={() =>
                                    setSelectedTransaction(null)
                                }
                            >
                                ×
                            </button>

                        </div>


                        <div className="transaction-modal-status">

                            <span
                                className={`risk-badge ${selectedTransaction.risk.toLowerCase()}`}
                            >
                                {selectedTransaction.risk} Risk
                            </span>

                            <span
                                className={`status-badge ${selectedTransaction.status.toLowerCase()}`}
                            >
                                {selectedTransaction.status}
                            </span>

                        </div>


                        <div className="transaction-details-grid">

                            <div>
                                <span>Customer</span>

                                <strong>
                                    {selectedTransaction.customer}
                                </strong>
                            </div>


                            <div>
                                <span>Amount</span>

                                <strong>
                                    {selectedTransaction.amount}
                                </strong>
                            </div>


                            <div>
                                <span>Location</span>

                                <strong>
                                    {selectedTransaction.location}
                                </strong>
                            </div>


                            <div>
                                <span>Risk Score</span>

                                <strong>
                                    {selectedTransaction.riskScore}/100
                                </strong>
                            </div>


                            <div>
                                <span>Date</span>

                                <strong>
                                    {selectedTransaction.date}
                                </strong>
                            </div>


                            <div>
                                <span>Time</span>

                                <strong>
                                    {selectedTransaction.time}
                                </strong>
                            </div>

                        </div>


                        <div className="ai-assessment">

                            <div className="ai-assessment-icon">

                                <ShieldAlert size={18} />

                            </div>


                            <div>

                                <strong>
                                    AI Fraud Assessment
                                </strong>

                                <p>

                                    {selectedTransaction.risk === "High"
                                        ? "This transaction has been identified as high risk. Multiple behavioral and transaction signals indicate potential fraudulent activity."
                                        : selectedTransaction.risk === "Medium"
                                            ? "This transaction requires analyst review. Some transaction patterns differ from the customer's normal behavior."
                                            : "This transaction appears consistent with normal activity and has a low probability of fraudulent behavior."
                                    }

                                </p>

                            </div>

                        </div>


                        <div className="transaction-modal-footer">

                            <button
                                className="modal-secondary-button"
                                onClick={() =>
                                    setSelectedTransaction(null)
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


export default Transactions;