import {
    Network,
    Search,
    ShieldAlert,
    Users,
    CreditCard,
    AlertTriangle,
    ArrowRight,
    Filter
} from "lucide-react";

import { useState } from "react";

function FraudNetworkPage() {

    const [searchTerm, setSearchTerm] = useState("");
    const [riskFilter, setRiskFilter] = useState("All");
    const [selectedNetwork, setSelectedNetwork] = useState(null);
    const [selectedNode, setSelectedNode] = useState(null);

    const networks = [
        {
            id: "NET-2048",
            name: "Network Alpha",
            entities: 18,
            transactions: 47,
            amount: "$84,620",
            risk: "High",
            status: "Under Investigation"
        },
        {
            id: "NET-2047",
            name: "Network Beta",
            entities: 11,
            transactions: 29,
            amount: "$42,180",
            risk: "High",
            status: "Active"
        },
        {
            id: "NET-2046",
            name: "Network Gamma",
            entities: 24,
            transactions: 63,
            amount: "$31,450",
            risk: "Medium",
            status: "Monitoring"
        },
        {
            id: "NET-2045",
            name: "Network Delta",
            entities: 8,
            transactions: 19,
            amount: "$12,740",
            risk: "Low",
            status: "Monitoring"
        }
    ];

    const filteredNetworks = networks.filter((network) => {

        const matchesSearch =
            network.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
            network.name.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesRisk =
            riskFilter === "All" ||
            network.risk === riskFilter;

        return matchesSearch && matchesRisk;
    });


    return (
        <div className="dashboard fraud-network-page">

            {/* Header */}

            <div className="dashboard-header">

                <div>

                    <h2>
                        Fraud Network
                    </h2>

                    <p>
                        Analyze connections between suspicious accounts,
                        transactions and entities.
                    </p>

                </div>

                <div className="dashboard-live">

                    <span className="status-dot"></span>

                    Network analysis active

                </div>

            </div>


            {/* Network Statistics */}

            <section className="stats-grid">

                <div className="stat-card blue">

                    <div className="stat-card-top">

                        <div className="stat-icon">
                            <Network size={21} />
                        </div>

                    </div>

                    <div className="stat-card-content">

                        <span>
                            Detected Networks
                        </span>

                        <strong>
                            148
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
                            High Risk Networks
                        </span>

                        <strong>
                            32
                        </strong>

                    </div>

                </div>


                <div className="stat-card orange">

                    <div className="stat-card-top">

                        <div className="stat-icon">
                            <Users size={21} />
                        </div>

                    </div>

                    <div className="stat-card-content">

                        <span>
                            Connected Entities
                        </span>

                        <strong>
                            1,284
                        </strong>

                    </div>

                </div>


                <div className="stat-card green">

                    <div className="stat-card-top">

                        <div className="stat-icon">
                            <CreditCard size={21} />
                        </div>

                    </div>

                    <div className="stat-card-content">

                        <span>
                            Transactions Linked
                        </span>

                        <strong>
                            4,892
                        </strong>

                    </div>

                </div>

            </section>


            {/* Network Visualization */}

            <div className="dashboard-card network-visual-card">

                <div className="card-header">

                    <div>

                        <h3>
                            Network Relationship Map
                        </h3>

                        <p>
                            Visual representation of connected fraud entities.
                        </p>

                    </div>

                    <button className="network-filter-button">

                        <Filter size={14} />

                        Filter

                    </button>

                </div>


                <div className="network-map">

                    <div
    className="network-node node-main"
    onClick={() =>
        setSelectedNode("Account A-1024")
    }
>
                        <ShieldAlert size={22} />

                        <strong>
                            High Risk
                        </strong>

                        <span>
                            Account A-1024
                        </span>

                    </div>


                    <div className="network-line line-one"></div>

                    <div className="network-line line-two"></div>

                    <div className="network-line line-three"></div>


                    <div
    className="network-node node-one"
    onClick={() =>
        setSelectedNode("Account A-2048")
    }
>

                        <Users size={18} />

                        <strong>
                            Account
                        </strong>

                        <span>
                            A-2048
                        </span>

                    </div>


                    <div
    className="network-node node-two"
    onClick={() =>
        setSelectedNode("Transaction TXN-84921")
    }
>

                        <CreditCard size={18} />

                        <strong>
                            Transaction
                        </strong>

                        <span>
                            TXN-84921
                        </span>

                    </div>


                    <div
    className="network-node node-three"
    onClick={() =>
        setSelectedNode("Device DEV-7821")
    }
>

                        <AlertTriangle size={18} />

                        <strong>
                            Device
                        </strong>

                        <span>
                            DEV-7821
                        </span>

                    </div>

                </div>
                {selectedNode && (

    <div className="network-selected-info">

        <div>

            <span>
                Selected Entity
            </span>

            <strong>
                {selectedNode}
            </strong>

        </div>

        <button
            onClick={() => setSelectedNode(null)}
        >
            ×
        </button>

    </div>

)}

            </div>


            {/* Network List */}

            <div className="dashboard-card network-list-card">

                <div className="card-header">

                    <div>

                        <h3>
                            Detected Fraud Networks
                        </h3>

                        <p>
                            Networks identified by the fraud intelligence engine.
                        </p>

                    </div>

                </div>


                {/* Toolbar */}

                <div className="network-toolbar">

                    <div className="transaction-search">

                        <Search size={16} />

                        <input
                            type="text"
                            placeholder="Search network..."
                            value={searchTerm}
                            onChange={(event) =>
                                setSearchTerm(event.target.value)
                            }
                        />

                    </div>


                    <div className="filter-select">

                        <Filter size={14} />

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
                                High
                            </option>

                            <option value="Medium">
                                Medium
                            </option>

                            <option value="Low">
                                Low
                            </option>

                        </select>

                    </div>

                </div>


                {/* Table */}

                <div className="transaction-table-wrapper">

                    <table>

                        <thead>

                            <tr>

                                <th>
                                    Network
                                </th>

                                <th>
                                    Entities
                                </th>

                                <th>
                                    Transactions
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
                                    Action
                                </th>

                            </tr>

                        </thead>


                        <tbody>

                            {filteredNetworks.map((network) => (

                                <tr key={network.id}>

                                    <td>

                                        <div className="network-name">

                                            <div className="network-small-icon">
                                                <Network size={15} />
                                            </div>

                                            <div>

                                                <strong>
                                                    {network.name}
                                                </strong>

                                                <small>
                                                    {network.id}
                                                </small>

                                            </div>

                                        </div>

                                    </td>


                                    <td>
                                        {network.entities}
                                    </td>


                                    <td>
                                        {network.transactions}
                                    </td>


                                    <td>
                                        <strong>
                                            {network.amount}
                                        </strong>
                                    </td>


                                    <td>

                                        <span
                                            className={`risk-badge ${network.risk.toLowerCase()}`}
                                        >
                                            {network.risk}
                                        </span>

                                    </td>


                                    <td>

                                        <span
                                            className={`network-status ${network.status
                                                .toLowerCase()
                                                .replaceAll(" ", "-")}`}
                                        >
                                            {network.status}
                                        </span>

                                    </td>


                                    <td>

                                        <button
    className="network-view-button"
    title="View network"
    onClick={() => setSelectedNetwork(network)}
>
    <ArrowRight size={15} />
</button>

                                    </td>

                                </tr>

                            ))}


                            {filteredNetworks.length === 0 && (

                                <tr>

                                    <td
                                        colSpan="7"
                                        className="no-transactions"
                                    >
                                        No networks found.
                                    </td>

                                </tr>

                            )}

                        </tbody>

                    </table>

                </div>

            </div>
{/* Network Details Modal */}

{selectedNetwork && (

    <div
        className="transaction-modal-overlay"
        onClick={() => setSelectedNetwork(null)}
    >

        <div
            className="transaction-modal"
            onClick={(event) => event.stopPropagation()}
        >

            <div className="transaction-modal-header">

                <div>

                    <span>
                        Fraud Network Details
                    </span>

                    <h3>
                        {selectedNetwork.name}
                    </h3>

                </div>

                <button
                    className="modal-close"
                    onClick={() => setSelectedNetwork(null)}
                >
                    ×
                </button>

            </div>


            <div className="transaction-modal-status">

                <span
                    className={`risk-badge ${selectedNetwork.risk.toLowerCase()}`}
                >
                    {selectedNetwork.risk} Risk
                </span>

                <span
                    className={`network-status ${selectedNetwork.status
                        .toLowerCase()
                        .replaceAll(" ", "-")}`}
                >
                    {selectedNetwork.status}
                </span>

            </div>


            <div className="transaction-details-grid">

                <div>

                    <span>
                        Network ID
                    </span>

                    <strong>
                        {selectedNetwork.id}
                    </strong>

                </div>


                <div>

                    <span>
                        Connected Entities
                    </span>

                    <strong>
                        {selectedNetwork.entities}
                    </strong>

                </div>


                <div>

                    <span>
                        Linked Transactions
                    </span>

                    <strong>
                        {selectedNetwork.transactions}
                    </strong>

                </div>


                <div>

                    <span>
                        Transaction Amount
                    </span>

                    <strong>
                        {selectedNetwork.amount}
                    </strong>

                </div>

            </div>


            <div className="ai-assessment">

                <div className="ai-assessment-icon">

                    <ShieldAlert size={18} />

                </div>


                <div>

                    <strong>
                        AI Network Assessment
                    </strong>

                    <p>

                        {selectedNetwork.risk === "High"
                            ? "This network contains multiple connected entities with high-risk behavior. The network should be prioritized for investigation."
                            : selectedNetwork.risk === "Medium"
                                ? "This network contains potentially suspicious connections and should remain under monitoring."
                                : "This network currently shows a lower level of suspicious activity but remains under monitoring."
                        }

                    </p>

                </div>

            </div>


            <div className="transaction-modal-footer">

                <button
                    className="modal-secondary-button"
                    onClick={() => setSelectedNetwork(null)}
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

export default FraudNetworkPage;