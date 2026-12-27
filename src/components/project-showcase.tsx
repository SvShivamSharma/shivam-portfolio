
"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  Code2,
  X,
  Layers3,
  ShieldCheck,
  Search,
  Workflow,
  Database,
  Network,
  Server,
  Monitor,
  Cpu,
  FileCheck,
  Cloud,
  LockKeyhole,
  Users,
  AlertTriangle,
  CheckCircle2,
  Clock3,
  FileText,
  SearchCheck,
  Activity,
  Filter,
  RotateCcw,
  ClipboardCheck,
  CircleHelp,
  type LucideIcon,
} from "lucide-react";

interface Project {
  _id: string;
  title?: string;
  summary?: string;
  description?: string;
  category?: string;
  status?: string;
  technologies?: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
}

interface Props {
  projects: Project[];
}

interface ArchitectureNode {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  technologies: string[];
  icon: LucideIcon;
}

interface Architecture {
  label: string;
  description: string;
  nodes: ArchitectureNode[];
}

type DemoKind = "policy" | "search" | "workflow" | "generic";
type ModalTab = "overview" | "demo" | "architecture";

function getDemoKind(title = ""): DemoKind {
  const name = title.toLowerCase();

  if (name.includes("policygraph")) return "policy";
  if (name.includes("search")) return "search";

  if (
    name.includes("workflow") ||
    name.includes("management")
  ) {
    return "workflow";
  }

  return "generic";
}

function getProjectVisual(title = "") {
  const kind = getDemoKind(title);

  if (kind === "policy") {
    return {
      image: "/policygraph-cover.png",
      icon: ShieldCheck,
      label: "ACCESS INTELLIGENCE",
      className: "visual-policygraph",
    };
  }

  if (kind === "search") {
    return {
      image: "",
      icon: Search,
      label: "ENTERPRISE SEARCH",
      className: "visual-search",
    };
  }

  return {
    image: "",
    icon: Workflow,
    label: "WORKFLOW AUTOMATION",
    className: "visual-workflow",
  };
}

function getProjectArchitecture(project: Project): Architecture {
  const kind = getDemoKind(project.title);

  if (kind === "policy") {
    return {
      label: "ACCESS INTELLIGENCE SYSTEM",
      description:
        "Conceptual system architecture. AI integration is planned, not represented as a completed feature.",
      nodes: [
        {
          id: "frontend",
          title: "Frontend Interface",
          subtitle: "User interaction layer",
          description:
            "Provides the interface for exploring enterprise access relationships and reviewing permission-related insights.",
          technologies: ["React", "TypeScript"],
          icon: Monitor,
        },
        {
          id: "api",
          title: "API Layer",
          subtitle: "Backend services",
          description:
            "Coordinates communication between the frontend, graph processing and data layer.",
          technologies: ["Python", "FastAPI"],
          icon: Server,
        },
        {
          id: "graph",
          title: "Graph Processing",
          subtitle: "Relationship analysis",
          description:
            "Represents and processes relationships between enterprise entities and permissions using graph structures.",
          technologies: ["NetworkX"],
          icon: Network,
        },
        {
          id: "database",
          title: "Data Layer",
          subtitle: "Persistent storage",
          description:
            "Stores structured application data used by the backend and graph-processing workflows.",
          technologies: ["PostgreSQL"],
          icon: Database,
        },
        {
          id: "intelligence",
          title: "AI Integration",
          subtitle: "Planned intelligence layer",
          description:
            "Planned LLM integration for contextual analysis and interpretation of access-related information.",
          technologies: ["LLMs"],
          icon: Cpu,
        },
      ],
    };
  }

  if (kind === "search") {
    return {
      label: "ENTERPRISE SEARCH SYSTEM",
      description:
        "Conceptual architecture showing the content source, search interface and matching layer.",
      nodes: [
        {
          id: "content",
          title: "Content Source",
          subtitle: "Enterprise information",
          description:
            "Provides enterprise content such as pages, policies and other SharePoint resources.",
          technologies: ["SharePoint Online"],
          icon: Cloud,
        },
        {
          id: "interface",
          title: "Search Interface",
          subtitle: "User experience",
          description:
            "Provides the search interface inside the SharePoint environment.",
          technologies: ["SPFx", "TypeScript"],
          icon: Monitor,
        },
        {
          id: "search",
          title: "Search Engine",
          subtitle: "Matching and filtering",
          description:
            "Supports client-side text matching and filtering to help users discover relevant content.",
          technologies: ["Fuse.js"],
          icon: Search,
        },
      ],
    };
  }

  return {
    label: "CONTENT MANAGEMENT WORKFLOW",
    description:
      "Conceptual architecture showing the application interface, SharePoint integration and approval workflow.",
    nodes: [
      {
        id: "interface",
        title: "Application Interface",
        subtitle: "Content management",
        description:
          "Provides the interface for managing enterprise content and interacting with submission and approval workflows.",
        technologies: ["SPFx", "TypeScript"],
        icon: Monitor,
      },
      {
        id: "integration",
        title: "SharePoint Integration",
        subtitle: "Data communication",
        description:
          "Connects the application with SharePoint data through REST API interactions.",
        technologies: ["REST APIs", "SharePoint Online"],
        icon: Server,
      },
      {
        id: "workflow",
        title: "Approval Workflow",
        subtitle: "Content lifecycle",
        description:
          "Supports content submission, validation, approval, status tracking and publishing processes.",
        technologies: ["TypeScript", "SharePoint"],
        icon: FileCheck,
      },
    ],
  };
}

/* =========================================
   SHARED DEMO COMPONENTS
========================================= */

function DemoMetric({
  label,
  value,
  detail,
  icon: Icon,
  color = "blue",
}: {
  label: string;
  value: string | number;
  detail: string;
  icon: LucideIcon;
  color?: string;
}) {
  return (
    <div className={`demo-metric ${color}`}>
      <div className="demo-metric-top">
        <span>{label}</span>
        <Icon size={18} />
      </div>
      <strong>{value}</strong>
      <small>{detail}</small>
    </div>
  );
}

