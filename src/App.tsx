import { useEffect, useMemo, useState } from "react";
import {
  Bell,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  CreditCard,
  FileText,
  Home,
  LineChart,
  MessageSquare,
  PawPrint,
  Search,
  Settings,
  SlidersHorizontal,
  Truck,
  Users,
  WalletCards,
} from "lucide-react";
import { getDashboardData } from "./lib/dashboard/get-dashboard-data";
import { emptyDashboardData } from "./lib/dashboard/metrics";
import type { ActivityRow, DashboardData, PickupDeliveryRow, PuppyAvailabilityRow, TaskRow } from "./lib/dashboard/types";
import { formatCurrency, formatDate, formatDateTime, formatRelativeTime } from "./lib/format";

const rangeOptions = ["Today", "This week", "This month", "Last 30 days", "Custom"];

type Toast = {
  id: number;
  message: string;
};

export default function App() {
  const [range, setRange] = useState("This week");
  const [dashboard, setDashboard] = useState<DashboardData>(emptyDashboardData);
  const [loading, setLoading] = useState(true);
  const [toasts, setToasts] = useState<Toast[]>([]);

  const dateRange = useMemo(() => makeDateRange(range), [range]);

  useEffect(() => {
    if (window.location.pathname === "/") {
      window.history.replaceState(null, "", "/dashboard");
    }
  }, []);

  useEffect(() => {
    let active = true;
    setLoading(true);
    getDashboardData(dateRange)
      .then((data) => {
        if (active) setDashboard(data);
      })
      .catch(() => {
        if (active) {
          setDashboard({
            ...emptyDashboardData,
            dateRange,
            notices: ["Zoho CRM is not connected. Dashboard data will appear after integration is configured."],
          });
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [dateRange]);

  function showToast(message = "This section is not connected yet.") {
    const toast = { id: Date.now(), message };
    setToasts((current) => [...current, toast]);
    window.setTimeout(() => {
      setToasts((current) => current.filter((item) => item.id !== toast.id));
    }, 2800);
  }

  return (
    <div className="admin-shell">
      <Sidebar active="Dashboard" />
      <main className="admin-main">
        <Header range={range} setRange={setRange} showToast={showToast} />
        {dashboard.notices.length ? <Notice message={dashboard.notices[0]} /> : null}
        <KpiGrid data={dashboard} loading={loading} />
        <DashboardGrid data={dashboard} showToast={showToast} />
      </main>
      <div className="toast-region" aria-live="polite">
        {toasts.map((toast) => (
          <div className="toast" key={toast.id}>{toast.message}</div>
        ))}
      </div>
    </div>
  );
}

function Sidebar({ active }: { active: string }) {
  const management = [
    ["Dashboard", Home, "/dashboard"],
    ["Leads", Users, "#"],
    ["Applications", ClipboardList, "#"],
    ["Adoptions", Home, "#"],
    ["Puppies", PawPrint, "#"],
    ["Buyers", Users, "#"],
    ["Payments", CreditCard, "#"],
    ["Pickup / Delivery", Truck, "#"],
    ["Documents", FileText, "#"],
    ["Communications", MessageSquare, "#"],
  ] as const;
  const settings = [
    ["Automation", Settings, "#"],
    ["Integrations", Settings, "#"],
    ["Users", Users, "#"],
    ["Reports", LineChart, "#"],
    ["Settings", Settings, "#"],
  ] as const;

  return (
    <aside className="sidebar">
      <div>
        <div className="brand">
          <PawPrint size={30} />
          <span><strong>swva</strong>voice.com</span>
        </div>
        <SidebarSection title="Management" items={management} active={active} />
        <SidebarSection title="Settings" items={settings} active={active} />
      </div>
      <div className="business-card">
        <div className="business-icon"><PawPrint size={21} /></div>
        <div>
          <strong>Southwest</strong>
          <span>Puppies</span>
        </div>
        <ChevronDown size={16} />
      </div>
    </aside>
  );
}

function SidebarSection({
  title,
  items,
  active,
}: {
  title: string;
  items: readonly (readonly [string, typeof Home, string])[];
  active: string;
}) {
  return (
    <nav className="sidebar-section" aria-label={title}>
      <p>{title}</p>
      {items.map(([label, Icon, href]) => (
        <a
          key={label}
          className={`sidebar-link ${active === label ? "active" : ""}`}
          href={href}
          onClick={(event) => {
            if (href === "#") event.preventDefault();
          }}
        >
          <Icon size={19} />
          <span>{label}</span>
        </a>
      ))}
    </nav>
  );
}

function Header({
  range,
  setRange,
  showToast,
}: {
  range: string;
  setRange: (range: string) => void;
  showToast: (message?: string) => void;
}) {
  return (
    <header className="page-header">
      <div className="page-title">
        <h1>Dashboard</h1>
        <p>Overview of your Southwest Virginia Chihuahua operations</p>
      </div>
      <div className="header-actions">
        <label className="search-box">
          <Search size={17} />
          <input placeholder="Search..." />
        </label>
        <button className="icon-button notification" type="button" aria-label="Notifications">
          <Bell size={19} />
          <span>3</span>
        </button>
        <div className="admin-user">
          <div className="avatar">SJ</div>
          <div><strong>Sarah Johnson</strong><span>Admin</span></div>
          <ChevronDown size={16} />
        </div>
        <label className="range-select">
          <Calendar size={16} />
          <select value={range} onChange={(event) => setRange(event.target.value)}>
            {rangeOptions.map((option) => <option key={option}>{option}</option>)}
          </select>
          <ChevronDown size={14} />
        </label>
        <button className="secondary-action" type="button" onClick={() => showToast()}>
          <SlidersHorizontal size={16} />
          Customize
        </button>
      </div>
    </header>
  );
}

function Notice({ message }: { message: string }) {
  return <div className="notice">{message}</div>;
}

function KpiGrid({ data, loading }: { data: DashboardData; loading: boolean }) {
  const items = [
    ["Total Adoptions", data.kpis.totalAdoptions, Users, "blue"],
    ["Pending Adoptions", data.kpis.pendingAdoptions, CheckCircle2, "green"],
    ["New Applications", data.kpis.newApplications, ClipboardList, "purple"],
    ["Total Revenue", formatCurrency(data.kpis.totalRevenue), WalletCards, "orange"],
    ["Puppies Available", data.kpis.puppiesAvailable, PawPrint, "teal"],
  ] as const;

  return (
    <section className="kpi-grid" aria-label="Dashboard metrics">
      {items.map(([label, value, Icon, tone]) => (
        <article className="kpi-card" key={label}>
          <div>
            <span>{label}</span>
            <strong>{loading ? "—" : value}</strong>
            <p>No comparison data</p>
          </div>
          <div className={`kpi-icon ${tone}`}><Icon size={23} /></div>
        </article>
      ))}
    </section>
  );
}

function DashboardGrid({ data, showToast }: { data: DashboardData; showToast: (message?: string) => void }) {
  return (
    <div className="dashboard-grid">
      <AdoptionsOverTimeCard data={data} />
      <PipelineCard rows={data.charts.pipeline} />
      <RecentActivityCard rows={data.tables.recentActivity} showToast={showToast} />
      <StageCard rows={data.charts.adoptionsByStage} />
      <RevenueCard rows={data.charts.revenueOverTime} />
      <TasksCard rows={data.tables.tasks} showToast={showToast} />
      <PuppyAvailabilityCard rows={data.tables.puppyAvailability} showToast={showToast} />
      <PaymentSummaryCard summary={data.summaries.payments} showToast={showToast} />
      <DocumentStatusCard summary={data.summaries.documents} showToast={showToast} />
      <CommunicationsSummaryCard summary={data.summaries.communications} showToast={showToast} />
      <PickupDeliveryCard rows={data.tables.upcomingPickupDelivery} />
      <SyncStatusCard summary={data.summaries.sync} />
    </div>
  );
}

function DashboardCard({
  title,
  children,
  className = "",
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={`dashboard-card ${className}`}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

function AdoptionsOverTimeCard({ data }: { data: DashboardData }) {
  return (
    <DashboardCard title="ADOPTIONS OVER TIME" className="span-3">
      {data.charts.adoptionsOverTime.length ? (
        <LineChartView rows={data.charts.adoptionsOverTime} />
      ) : (
        <EmptyState text="No adoption activity found for this period." />
      )}
    </DashboardCard>
  );
}

function RevenueCard({ rows }: { rows: DashboardData["charts"]["revenueOverTime"] }) {
  return (
    <DashboardCard title="REVENUE OVER TIME" className="span-3">
      {rows.length ? <BarChart rows={rows} /> : <EmptyState text="No revenue records found for this period." />}
    </DashboardCard>
  );
}

function PipelineCard({ rows }: { rows: DashboardData["charts"]["pipeline"] }) {
  return (
    <DashboardCard title="ADOPTION PIPELINE" className="span-2">
      {rows.length ? (
        <div className="pipeline-list">
          {rows.map((row) => (
            <SummaryRow key={row.label} label={row.label} value={row.count} detail={row.percent !== undefined ? `${row.percent}%` : undefined} />
          ))}
        </div>
      ) : (
        <EmptyState text="No adoption pipeline records found." />
      )}
    </DashboardCard>
  );
}

function RecentActivityCard({
  rows,
  showToast,
}: {
  rows: ActivityRow[];
  showToast: (message?: string) => void;
}) {
  return (
    <DashboardCard title="RECENT ACTIVITY" className="span-2">
      {rows.length ? rows.map((row, index) => (
        <div className="activity-row" key={`${row.title}-${row.timestamp}-${index}`}>
          <span className="activity-icon"><ClipboardList size={14} /></span>
          <div><strong>{row.title || "—"}</strong><p>{row.description || "—"}</p></div>
          <time>{formatRelativeTime(row.timestamp)}</time>
        </div>
      )) : <EmptyState text="No recent activity yet." />}
      <ActionButton label="View all activity" onClick={showToast} />
    </DashboardCard>
  );
}

function StageCard({ rows }: { rows: DashboardData["charts"]["adoptionsByStage"] }) {
  return (
    <DashboardCard title="ADOPTIONS BY STAGE" className="span-2">
      {rows.length ? (
        <div className="stage-list">
          {rows.map((row) => <SummaryRow key={row.label} label={row.label} value={row.count} />)}
        </div>
      ) : (
        <EmptyState text="No adoption stage records found." />
      )}
    </DashboardCard>
  );
}

function TasksCard({ rows, showToast }: { rows: TaskRow[]; showToast: (message?: string) => void }) {
  return (
    <DashboardCard title="TASKS & REMINDERS" className="span-2">
      {rows.length ? rows.map((row, index) => (
        <div className="task-row" key={`${row.title}-${index}`}>
          <span className="task-check" />
          <strong>{row.title || "—"}</strong>
          <span>{formatDate(row.dueDate)}</span>
          <Chip value={row.priority} />
        </div>
      )) : <EmptyState text="No open tasks." />}
      <ActionButton label="View all tasks" onClick={showToast} />
    </DashboardCard>
  );
}

function PuppyAvailabilityCard({
  rows,
  showToast,
}: {
  rows: PuppyAvailabilityRow[];
  showToast: (message?: string) => void;
}) {
  return (
    <DashboardCard title="PUPPY AVAILABILITY" className="span-3">
      {rows.length ? (
        <DataTable headers={["Puppy", "Breed", "DOB", "Price", "Status"]} rows={rows.map((row) => [
          row.puppy,
          row.breed,
          formatDate(row.dob),
          formatCurrency(row.price),
          <Chip value={row.status} />,
        ])} />
      ) : <EmptyState text="No puppies found." />}
      <ActionButton label="View all puppies" onClick={showToast} />
    </DashboardCard>
  );
}

function PaymentSummaryCard({
  summary,
  showToast,
}: {
  summary: DashboardData["summaries"]["payments"];
  showToast: (message?: string) => void;
}) {
  return (
    <DashboardCard title="PAYMENT SUMMARY">
      <SummaryRow label="Total Revenue" value={formatCurrency(summary.totalRevenue)} />
      <SummaryRow label="Deposits Received" value={formatCurrency(summary.depositsReceived)} />
      <SummaryRow label="Balance Remaining" value={formatCurrency(summary.balanceRemaining)} />
      <SummaryRow label="Overdue Amounts" value={formatCurrency(summary.overdueAmounts)} danger />
      <ActionButton label="View all payments" onClick={showToast} />
    </DashboardCard>
  );
}

function DocumentStatusCard({
  summary,
  showToast,
}: {
  summary: DashboardData["summaries"]["documents"];
  showToast: (message?: string) => void;
}) {
  return (
    <DashboardCard title="DOCUMENT STATUS">
      <SummaryRow label="Fully Executed" value={<Chip value={summary.fullyExecuted} tone="success" />} />
      <SummaryRow label="Pending Signature" value={<Chip value={summary.pendingSignature} tone="warning" />} />
      <SummaryRow label="Not Sent" value={<Chip value={summary.notSent} tone="neutral" />} />
      <SummaryRow label="Expired" value={<Chip value={summary.expired} tone="danger" />} />
      <ActionButton label="View all documents" onClick={showToast} />
    </DashboardCard>
  );
}

function CommunicationsSummaryCard({
  summary,
  showToast,
}: {
  summary: DashboardData["summaries"]["communications"];
  showToast: (message?: string) => void;
}) {
  return (
    <DashboardCard title="COMMUNICATIONS SUMMARY" className="span-3">
      <div className="communication-grid">
        <MetricBlock label="Inbound" value={summary.inbound} />
        <MetricBlock label="Outbound" value={summary.outbound} />
        <MetricBlock label="Auto Replies" value={summary.autoReplies} />
        <MetricBlock label="Opt Outs" value={summary.optOuts} />
      </div>
      <ActionButton label="View all communications" onClick={showToast} />
    </DashboardCard>
  );
}

function PickupDeliveryCard({ rows }: { rows: PickupDeliveryRow[] }) {
  return (
    <DashboardCard title="PICKUP / DELIVERY OVERVIEW" className="span-3">
      {rows.length ? (
        <DataTable headers={["Buyer", "Puppy", "Date / Time", "Status", "Balance Cleared"]} rows={rows.map((row) => [
          row.buyer,
          row.puppy,
          formatDateTime(row.dateTime),
          <Chip value={row.status} />,
          <Chip value={row.balanceCleared === null ? null : row.balanceCleared ? "Yes" : "No"} />,
        ])} />
      ) : <EmptyState text="No upcoming pickups or deliveries." />}
    </DashboardCard>
  );
}

function SyncStatusCard({ summary }: { summary: DashboardData["summaries"]["sync"] }) {
  return (
    <DashboardCard title="SYSTEM / SYNC STATUS" className="span-3">
      <SummaryRow label="Zoho CRM" value={<Chip value={summary.zohoCrm} />} />
      <SummaryRow label="Twilio Voice" value={<Chip value={summary.twilioVoice} tone="neutral" />} />
      <SummaryRow label="Portal Sync" value={<Chip value={summary.portalSync} tone="neutral" />} />
      <SummaryRow label="Website Sync" value={<Chip value={summary.websiteSync} tone="neutral" />} />
      <SummaryRow label="Last Sync" value={formatDateTime(summary.lastSyncAt)} />
    </DashboardCard>
  );
}

function LineChartView({ rows }: { rows: DashboardData["charts"]["adoptionsOverTime"] }) {
  const max = Math.max(...rows.map((row) => Math.max(row.adoptions, row.applications)), 1);
  return (
    <div className="line-chart" role="img" aria-label="Adoptions and applications over time">
      <div className="legend"><span className="dot blue" />Adoptions <span className="dot green" />Applications</div>
      <div className="chart-grid">
        {rows.slice(0, 8).map((row) => (
          <div className="line-point" key={row.date}>
            <span className="point blue" style={{ bottom: `${(row.adoptions / max) * 100}%` }} />
            <span className="point green" style={{ bottom: `${(row.applications / max) * 100}%` }} />
            <em>{formatShortDate(row.date)}</em>
          </div>
        ))}
      </div>
    </div>
  );
}

function BarChart({ rows }: { rows: DashboardData["charts"]["revenueOverTime"] }) {
  const max = Math.max(...rows.map((row) => row.revenue), 1);
  return (
    <div className="bar-chart">
      {rows.slice(0, 8).map((row) => (
        <div className="bar-wrap" key={row.period}>
          <div className="bar" style={{ height: `${Math.max(4, (row.revenue / max) * 100)}%` }} />
          <span>{formatShortDate(row.period)}</span>
        </div>
      ))}
    </div>
  );
}

function DataTable({ headers, rows }: { headers: string[]; rows: React.ReactNode[][] }) {
  return (
    <div className="table-wrap">
      <table>
        <thead><tr>{headers.map((header) => <th key={header}>{header}</th>)}</tr></thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>{row.map((cell, cellIndex) => <td key={cellIndex}>{cell || "—"}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function SummaryRow({
  label,
  value,
  detail,
  danger = false,
}: {
  label: string;
  value: React.ReactNode;
  detail?: string;
  danger?: boolean;
}) {
  return (
    <div className="summary-row">
      <span>{label}</span>
      <strong className={danger ? "danger-text" : ""}>{value}</strong>
      {detail ? <em>{detail}</em> : null}
    </div>
  );
}

function MetricBlock({ label, value }: { label: string; value: number }) {
  return (
    <div className="metric-block">
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  );
}

function ActionButton({ label, onClick }: { label: string; onClick: (message?: string) => void }) {
  return (
    <button type="button" className="dashboard-link" onClick={() => onClick()}>
      {label}
    </button>
  );
}

function EmptyState({ text }: { text: string }) {
  return <div className="empty-state">{text}</div>;
}

function Chip({ value, tone }: { value: string | number | null | undefined; tone?: string }) {
  const label = value === undefined || value === null || value === "" ? "—" : String(value);
  return <span className={`status-chip ${tone ?? inferChipTone(label)}`}>{label}</span>;
}

function inferChipTone(value: string) {
  const normalized = value.toLowerCase();
  if (["connected", "active", "yes", "low", "executed", "signed", "completed", "available"].some((word) => normalized.includes(word))) return "success";
  if (["pending", "medium", "scheduled", "deposit", "not checked"].some((word) => normalized.includes(word))) return "warning";
  if (["expired", "high", "no", "not connected", "overdue"].some((word) => normalized.includes(word))) return "danger";
  return "neutral";
}

function makeDateRange(label: string): DashboardData["dateRange"] {
  const now = new Date();
  const start = new Date(now);
  const end = new Date(now);

  if (label === "Today") {
    return { label, from: toDateInput(now), to: toDateInput(now) };
  }

  if (label === "This week") {
    const day = now.getDay();
    start.setDate(now.getDate() - day);
    end.setDate(start.getDate() + 6);
    return { label, from: toDateInput(start), to: toDateInput(end) };
  }

  if (label === "This month") {
    start.setDate(1);
    end.setMonth(now.getMonth() + 1, 0);
    return { label, from: toDateInput(start), to: toDateInput(end) };
  }

  if (label === "Last 30 days") {
    start.setDate(now.getDate() - 29);
    return { label, from: toDateInput(start), to: toDateInput(now) };
  }

  return { label, from: null, to: null };
}

function toDateInput(date: Date) {
  return date.toISOString().slice(0, 10);
}

function formatShortDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" }).format(date);
}
