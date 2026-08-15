import {
    Search,
    Filter,
    ShieldAlert,
    Clock,
    CheckCircle,
    XCircle,
    ArrowRight,
    UserCheck
} from "lucide-react";

import { useState } from "react";

function AnalystReview() {

    const [searchTerm, setSearchTerm] = useState("");
    const [priorityFilter, setPriorityFilter] = useState("All");
    const [statusFilter, setStatusFilter] = useState("All");
    const [selectedCase, setSelectedCase] = useState(null);

    const [cases, setCases] = useState([
        {
            id: "CASE-4821",
            transaction: "TXN-84921",
            customer: "John Smith",
            amount: "$12,450",
            riskScore: 94,
            priority: "Critical",
            indicators: 5,
            status: "Pending Review",
            time: "3 min ago"
        },
        {
            id: "CASE-4820",
            transaction: "TXN-84918",
            customer: "Emily Davis",
            amount: "$15,780",
            riskScore: 91,
            priority: "Critical",
            indicators: 4,
            status: "Pending Review",
            time: "12 min ago"
        },
        {
            id: "CASE-4819",
            transaction: "TXN-84920",
            customer: "Sarah Wilson",
            amount: "$8,920",
            riskScore: 68,
            priority: "High",
            indicators: 3,
            status: "Investigating",
            time: "18 min ago"
        },
        {
            id: "CASE-4818",
            transaction: "TXN-84917",
            customer: "Robert Johnson",
            amount: "$4,620",
            riskScore: 46,
            priority: "Medium",
            indicators: 2,
            status: "Pending Review",
            time: "27 min ago"
        },
        {
            id: "CASE-4817",
            transaction: "TXN-84915",
            customer: "Daniel Anderson",
            amount: "$22,400",
            riskScore: 97,
            priority: "Critical",
            indicators: 6,
            status: "Pending Review",
            time: "34 min ago"
        }
    ]);


    /* =========================================
       FILTER CASES
       ========================================= */

    const filteredCases = cases.filter((item) => {

        const search = searchTerm.toLowerCase();

        const matchesSearch =
            item.id.toLowerCase().includes(search) ||
            item.transaction.toLowerCase().includes(search) ||
            item.customer.toLowerCase().includes(search);

        const matchesPriority =
            priorityFilter === "All" ||
            item.priority === priorityFilter;

        const matchesStatus =
            statusFilter === "All" ||
            item.status === statusFilter;

        return (
            matchesSearch &&
            matchesPriority &&
            matchesStatus
        );
    });


    /* =========================================
       UPDATE CASE STATUS
       ========================================= */

    const updateCaseStatus = (caseId, newStatus) => {

        setCases((currentCases) =>
            currentCases.map((item) =>
                item.id === caseId
                    ? {
                        ...item,
                        status: newStatus
                    }
                    : item
            )
        );

        setSelectedCase(null);
    };


    /* =========================================
       STATISTICS
       ========================================= */

    const criticalCases = cases.filter(
        (item) => item.priority === "Critical"
    ).length;

    const pendingCases = cases.filter(
        (item) => item.status === "Pending Review"
    ).length;

    const investigatingCases = cases.filter(
        (item) => item.status === "Investigating"
    ).length;

    const resolvedCases = cases.filter(
        (item) =>
            item.status === "Approved" ||
            item.status === "Rejected"
    ).length;


    return (

        <div className="dashboard analyst-review-page">


            {/* =========================================
                PAGE HEADER
                ========================================= */}

            <div className="dashboard-header">

                <div>

                    <h2>
                        Analyst Review
                    </h2>

                    <p>
                        Investigate and resolve transactions flagged by
                        the AI fraud engine.
                    </p>

                </div>


                <div className="dashboard-live">

                    <span className="status-dot"></span>

                    Review Center Active

                </div>

            </div>


            {/* =========================================
                STATISTICS
                ========================================= */}

            <section className="stats-grid">


                {/* Critical */}

                <div className="stat-card red">

                    <div className="stat-card-top">

                        <div className="stat-icon">

                            <ShieldAlert size={21} />

                        </div>

                    </div>


                    <div className="stat-card-content">

                        <span>
                            Critical Cases
                        </span>

                        <strong>
                            {criticalCases}
                        </strong>

                    </div>

                </div>


                {/* Pending */}

                <div className="stat-card orange">

                    <div className="stat-card-top">

                        <div className="stat-icon">

                            <Clock size={21} />

                        </div>

                    </div>


                    <div className="stat-card-content">

                        <span>
                            Pending Review
                        </span>

                        <strong>
                            {pendingCases}
                        </strong>

                    </div>

                </div>


                {/* Investigating */}

                <div className="stat-card blue">

                    <div className="stat-card-top">

                        <div className="stat-icon">

                            <UserCheck size={21} />

                        </div>

                    </div>


                    <div className="stat-card-content">

                        <span>
                            Investigating
                        </span>

                        <strong>
                            {investigatingCases}
                        </strong>

                    </div>

                </div>


                {/* Resolved */}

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
                            {resolvedCases}
                        </strong>

                    </div>

                </div>

            </section>


            {/* =========================================
                REVIEW QUEUE
                ========================================= */}

            <div className="dashboard-card review-queue-card">


                {/* Header */}

                <div className="card-header">

                    <div>

                        <h3>
                            Review Queue
                        </h3>

                        <p>
                            Cases requiring analyst attention.
                        </p>

                    </div>


                    <span className="queue-count">

                        {filteredCases.length} Cases

                    </span>

                </div>


                {/* =========================================
                    FILTER TOOLBAR
                    ========================================= */}

                <div className="review-toolbar">


                    {/* Search */}

                    <div className="transaction-search">

                        <Search size={16} />

                        <input
                            type="text"
                            placeholder="Search case, transaction or customer..."
                            value={searchTerm}
                            onChange={(event) =>
                                setSearchTerm(event.target.value)
                            }
                        />

                    </div>


                    {/* Priority */}

                    <div className="filter-select">

                        <Filter size={14} />

                        <select
                            value={priorityFilter}
                            onChange={(event) =>
                                setPriorityFilter(event.target.value)
                            }
                        >

                            <option value="All">
                                All Priorities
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

                        <Filter size={14} />

                        <select
                            value={statusFilter}
                            onChange={(event) =>
                                setStatusFilter(event.target.value)
                            }
                        >

                            <option value="All">
                                All Statuses
                            </option>

                            <option value="Pending Review">
                                Pending Review
                            </option>

                            <option value="Investigating">
                                Investigating
                            </option>

                            <option value="Approved">
                                Approved
                            </option>

                            <option value="Rejected">
                                Rejected
                            </option>

                        </select>

                    </div>

                </div>


                {/* =========================================
                    CASE LIST
                    ========================================= */}

                <div className="review-list">


                    {filteredCases.map((item) => (

                        <div
                            className="review-case"
                            key={item.id}
                        >


                            {/* Priority Icon */}

                            <div
                                className={`review-case-icon ${item.priority.toLowerCase()}`}
                            >

                                <ShieldAlert size={19} />

                            </div>


                            {/* Case Information */}

                            <div className="review-case-main">


                                <div className="review-case-title">

                                    <strong>
                                        {item.id}
                                    </strong>


                                    <span
                                        className={`priority-badge ${item.priority.toLowerCase()}`}
                                    >
                                        {item.priority}
                                    </span>

                                </div>


                                <div className="review-case-customer">

                                    <strong>
                                        {item.customer}
                                    </strong>

                                    <span>
                                        {item.transaction}
                                    </span>

                                    <span>
                                        {item.amount}
                                    </span>

                                </div>


                                <div className="review-case-meta">

                                    <span>
                                        {item.indicators} fraud indicators
                                    </span>

                                    <span>
                                        {item.time}
                                    </span>

                                </div>

                            </div>


                            {/* =========================================
                                RISK SCORE
                                ========================================= */}

                            <div className="review-risk">

                                <span>
                                    AI Risk Score
                                </span>


                                <strong>
                                    {item.riskScore}
                                </strong>


                                <div className="review-risk-bar">

                                    <div
                                        className={`review-risk-fill ${
                                            item.riskScore >= 80
                                                ? "high"
                                                : item.riskScore >= 50
                                                ? "medium"
                                                : "low"
                                        }`}
                                        style={{
                                            width: `${item.riskScore}%`
                                        }}
                                    ></div>

                                </div>

                            </div>


                            {/* =========================================
                                STATUS
                                ========================================= */}

                            <div className="review-status">

                                <span
                                    className={`review-status-badge ${
                                        item.status
                                            .toLowerCase()
                                            .replaceAll(" ", "-")
                                    }`}
                                >

                                    {item.status}

                                </span>

                            </div>


                            {/* =========================================
                                ACTIONS
                                ========================================= */}

                            <div className="review-actions">


                                {/* Reject */}

                                <button
                                    className="review-action reject"
                                    title="Reject transaction"
                                    onClick={() =>
                                        updateCaseStatus(
                                            item.id,
                                            "Rejected"
                                        )
                                    }
                                >

                                    <XCircle size={15} />

                                </button>


                                {/* Approve */}

                                <button
                                    className="review-action approve"
                                    title="Approve transaction"
                                    onClick={() =>
                                        updateCaseStatus(
                                            item.id,
                                            "Approved"
                                        )
                                    }
                                >

                                    <CheckCircle size={15} />

                                </button>


                                {/* Investigate */}

                                <button
                                    className="review-action view"
                                    title="Open investigation"
                                    onClick={() =>
                                        setSelectedCase(item)
                                    }
                                >

                                    <ArrowRight size={15} />

                                </button>

                            </div>

                        </div>

                    ))}


                    {/* Empty State */}

                    {filteredCases.length === 0 && (

                        <div className="no-review-cases">

                            No review cases found.

                        </div>

                    )}

                </div>

            </div>


            {/* =========================================
                CASE DETAILS MODAL
                ========================================= */}

            {selectedCase && (

                <div
                    className="transaction-modal-overlay"
                    onClick={() => setSelectedCase(null)}
                >

                    <div
                        className="transaction-modal analyst-case-modal"
                        onClick={(event) =>
                            event.stopPropagation()
                        }
                    >


                        {/* Modal Header */}

                        <div className="transaction-modal-header">

                            <div>

                                <span>
                                    Analyst Investigation
                                </span>

                                <h3>
                                    {selectedCase.id}
                                </h3>

                            </div>


                            <button
                                className="modal-close"
                                onClick={() =>
                                    setSelectedCase(null)
                                }
                            >
                                ×
                            </button>

                        </div>


                        {/* Status */}

                        <div className="transaction-modal-status">

                            <span
                                className={`priority-badge ${selectedCase.priority.toLowerCase()}`}
                            >
                                {selectedCase.priority}
                            </span>


                            <span
                                className={`review-status-badge ${
                                    selectedCase.status
                                        .toLowerCase()
                                        .replaceAll(" ", "-")
                                }`}
                            >
                                {selectedCase.status}
                            </span>

                        </div>


                        {/* Case Details */}

                        <div className="transaction-details-grid">


                            <div>

                                <span>
                                    Customer
                                </span>

                                <strong>
                                    {selectedCase.customer}
                                </strong>

                            </div>


                            <div>

                                <span>
                                    Transaction
                                </span>

                                <strong>
                                    {selectedCase.transaction}
                                </strong>

                            </div>


                            <div>

                                <span>
                                    Amount
                                </span>

                                <strong>
                                    {selectedCase.amount}
                                </strong>

                            </div>


                            <div>

                                <span>
                                    AI Risk Score
                                </span>

                                <strong>
                                    {selectedCase.riskScore}/100
                                </strong>

                            </div>


                            <div>

                                <span>
                                    Fraud Indicators
                                </span>

                                <strong>
                                    {selectedCase.indicators}
                                </strong>

                            </div>


                            <div>

                                <span>
                                    Detected
                                </span>

                                <strong>
                                    {selectedCase.time}
                                </strong>

                            </div>

                        </div>


                        {/* AI Assessment */}

                        <div className="ai-assessment">

                            <div className="ai-assessment-icon">

                                <ShieldAlert size={18} />

                            </div>


                            <div>

                                <strong>
                                    AI Fraud Assessment
                                </strong>

                                <p>

                                    {selectedCase.riskScore >= 80
                                        ? "The AI fraud engine has identified strong indicators of potentially fraudulent behavior. Immediate analyst attention is recommended."
                                        : selectedCase.riskScore >= 50
                                        ? "The AI fraud engine detected unusual behavioral patterns. Additional investigation is recommended before making a final decision."
                                        : "The AI fraud engine detected relatively low-risk behavior. The transaction may be safe, but analyst verification is recommended."
                                    }

                                </p>

                            </div>

                        </div>


                        {/* Modal Actions */}

                        <div className="transaction-modal-footer">


                            <button
                                className="modal-secondary-button"
                                onClick={() =>
                                    updateCaseStatus(
                                        selectedCase.id,
                                        "Rejected"
                                    )
                                }
                            >

                                <XCircle size={15} />

                                Reject

                            </button>


                            <button
                                className="modal-secondary-button"
                                onClick={() =>
                                    updateCaseStatus(
                                        selectedCase.id,
                                        "Investigating"
                                    )
                                }
                            >

                                <Search size={15} />

                                Investigate

                            </button>


                            <button
                                className="modal-primary-button"
                                onClick={() =>
                                    updateCaseStatus(
                                        selectedCase.id,
                                        "Approved"
                                    )
                                }
                            >

                                <CheckCircle size={15} />

                                Approve

                            </button>

                        </div>

                    </div>

                </div>

            )}

        </div>

    );
}

export default AnalystReview;