function DemoTask({
  title,
  description,
  expected,
  step = "YOUR TASK",
}: {
  title: string;
  description: string;
  expected: string;
  step?: string;
}) {
  return (
    <div className="guided-task">
      <div className="guided-task-icon">
        <ClipboardCheck size={19} />
      </div>

      <div className="guided-task-content">
        <span className="demo-eyebrow">{step}</span>
        <strong>{title}</strong>
        <p>{description}</p>

        <div className="guided-expected">
          <CheckCircle2 size={14} />
          <span>
            <b>Expected result:</b> {expected}
          </span>
        </div>
      </div>
    </div>
  );
}

function DemoValidation({
  attempted,
  passed,
  success,
  failure,
  onValidate,
  onReset,
}: {
  attempted: boolean;
  passed: boolean;
  success: string;
  failure: string;
  onValidate: () => void;
  onReset: () => void;
}) {
  return (
    <div className="guided-validation">
      <div className="guided-validation-heading">
        <div>
          <span className="demo-eyebrow">TEST VALIDATION</span>
          <strong>Check your result</strong>
        </div>

        {attempted && (
          <span
            className={`guided-result ${
              passed ? "passed" : "failed"
            }`}
          >
            {passed ? (
              <>
                <CheckCircle2 size={14} /> PASS
              </>
            ) : (
              <>
                <AlertTriangle size={14} /> NOT PASSED
              </>
            )}
          </span>
        )}
      </div>

      {attempted && (
        <div
          className={`guided-feedback ${
            passed ? "success" : "failure"
          }`}
          role="status"
        >
          {passed ? (
            <CheckCircle2 size={17} />
          ) : (
            <AlertTriangle size={17} />
          )}

          <span>{passed ? success : failure}</span>
        </div>
      )}

      {!attempted && (
        <p className="guided-validation-hint">
          Complete the task above, then validate your result.
        </p>
      )}

      <div className="guided-validation-actions">
        <button
          type="button"
          className="button button-primary guided-validate-button"
          onClick={onValidate}
        >
          <ClipboardCheck size={15} />
          Validate result
        </button>

        <button
          type="button"
          className="demo-reset"
          onClick={onReset}
        >
          <RotateCcw size={14} />
          Reset test
        </button>
      </div>
    </div>
  );
}

function DemoDisclaimer({ children }: { children: string }) {
  return (
    <div className="demo-bottom-note">
      <LockKeyhole size={14} />
      {children}
    </div>
  );
}

/* =========================================
   POLICYGRAPH GUIDED DEMO
========================================= */

const graphNodes = [
  {
    id: "alice",
    label: "Alice",
    type: "identity",
    x: 90,
    y: 95,
    detail: "Finance analyst · 3 assigned resources",
  },
  {
    id: "bob",
    label: "Bob",
    type: "identity",
    x: 90,
    y: 245,
    detail: "IT administrator · 3 assigned resources",
  },
  {
    id: "carol",
    label: "Carol",
    type: "identity",
    x: 90,
    y: 395,
    detail: "HR manager · 2 assigned resources",
  },
  {
    id: "finance",
    label: "Finance DB",
    type: "resource",
    x: 320,
    y: 65,
    detail: "Financial records · Sensitive resource",
  },
  {
    id: "reports",
    label: "Reports",
    type: "resource",
    x: 320,
    y: 175,
    detail: "Reporting workspace · Internal resource",
  },
  {
    id: "users",
    label: "User Directory",
    type: "resource",
    x: 320,
    y: 285,
    detail: "Identity directory · Restricted resource",
  },
  {
    id: "policies",
    label: "Policies",
    type: "resource",
    x: 320,
    y: 395,
    detail: "Policy documents · Internal resource",
  },
];

const graphEdges: [string, string][] = [
  ["alice", "finance"],
  ["alice", "reports"],
  ["bob", "finance"],
  ["bob", "users"],
  ["bob", "reports"],
  ["carol", "policies"],
  ["carol", "users"],
];

function PolicyGraphDemo() {
  const [selected, setSelected] = useState("alice");
  const [attempted, setAttempted] = useState(false);

  const selectedNode = graphNodes.find(
    (node) => node.id === selected
  )!;

  const selectedConnections = graphEdges.filter(
    ([from, to]) => from === selected || to === selected
  );

  const passed =
    selected === "finance" &&
    selectedConnections.some(
      ([from, to]) =>
        (from === "bob" && to === "finance") ||
        (from === "finance" && to === "bob")
    );

  function resetTest() {
    setSelected("alice");
    setAttempted(false);
  }

  return (
    <div className="product-demo policy-demo">
      <div className="demo-topbar">
        <div>
          <span className="demo-eyebrow">
            POLICYGRAPH / ACCESS EXPLORER
          </span>
          <h3>Permission intelligence</h3>
          <p>
            Explore relationships in a sample enterprise environment.
          </p>
        </div>

        <span className="demo-environment">
          <i /> SAMPLE WORKSPACE
        </span>
      </div>

      <DemoTask
        title="Investigate Bob's access to Finance DB"
        description="Select Bob in the relationship graph, then select Finance DB from his direct connections. Your objective is to verify whether an access relationship exists."
        expected="Finance DB is connected to Bob through a direct access relationship."
      />

      <div className="demo-instructions">
        <span>01</span>
        Select <strong>Bob</strong> in the graph.
        <span className="instruction-divider">→</span>
        <span>02</span>
        Select <strong>Finance DB</strong> in his connections.
      </div>

      <div className="demo-metrics">
        <DemoMetric
          label="Identities"
          value="03"
          detail="Sample users"
          icon={Users}
        />
        <DemoMetric
          label="Resources"
          value="04"
          detail="Connected assets"
          icon={Database}
          color="purple"
        />
        <DemoMetric
          label="Relationships"
          value="07"
          detail="Access connections"
          icon={Network}
          color="cyan"
        />
        <DemoMetric
          label="Sensitive assets"
          value="01"
          detail="Illustrative resource"
          icon={AlertTriangle}
          color="orange"
        />
      </div>

      <div className="policy-demo-grid">
        <div className="graph-panel">
          <div className="demo-panel-heading">
            <div>
              <strong>Access relationship graph</strong>
              <small>
                Select a node to inspect its connections
              </small>
            </div>

            <span className="graph-legend">
              <i /> Identity
              <i className="resource-dot" /> Resource
            </span>
          </div>

          <div className="graph-canvas">
            <svg
              viewBox="0 0 420 460"
              role="img"
              aria-label="Sample access relationship graph"
            >
              {graphEdges.map(([from, to]) => {
                const a = graphNodes.find(
                  (node) => node.id === from
                )!;

                const b = graphNodes.find(
                  (node) => node.id === to
                )!;

                const active =
                  selected === from || selected === to;

                return (
                  <line
                    key={`${from}-${to}`}
                    x1={a.x + 32}
                    y1={a.y}
                    x2={b.x - 44}
                    y2={b.y}
                    className={
                      active
                        ? "graph-edge active"
                        : "graph-edge"
                    }
                  />
                );
              })}

              {graphNodes.map((node) => {
                const active = selected === node.id;

                return (
                  <g
                    key={node.id}
                    className={`graph-node ${node.type} ${
                      active ? "active" : ""
                    }`}
                    onClick={() => {
                      setSelected(node.id);
                      setAttempted(false);
                    }}
                    role="button"
                    tabIndex={0}
                    aria-label={`Select ${node.label}`}
                    aria-pressed={active}
                    onKeyDown={(event) => {
                      if (
                        event.key === "Enter" ||
                        event.key === " "
                      ) {
                        event.preventDefault();
                        setSelected(node.id);
                        setAttempted(false);
                      }
                    }}
                  >
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r="24"
                    />

                    <text
                      x={node.x}
                      y={node.y + 4}
                      textAnchor="middle"
                    >
                      {node.type === "identity"
                        ? node.label.charAt(0)
                        : "◇"}
                    </text>

                    <text
                      x={node.x}
                      y={node.y + 43}
                      textAnchor="middle"
                      className="graph-label"
                    >
                      {node.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="graph-caption">
            <Activity size={14} />
            {selectedConnections.length} direct relationships highlighted
          </div>
        </div>

        <aside className="graph-inspector">
          <span className="demo-eyebrow">SELECTED ENTITY</span>

          <div className="inspector-icon">
            {selectedNode.type === "identity" ? (
              <Users size={22} />
            ) : (
              <Database size={22} />
            )}
          </div>

          <h4>{selectedNode.label}</h4>

          <span className="inspector-type">
            {selectedNode.type.toUpperCase()}
          </span>

          <p>{selectedNode.detail}</p>

          <div className="inspector-divider" />

          <strong>Direct connections</strong>

          {selectedConnections.map(([from, to]) => {
            const otherId =
              from === selected ? to : from;

            const other = graphNodes.find(
              (node) => node.id === otherId
            )!;

            return (
              <button
                type="button"
                className="connection-item"
                key={`${from}-${to}`}
                onClick={() => {
                  setSelected(other.id);
                  setAttempted(false);
                }}
              >
                <span
                  className={
                    other.type === "identity"
                      ? "connection-avatar"
                      : "connection-avatar resource"
                  }
                >
                  {other.type === "identity" ? (
                    <Users size={14} />
                  ) : (
                    <Database size={14} />
                  )}
                </span>

                <span>{other.label}</span>
                <ArrowUpRight size={14} />
              </button>
            );
          })}

          <div className="risk-note">
            <AlertTriangle size={15} />
            <span>
              Finance DB is marked as a sensitive sample resource.
            </span>
          </div>
        </aside>
      </div>

      <DemoValidation
        attempted={attempted}
        passed={passed}
        onValidate={() => setAttempted(true)}
        onReset={resetTest}
        success="Correct. The sample graph contains a direct relationship between Bob and Finance DB. The access relationship has been verified."
        failure="The expected relationship has not been verified yet. Select Bob, then select Finance DB from his direct connections."
      />

      <DemoDisclaimer>
        Illustrative graph data and validation rules · No real enterprise identities or live identity provider connected.
      </DemoDisclaimer>
    </div>
  );
}

/* =========================================
   ENTERPRISE SEARCH GUIDED DEMO
========================================= */

const sampleDocuments = [
  {
    id: 1,
    title: "Employee Leave Policy",
    category: "HR",
    type: "PDF",
    updated: "12 Dec 2026",
    description:
      "Guidelines for annual leave, holidays and employee absence requests.",
  },
  {
    id: 2,
    title: "Information Security Standards",
    category: "Technology",
    type: "PDF",
    updated: "08 Dec 2026",
    description:
      "Security practices, access controls and data protection standards.",
  },
  {
    id: 3,
    title: "Expense Reimbursement Process",
    category: "Finance",
    type: "DOC",
    updated: "02 Dec 2026",
    description:
      "Employee expense submission and reimbursement guidelines.",
  },
  {
    id: 4,
    title: "Code of Business Conduct",
    category: "Legal",
    type: "PDF",
    updated: "28 Nov 2026",
    description:
      "Business conduct, compliance expectations and workplace principles.",
  },
  {
    id: 5,
    title: "Remote Work Guidelines",
    category: "HR",
    type: "DOC",
    updated: "20 Nov 2026",
    description:
      "Guidance for remote work arrangements and collaboration.",
  },
  {
    id: 6,
    title: "Application Access Request",
    category: "Technology",
    type: "PDF",
    updated: "15 Nov 2026",
    description:
      "How to request access to internal applications and tools.",
  },
];

function EnterpriseSearchDemo() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [selectedDocument, setSelectedDocument] =
    useState<number | null>(null);
  const [attempted, setAttempted] = useState(false);

  const categories = [
    "All",
    "HR",
    "Technology",
    "Finance",
    "Legal",
  ];

  const results = useMemo(() => {
    const normalizedQuery = query.toLowerCase().trim();

    return sampleDocuments.filter((doc) => {
      const matchesCategory =
        category === "All" || doc.category === category;

      const text =
        `${doc.title} ${doc.description} ${doc.category}`.toLowerCase();

      return (
        matchesCategory &&
        text.includes(normalizedQuery)
      );
    });
  }, [query, category]);

  const selectedDoc = sampleDocuments.find(
    (doc) => doc.id === selectedDocument
  );

  const passed =
    query.trim().toLowerCase() === "leave policy" &&
    category === "HR" &&
    selectedDocument === 1 &&
    results.some((doc) => doc.id === 1);

  function resetTest() {
    setQuery("");
    setCategory("All");
    setSelectedDocument(null);
    setAttempted(false);
  }

  return (
    <div className="product-demo search-demo">
      <div className="demo-topbar">
        <div>
          <span className="demo-eyebrow">
            ENTERPRISE SEARCH / DISCOVERY
          </span>
          <h3>Find what you need.</h3>
          <p>
            Explore a sample enterprise content discovery experience.
          </p>
        </div>

        <span className="demo-environment">
          <i /> INTERACTIVE DEMO
        </span>
      </div>

      <DemoTask
        title="Find the Employee Leave Policy"
        description="Search for the exact phrase shown below, narrow the results to HR, and open the Employee Leave Policy document."
        expected="Employee Leave Policy appears in HR results and its document preview is displayed."
      />

      <div className="demo-instructions">
        <span>01</span>
        Search <strong>leave policy</strong>
        <span className="instruction-divider">→</span>
        <span>02</span>
        Filter <strong>HR</strong>
        <span className="instruction-divider">→</span>
        <span>03</span>
        Open <strong>Employee Leave Policy</strong>
      </div>

      <div className="search-demo-box">
        <Search size={21} />

        <input
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setSelectedDocument(null);
            setAttempted(false);
          }}
          placeholder="Search policies, documents, guidelines..."
          aria-label="Search sample documents"
        />

        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedDocument(null);
              setAttempted(false);
            }}
            aria-label="Clear search"
          >
            <X size={17} />
          </button>
        )}

        <kbd>SEARCH</kbd>
      </div>

      <div className="search-demo-toolbar">
        <div className="search-category-list">
          <Filter size={15} />

          {categories.map((item) => (
            <button
              type="button"
              key={item}
              className={
                category === item
                  ? "search-category active"
                  : "search-category"
              }
              onClick={() => {
                setCategory(item);
                setSelectedDocument(null);
                setAttempted(false);
              }}
            >
              {item}
            </button>
          ))}
        </div>

        <span>{results.length} results</span>
      </div>

      <div className="search-results-layout">
        <div className="search-results-list">
          {results.map((doc) => (
            <button
              type="button"
              key={doc.id}
              className={
                selectedDocument === doc.id
                  ? "search-result active"
                  : "search-result"
              }
              onClick={() => {
                setSelectedDocument(doc.id);
                setAttempted(false);
              }}
            >
              <span className="document-icon">
                <FileText size={19} />
              </span>

              <span className="search-result-main">
                <strong>{doc.title}</strong>
                <small>{doc.description}</small>

                <span className="document-meta">
                  <i>{doc.category}</i>
                  <i>{doc.type}</i>
                  <i>{doc.updated}</i>
                </span>
              </span>

              <ArrowUpRight size={16} />
            </button>
          ))}

          {results.length === 0 && (
            <div className="search-empty">
              <SearchCheck size={30} />
              <strong>No matching documents</strong>
              <span>
                Try another keyword or category.
              </span>
            </div>
          )}
        </div>

        <aside className="search-preview">
          {selectedDoc ? (
            <>
              <span className="demo-eyebrow">
                DOCUMENT PREVIEW
              </span>

              <div className="preview-file-icon">
                <FileCheck size={25} />
              </div>

              <span className="preview-category">
                {selectedDoc.category} / {selectedDoc.type}
              </span>

              <h4>{selectedDoc.title}</h4>
              <p>{selectedDoc.description}</p>

              <div className="preview-detail">
                <span>Last updated</span>
                <strong>{selectedDoc.updated}</strong>
              </div>

              <div className="preview-detail">
                <span>Source</span>
                <strong>Sample content library</strong>
              </div>
            </>
          ) : (
            <div className="preview-placeholder">
              <SearchCheck size={28} />
              <strong>Select a result</strong>
              <span>
                Choose a document to inspect its details.
              </span>
            </div>
          )}
        </aside>
      </div>

      <DemoValidation
        attempted={attempted}
        passed={passed}
        onValidate={() => setAttempted(true)}
        onReset={resetTest}
        success="Correct. The search returned Employee Leave Policy under HR, and you opened the matching document preview."
        failure="The expected result was not achieved. Check the search phrase, select the HR category, and open Employee Leave Policy before validating again."
      />

      <DemoDisclaimer>
        Sample documents and client-side text matching · No live SharePoint connection.
      </DemoDisclaimer>
    </div>
  );
}

/* =========================================
   CONTENT WORKFLOW GUIDED DEMO
========================================= */

interface WorkflowDocument {
  id: number;
  title: string;
  owner: string;
  category: string;
  status: "Pending" | "Approved" | "Rejected";
}

const initialWorkflowDocuments: WorkflowDocument[] = [
  {
    id: 1,
    title: "Employee Handbook",
    owner: "People Team",
    category: "HR",
    status: "Pending",
  },
  {
    id: 2,
    title: "Security Guidelines",
    owner: "IT Team",
    category: "Technology",
    status: "Pending",
  },
  {
    id: 3,
    title: "Brand Guidelines",
    owner: "Marketing",
    category: "Corporate",
    status: "Approved",
  },
  {
    id: 4,
    title: "Vendor Policy",
    owner: "Operations",
    category: "Legal",
    status: "Rejected",
  },
];

function WorkflowDemo() {
  const [documents, setDocuments] = useState(
    initialWorkflowDocuments
  );

  const [activeFilter, setActiveFilter] = useState("All");
  const [attempted, setAttempted] = useState(false);

  const counts = {
    total: documents.length,
    pending: documents.filter(
      (doc) => doc.status === "Pending"
    ).length,
    approved: documents.filter(
      (doc) => doc.status === "Approved"
    ).length,
    rejected: documents.filter(
      (doc) => doc.status === "Rejected"
    ).length,
  };

  const visible = documents.filter(
    (doc) =>
      activeFilter === "All" ||
      doc.status === activeFilter
  );

  const handbook = documents.find(
    (doc) => doc.id === 1
  );

  const passed = handbook?.status === "Approved";

  function updateStatus(
    id: number,
    status: WorkflowDocument["status"]
  ) {
    setDocuments((current) =>
      current.map((doc) =>
        doc.id === id ? { ...doc, status } : doc
      )
    );

    setAttempted(false);
  }

  function resetTest() {
    setDocuments(initialWorkflowDocuments);
    setActiveFilter("All");
    setAttempted(false);
  }

  return (
    <div className="product-demo workflow-demo">
      <div className="demo-topbar">
        <div>
          <span className="demo-eyebrow">
            CONTENT OPERATIONS / APPROVALS
          </span>
          <h3>Approval workspace</h3>
          <p>
            Manage document submissions through a sample approval lifecycle.
          </p>
        </div>

        <button
          type="button"
          className="demo-reset"
          onClick={resetTest}
        >
          <RotateCcw size={14} />
          Reset demo
        </button>
      </div>

      <DemoTask
        title="Approve the Employee Handbook"
        description="Find Employee Handbook in the document queue. It should initially be Pending. Approve it and then validate the updated status."
        expected="Employee Handbook changes from Pending to Approved."
      />

      <div className="demo-instructions">
        <span>01</span>
        Find <strong>Employee Handbook</strong>
        <span className="instruction-divider">→</span>
        <span>02</span>
        Click <strong>Approve</strong>
        <span className="instruction-divider">→</span>
        <span>03</span>
        Validate <strong>Approved</strong>
      </div>

      <div className="demo-metrics">
        <DemoMetric
          label="Documents"
          value={counts.total}
          detail="In this workspace"
          icon={FileText}
        />

        <DemoMetric
          label="Pending"
          value={counts.pending}
          detail="Awaiting review"
          icon={Clock3}
          color="orange"
        />

        <DemoMetric
          label="Approved"
          value={counts.approved}
          detail="Ready to publish"
          icon={CheckCircle2}
          color="green"
        />

        <DemoMetric
          label="Rejected"
          value={counts.rejected}
          detail="Needs revision"
          icon={AlertTriangle}
          color="purple"
        />
      </div>

      <div className="workflow-progress">
        <div className="workflow-progress-heading">
          <strong>Document lifecycle</strong>
          <span>
            {counts.approved} of {counts.total} approved
          </span>
        </div>

        <div className="workflow-progress-track">
          <span
            style={{
              width: `${
                counts.total
                  ? (counts.approved / counts.total) * 100
                  : 0
              }%`,
            }}
          />
        </div>

        <div className="workflow-stages">
          <span>
            <i className="stage-pending" /> Submitted
          </span>
          <span>
            <i className="stage-review" /> Under review
          </span>
          <span>
            <i className="stage-approved" /> Approved
          </span>
          <span>
            <i className="stage-rejected" /> Rejected
          </span>
        </div>
      </div>

      <div className="workflow-table-heading">
        <div>
          <strong>Document queue</strong>
          <small>
            Choose an action to update a document's status.
          </small>
        </div>

        <div className="workflow-filters">
          {["All", "Pending", "Approved", "Rejected"].map(
            (item) => (
              <button
                type="button"
                key={item}
                className={
                  activeFilter === item
                    ? "workflow-filter active"
                    : "workflow-filter"
                }
                onClick={() => setActiveFilter(item)}
              >
                {item}
              </button>
            )
          )}
        </div>
      </div>

      <div className="workflow-document-list">
        {visible.map((doc) => (
          <div
            className="workflow-document"
            key={doc.id}
          >
            <span className="workflow-file-icon">
              <FileText size={19} />
            </span>

            <div className="workflow-document-info">
              <strong>{doc.title}</strong>
              <small>
                {doc.owner} · {doc.category}
              </small>
            </div>

            <span
              className={`workflow-status ${doc.status.toLowerCase()}`}
            >
              <i />
              {doc.status}
            </span>

            {doc.status === "Pending" ? (
              <div className="workflow-actions">
                <button
                  type="button"
                  className="approve-action"
                  onClick={() =>
                    updateStatus(doc.id, "Approved")
                  }
                  aria-label={`Approve ${doc.title}`}
                >
                  <CheckCircle2 size={15} />
                  Approve
                </button>

                <button
                  type="button"
                  className="reject-action"
                  onClick={() =>
                    updateStatus(doc.id, "Rejected")
                  }
                  aria-label={`Reject ${doc.title}`}
                >
                  <X size={15} />
                  Reject
                </button>
              </div>
            ) : (
              <button
                type="button"
                className="workflow-undo"
                onClick={() =>
                  updateStatus(doc.id, "Pending")
                }
              >
                Reopen
              </button>
            )}
          </div>
        ))}

        {visible.length === 0 && (
          <div className="workflow-empty">
            No documents in this status.
          </div>
        )}
      </div>

      <div className="workflow-test-target">
        <span className="demo-eyebrow">
          TARGET DOCUMENT STATUS
        </span>

        <strong>Employee Handbook</strong>

        <span
          className={`workflow-status ${
            handbook?.status.toLowerCase() || "pending"
          }`}
        >
          <i />
          {handbook?.status || "Not found"}
        </span>
      </div>

      <DemoValidation
        attempted={attempted}
        passed={passed}
        onValidate={() => setAttempted(true)}
        onReset={resetTest}
        success="Correct. Employee Handbook was successfully moved from Pending to Approved in the local workflow simulation."
        failure="Employee Handbook has not reached the expected Approved state. Find the document, approve it, and validate again."
      />

      <DemoDisclaimer>
        Local workflow simulation · Status changes are not saved to SharePoint or a backend.
      </DemoDisclaimer>
    </div>
  );
}

/* =========================================
   PROJECT DEMO ROUTER
========================================= */

function ProjectDemo({
  project,
}: {
  project: Project;
}) {
  const kind = getDemoKind(project.title);

  if (kind === "policy") {
    return <PolicyGraphDemo />;
  }

  if (kind === "search") {
    return <EnterpriseSearchDemo />;
  }

  if (kind === "workflow") {
    return <WorkflowDemo />;
  }

  return (
    <div className="generic-demo">
      <Activity size={30} />
      <h3>Interactive demo coming soon</h3>
      <p>
        This project showcase is being prepared. Explore the overview and architecture in the meantime.
      </p>
    </div>
  );
}

/* =========================================
   MAIN PROJECT SHOWCASE
========================================= */

/* =========================================
   PROJECT VISUAL PREVIEWS
========================================= */

function ProjectVisualPreview({ title = "" }: { title?: string }) {
    const kind = getDemoKind(title);
  
    if (kind === "policy") {
      return (
        <div className="project-product-preview policy-product-preview">
          <div className="mock-window-bar">
            <div className="mock-window-dots"><i /><i /><i /></div>
            <span>POLICYGRAPH / ACCESS EXPLORER</span>
            <span className="mock-window-live"><i /> LIVE VIEW</span>
          </div>
          <div className="mock-policy-layout">
            <div className="mock-side-nav">
              <div className="mock-brand-icon"><Network size={17} /></div>
              <i /><i /><i /><i />
            </div>
            <div className="mock-policy-main">
              <div className="mock-preview-heading">
                <div><small>ACCESS INTELLIGENCE</small><strong>Relationship overview</strong></div>
                <span>Sample environment</span>
              </div>
              <div className="mock-policy-stats">
                <div><small>Identities</small><strong>128</strong></div>
                <div><small>Resources</small><strong>64</strong></div>
                <div><small>Relationships</small><strong>342</strong></div>
              </div>
              <div className="mock-graph">
                <svg viewBox="0 0 420 180" aria-hidden="true">
                  <g className="mock-graph-lines">
                    <path d="M65 35 L205 28 L350 45 M65 35 L205 92 M65 130 L205 92 L350 45 M65 130 L205 150 L350 135 M205 28 L205 92 L350 135" />
                  </g>
                  <g className="mock-graph-nodes">
                    <circle cx="65" cy="35" r="12" />
                    <circle cx="65" cy="130" r="12" />
                    <circle cx="205" cy="28" r="12" />
                    <circle cx="205" cy="92" r="14" />
                    <circle cx="205" cy="150" r="12" />
                    <circle cx="350" cy="45" r="14" />
                    <circle cx="350" cy="135" r="12" />
                  </g>
                  <g className="mock-graph-labels">
                    <text x="65" y="15">Alice</text>
                    <text x="65" y="158">Bob</text>
                    <text x="205" y="8">Reports</text>
                    <text x="205" y="119">Finance</text>
                    <text x="205" y="176">Users</text>
                    <text x="350" y="23">Database</text>
                    <text x="350" y="158">Policies</text>
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </div>
      );
    }
  
    if (kind === "search") {
      return (
        <div className="project-product-preview search-product-preview">
          <div className="mock-window-bar">
            <div className="mock-window-dots"><i /><i /><i /></div>
            <span>ENTERPRISE / CONTENT DISCOVERY</span>
            <span className="mock-window-live"><i /> SEARCH</span>
          </div>
          <div className="mock-search-main">
            <div className="mock-preview-heading">
              <div><small>KNOWLEDGE HUB</small><strong>Find what you need.</strong></div>
              <span>SharePoint content</span>
            </div>
            <div className="mock-search-input">
              <Search size={17} />
              <span>Search policies, pages and resources...</span>
              <kbd>⌘ K</kbd>
            </div>
            <div className="mock-search-filters">
              <span className="selected">All content</span>
              <span>Policies</span>
              <span>Pages</span>
              <span>Documents</span>
            </div>
            <div className="mock-search-results">
              <div className="mock-search-result">
                <span className="mock-file-icon"><FileText size={17} /></span>
                <div><strong>Employee Leave Policy</strong><small>HR · Policy document · Updated recently</small></div>
                <ArrowUpRight size={15} />
              </div>
              <div className="mock-search-result">
                <span className="mock-file-icon"><FileCheck size={17} /></span>
                <div><strong>Information Security Standards</strong><small>Technology · Guidelines</small></div>
                <ArrowUpRight size={15} />
              </div>
              <div className="mock-search-result">
                <span className="mock-file-icon"><Layers3 size={17} /></span>
                <div><strong>Employee Resources</strong><small>SharePoint page · HR</small></div>
                <ArrowUpRight size={15} />
              </div>
            </div>
          </div>
        </div>
      );
    }
  
    if (kind === "workflow") {
      return (
        <div className="project-product-preview workflow-product-preview">
          <div className="mock-window-bar">
            <div className="mock-window-dots"><i /><i /><i /></div>
            <span>CONTENT OPERATIONS / WORKSPACE</span>
            <span className="mock-window-live"><i /> WORKFLOW</span>
          </div>
          <div className="mock-workflow-main">
            <div className="mock-preview-heading">
              <div><small>DOCUMENT MANAGEMENT</small><strong>Approval workspace</strong></div>
              <span>Content lifecycle</span>
            </div>
            <div className="mock-workflow-stats">
              <div><small>Total documents</small><strong>24</strong></div>
              <div><small>Pending review</small><strong>08</strong></div>
              <div><small>Approved</small><strong>16</strong></div>
            </div>
            <div className="mock-workflow-table">
              <div className="mock-table-head"><span>DOCUMENT</span><span>OWNER</span><span>STATUS</span></div>
              <div><strong><FileText size={14} /> Employee Handbook</strong><span>People Team</span><em className="pending">Pending</em></div>
              <div><strong><FileText size={14} /> Security Guidelines</strong><span>IT Team</span><em className="approved">Approved</em></div>
              <div><strong><FileText size={14} /> Brand Guidelines</strong><span>Marketing</span><em className="approved">Approved</em></div>
            </div>
            <div className="mock-workflow-progress">
              <span>Approval progress</span>
              <div><i /></div>
              <strong>67%</strong>
            </div>
          </div>
        </div>
      );
    }
  
    return (
      <div className="project-product-preview generic-product-preview">
        <Code2 size={42} />
        <span>PROJECT PREVIEW</span>
      </div>
    );
  }
  
  /* =========================================
     MAIN PROJECT SHOWCASE
  ========================================= */
  
  type ProjectTab = "overview" | "demo" | "architecture";
  
  export default function ProjectShowcase({ projects }: Props) {
    const [activeCategory, setActiveCategory] = useState("All");
    const [expandedProjectId, setExpandedProjectId] = useState<string | null>(null);
    const [activeTab, setActiveTab] = useState<ProjectTab>("overview");
    const [selectedNodeId, setSelectedNodeId] = useState("");
  
    const categories = [
      "All",
      ...Array.from(
        new Set(projects.map((project) => project.category).filter(Boolean))
      ),
    ] as string[];
  
    const visibleProjects = projects.filter(
      (project) =>
        activeCategory === "All" ||
        project.category === activeCategory
    );
  
    function toggleProject(project: Project) {
      if (expandedProjectId === project._id) {
        setExpandedProjectId(null);
        return;
      }
  
      setExpandedProjectId(project._id);
      setActiveTab("overview");
      setSelectedNodeId("");
    }
  
    return (
      <>
        <div className="project-toolbar">
          <div className="project-filters" aria-label="Filter projects">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={activeCategory === category ? "project-filter active" : "project-filter"}
                onClick={() => {
                  setActiveCategory(category);
                  setExpandedProjectId(null);
                }}
                aria-pressed={activeCategory === category}
              >
                {category}
              </button>
            ))}
          </div>
          <span className="project-count">
            {visibleProjects.length} PROJECTS
          </span>
        </div>
  
        <div className="showcase-list">
          {visibleProjects.map((project, index) => {
          //  const kind = getDemoKind(project.title);
            const visual = getProjectVisual(project.title);
            const Icon = visual.icon;
            const isExpanded = expandedProjectId === project._id;
            const architecture = getProjectArchitecture(project);
  
            return (
              <motion.article
                layout
                key={project._id}
                className={`showcase-entry ${isExpanded ? "expanded" : ""}`}
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
              >
                <div className="showcase-card">
                  <button
                    type="button"
                    className="showcase-card-trigger"
                    onClick={() => toggleProject(project)}
                    aria-expanded={isExpanded}
                  >
                    <div className={`showcase-visual ${visual.className}`}>
                      <ProjectVisualPreview title={project.title} />
                      <span className="visual-label">
                        <Icon size={14} />
                        {visual.label}
                      </span>
                      <span className="visual-index">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="visual-open">
                        <ArrowUpRight size={23} />
                      </span>
                    </div>
  
                    <div className="showcase-content">
                      <div className="showcase-meta">
                        <span>{project.category || "SOFTWARE PROJECT"}</span>
                        <span className="status-label">
                          <i />
                          {project.status || "In Progress"}
                        </span>
                      </div>
  
                      <h3>{project.title}</h3>
                      <p>{project.summary || project.description}</p>
  
                      <div className="tags">
                        {project.technologies?.slice(0, 5).map((tech) => (
                          <span key={tech}>{tech}</span>
                        ))}
                        {(project.technologies?.length || 0) > 5 && (
                          <span>+{project.technologies!.length - 5}</span>
                        )}
                      </div>
  
                      <div className="showcase-footer">
                        <span>{isExpanded ? "Close project details" : "Explore project"}</span>
                        <motion.span
                          animate={{ rotate: isExpanded ? 45 : 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <ArrowUpRight size={19} />
                        </motion.span>
                      </div>
                    </div>
                  </button>
                </div>
  
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.section
                      className="project-inline-details"
                      initial={{ opacity: 0, height: 0, y: 18 }}
                      animate={{ opacity: 1, height: "auto", y: 0 }}
                      exit={{ opacity: 0, height: 0, y: 12 }}
                      transition={{ duration: 0.35, ease: "easeInOut" }}
                    >
                      <div className="inline-detail-heading">
                        <div>
                          <span className="eyebrow">PROJECT / {String(index + 1).padStart(2, "0")}</span>
                          <h2>{project.title}</h2>
                          <p>{project.summary || project.description}</p>
                        </div>
                        <span className="inline-detail-status"><i /> {project.status || "In Progress"}</span>
                      </div>
  
                      <div className="project-modal-tabs inline-project-tabs" role="tablist" aria-label={`${project.title} details`}>
                        <button
                          type="button"
                          role="tab"
                          aria-selected={activeTab === "overview"}
                          className={activeTab === "overview" ? "project-modal-tab active" : "project-modal-tab"}
                          onClick={() => setActiveTab("overview")}
                        >
                          <Layers3 size={15} /> Overview
                        </button>
                        <button
                          type="button"
                          role="tab"
                          aria-selected={activeTab === "demo"}
                          className={activeTab === "demo" ? "project-modal-tab active" : "project-modal-tab"}
                          onClick={() => setActiveTab("demo")}
                        >
                          <Activity size={15} /> Interactive Demo
                          <span className="tab-indicator">Try it</span>
                        </button>
                        <button
                          type="button"
                          role="tab"
                          aria-selected={activeTab === "architecture"}
                          className={activeTab === "architecture" ? "project-modal-tab active" : "project-modal-tab"}
                          onClick={() => {
                            setActiveTab("architecture");
                            setSelectedNodeId("");
                          }}
                        >
                          <Network size={15} /> Architecture
                        </button>
                      </div>
  
                      <AnimatePresence mode="wait">
                        {activeTab === "overview" && (
                          <motion.div
                            key={`${project._id}-overview`}
                            className="project-tab-content inline-tab-content"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            role="tabpanel"
                          >
                            <div className="inline-overview-grid">
                              <div>
                                <span className="architecture-kicker">ABOUT THIS PROJECT</span>
                                <h3>What it does</h3>
                                <p className="modal-description">
                                  {project.description || project.summary || "Project details will be added soon."}
                                </p>
                              </div>
                              <div className="inline-overview-side">
                                <span className="architecture-kicker">TECHNOLOGY STACK</span>
                                <div className="tags modal-tags">
                                  {project.technologies?.map((tech) => (
                                    <span key={tech}>{tech}</span>
                                  ))}
                                </div>
                                <div className="modal-actions">
                                  {project.githubUrl && (
                                    <a
                                      href={project.githubUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="button button-secondary"
                                    >
                                      <Code2 size={16} /> GitHub <ArrowUpRight size={15} />
                                    </a>
                                  )}
                                  {project.liveUrl && (
                                    <a
                                      href={project.liveUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="button button-primary"
                                    >
                                      View live project <ArrowUpRight size={15} />
                                    </a>
                                  )}
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        )}
  
                        {activeTab === "demo" && (
                          <motion.div
                            key={`${project._id}-demo`}
                            className="project-tab-content demo-tab-content inline-tab-content"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            role="tabpanel"
                          >
                            <ProjectDemo project={project} />
                          </motion.div>
                        )}
  
                        {activeTab === "architecture" && (
                          <motion.div
                            key={`${project._id}-architecture`}
                            className="project-tab-content architecture-content inline-tab-content"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            role="tabpanel"
                          >
                            <div className="architecture-heading">
                              <div>
                                <span className="architecture-kicker">SYSTEM DESIGN / 01</span>
                                <h3>{architecture.label}</h3>
                              </div>
                              <span className="architecture-live"><i /> SYSTEM VIEW</span>
                            </div>
  
                            <p className="architecture-intro">{architecture.description}</p>
  
                            <div className="architecture-flow">
                              {architecture.nodes.map((node, nodeIndex) => {
                                const NodeIcon = node.icon;
                                const isActive = selectedNodeId === `${project._id}-${node.id}`;
  
                                return (
                                  <div className="architecture-step" key={node.id}>
                                    <motion.button
                                      type="button"
                                      whileHover={{ y: -2 }}
                                      whileTap={{ scale: 0.99 }}
                                      className={isActive ? "architecture-node active" : "architecture-node"}
                                      onClick={() => setSelectedNodeId(isActive ? "" : `${project._id}-${node.id}`)}
                                      aria-expanded={isActive}
                                    >
                                      <span className="architecture-node-icon"><NodeIcon size={21} /></span>
                                      <span className="architecture-node-text">
                                        <strong>{node.title}</strong>
                                        <small>{node.subtitle}</small>
                                      </span>
                                      <motion.span
                                        animate={{ rotate: isActive ? 90 : 0 }}
                                        className="architecture-node-arrow"
                                      >
                                        <ArrowUpRight size={17} />
                                      </motion.span>
                                    </motion.button>
  
                                    <AnimatePresence initial={false}>
                                      {isActive && (
                                        <motion.div
                                          className="architecture-detail"
                                          initial={{ opacity: 0, height: 0, y: -5 }}
                                          animate={{ opacity: 1, height: "auto", y: 0 }}
                                          exit={{ opacity: 0, height: 0, y: -5 }}
                                          transition={{ duration: 0.25 }}
                                          style={{ overflow: "hidden" }}
                                        >
                                          <div className="architecture-detail-inner">
                                            <div className="architecture-detail-heading">
                                              <span className="architecture-detail-icon"><NodeIcon size={19} /></span>
                                              <div>
                                                <span className="architecture-kicker">
                                                  COMPONENT DETAILS / {String(nodeIndex + 1).padStart(2, "0")}
                                                </span>
                                                <h4>{node.title}</h4>
                                              </div>
                                            </div>
                                            <p>{node.description}</p>
                                            <div className="architecture-tech">
                                              {node.technologies.map((tech) => <span key={tech}>{tech}</span>)}
                                            </div>
                                          </div>
                                        </motion.div>
                                      )}
                                    </AnimatePresence>
  
                                    {nodeIndex !== architecture.nodes.length - 1 && (
                                      <div className="architecture-connector"><span /></div>
                                    )}
                                  </div>
                                );
                              })}
                            </div>
  
                            <div className="architecture-footnote">
                              <Network size={14} /> Select a component to explore its responsibility.
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.section>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>
  
        {visibleProjects.length === 0 && (
          <p className="empty-projects">No projects found in this category yet.</p>
        )}
  
        {visibleProjects.length > 0 && (
          <div className="project-scroll-cue">
            <span className="project-scroll-line" />
            <span>SCROLL TO EXPLORE</span>
            <span className="project-scroll-line" />
          </div>
        )}
      </>
    );
  }
  