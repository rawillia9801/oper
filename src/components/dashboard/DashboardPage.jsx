import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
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
import { getDashboardData } from "@/lib/dashboard/get-dashboard-data";
import { useToast } from "@/components/ui/use-toast";

const rangeOptions = ["Today", "This week", "This month", "Last 30 days", "Custom"];

export default function DashboardPage() {
  const [range, setRange] = useState("This week");
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    getDashboardData({ label: range })
      .then((data) => {
        if (active) setDashboard(data);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [range]);

  if (loading || !dashboard) {
    return (
      <div className="adoption-admin adoption-loading">
        Loading dashboard...
      </div>
    );
  }

  return (
    <div className="adoption-admin dashboard-admin">
      <DashboardSidebar />
      <main className="adoption-main dashboard-main">
        <DashboardHeader range={range} setRange={setRange} />
        {dashboard.notices.length ? (
          <div className="dashboard-notice">{dashboard.notices[0]}</div>
        ) : null}
        <KpiGrid data={dashboard} />
        <DashboardGrid data={dashboard} />
      </main>
    </div>
  );
}

function DashboardSidebar() {
  const management = [
    ["Dashboard", Home, "/dashboard"],
    ["Leads", Users, "#"],
    ["Applications", ClipboardList, "#"],
    ["Adoptions", Home, "/adoptions/ADP-2025-0042"],
    ["Puppies", PawPrint, "#"],
    ["Buyers", Users, "#"],
    ["Payments", CreditCard, "#"],
    ["Pickup / Delivery", Truck, "#"],
    ["Documents", FileText, "#"],
    ["Communications", MessageSquare, "#"],
  ];
  const settings = [
    ["Automation", Settings, "#"],
    ["Integrations", Settings, "#"],
    ["Users", Users, "#"],
    ["Reports", LineChart, "#"],
    ["Settings", Settings, "#"],
  ];

  return (
    <aside className="adoption-sidebar">
      <div>
        <div className="brand">
          <PawPrint size={31} />
          <span><strong>swva</strong>voice.com</span>
        </div>
        <SidebarSection items={management} active="Dashboard" title="Management" />
        <SidebarSection items={settings} title="Settings" />
      </div>
      <div className="business-switcher">
        <div className="business-icon"><PawPrint size={22} /></div>
        <div>
          <strong>Southwest</strong>
          <span>Puppies</span>
        </div>
        <ChevronDown size={16} />
      </div>
    </aside>
  );
}

function SidebarSection({ title, items, active }) {
  return (
    <div className="sidebar-section">
      <p>{title}</p>
      {items.map(([label, Icon, to]) => (
        <Link key={label} to={to} className={`sidebar-link ${active === label ? "active" : ""}`}>
          <Icon size={19} />
          <span>{label}</span>
        </Link>
      ))}
    </div>
  );
}

function DashboardHeader({ range, setRange }) {
  const { toast } = useToast();
  return (
    <header className="adoption-header dashboard-header">
      <div>
        <div className="title-row">
          <h1>Dashboard</h1>
        </div>
        <p className="meta-line">Overview of your Southwest Virginia Chihuahua operations</p>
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
        <button className="secondary-action" type="button" onClick={() => toast({ title: "This section is not connected yet." })}>
          <SlidersHorizontal size={16} />Customize
        </button>
      </div>
    </header>
  );
}

function KpiGrid({ data }) {
  const items = [
    ["Total Adoptions", data.kpis.totalAdoptions, Users, "blue"],
    ["Pending Adoptions", data.kpis.pendingAdoptions, CheckCircle2, "green"],
    ["New Applications", data.kpis.newApplications, ClipboardList, "purple"],
    ["Total Revenue", formatCurrency(data.kpis.totalRevenue), WalletCards, "orange"],
    ["Puppies Available", data.kpis.puppiesAvailable, PawPrint, "teal"],
  ];

  return (
    <section className="dashboard-kpis">
      {items.map(([label, value, Icon, tone]) => (
        <article className="kpi-card" key={label}>
          <div>
            <span>{label}</span>
            <strong>{value}</strong>
            <p>No comparison data</p>
          </div>
          <div className={`kpi-icon ${tone}`}><Icon size={23} /></div>
        </article>
      ))}
    </section>
  );
}

function DashboardGrid({ data }) {
  return (
    <div className="dashboard-grid">
      <ChartCard title="ADOPTIONS OVER TIME" className="dashboard-span-2" empty="No adoption activity found for this period." rows={data.charts.adoptionsOverTime} />
      <PipelineCard rows={data.charts.pipeline} />
      <ActivityCard rows={data.tables.recentActivity} />
      <StageCard rows={data.charts.adoptionsByStage} />
      <ChartCard title="REVENUE OVER TIME" className="dashboard-span-2" empty="No revenue records found for this period." rows={data.charts.revenueOverTime} />
      <TasksCard rows={data.tables.tasks} />
      <PuppyAvailabilityCard rows={data.tables.puppyAvailability} />
      <PaymentSummaryCard summary={data.summaries.payments} />
      <DocumentStatusCard summary={data.summaries.documents} />
      <CommunicationsSummaryCard summary={data.summaries.communications} />
      <PickupDeliveryCard rows={data.tables.upcomingPickupDelivery} />
      <SyncStatusCard summary={data.summaries.sync} />
    </div>
  );
}

function DashboardCard({ title, children, className = "" }) {
  return (
    <section className={`detail-card dashboard-card ${className}`}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

function ChartCard({ title, rows, empty, className }) {
  return (
    <DashboardCard title={title} className={className}>
      {rows.length ? <SimpleBars rows={rows} /> : <EmptyState text={empty} />}
    </DashboardCard>
  );
}

function PipelineCard({ rows }) {
  const total = rows.reduce((sum, row) => sum + row.count, 0);
  return (
    <DashboardCard title="ADOPTION PIPELINE">
      {rows.length ? rows.map((row) => (
        <SummaryRow key={row.label} label={row.label} value={row.count} detail={total ? `${Math.round((row.count / total) * 100)}%` : null} />
      )) : <EmptyState text="No adoption pipeline records found." />}
    </DashboardCard>
  );
}

function ActivityCard({ rows }) {
  return (
    <DashboardCard title="RECENT ACTIVITY">
      {rows.length ? rows.map((row, index) => (
        <div className="activity-row" key={`${row.title}-${index}`}>
          <span className="activity-icon"><ClipboardList size={14} /></span>
          <div><strong>{row.title}</strong><p>{row.description || "—"}</p></div>
          <time>{formatDate(row.timestamp)}</time>
        </div>
      )) : <EmptyState text="No recent activity yet." />}
      <ActionButton label="View all activity" />
    </DashboardCard>
  );
}

function StageCard({ rows }) {
  return (
    <DashboardCard title="ADOPTIONS BY STAGE">
      {rows.length ? rows.map((row) => <SummaryRow key={row.label} label={row.label} value={row.count} />) : <EmptyState text="No adoption stage records found." />}
    </DashboardCard>
  );
}

function TasksCard({ rows }) {
  return (
    <DashboardCard title="TASKS & REMINDERS">
      {rows.length ? rows.map((row, index) => (
        <div className="task-row" key={`${row.title}-${index}`}>
          <span className="task-check" />
          <strong>{row.title || "—"}</strong>
          <span>{formatDate(row.dueDate)}</span>
          <Chip value={row.priority || "—"} />
        </div>
      )) : <EmptyState text="No open tasks." />}
      <ActionButton label="View all tasks" />
    </DashboardCard>
  );
}

function PuppyAvailabilityCard({ rows }) {
  return (
    <DashboardCard title="PUPPY AVAILABILITY" className="dashboard-span-2">
      {rows.length ? (
        <DataTable headers={["Puppy", "Breed", "DOB", "Price", "Status"]} rows={rows.map((row) => [row.puppy, row.breed, formatDate(row.dob), formatCurrency(row.price), <Chip value={row.status} />])} />
      ) : <EmptyState text="No puppies found." />}
      <ActionButton label="View all puppies" />
    </DashboardCard>
  );
}

function PaymentSummaryCard({ summary }) {
  return (
    <DashboardCard title="PAYMENT SUMMARY">
      <SummaryRow label="Total Revenue" value={formatCurrency(summary.totalRevenue)} />
      <SummaryRow label="Deposits Received" value={formatCurrency(summary.depositsReceived)} />
      <SummaryRow label="Balance Remaining" value={formatCurrency(summary.balanceRemaining)} />
      <SummaryRow label="Overdue Amounts" value={formatCurrency(summary.overdueAmounts)} danger />
      <ActionButton label="View all payments" />
    </DashboardCard>
  );
}

function DocumentStatusCard({ summary }) {
  return (
    <DashboardCard title="DOCUMENT STATUS">
      <SummaryRow label="Fully Executed" value={<Chip value={summary.fullyExecuted} />} />
      <SummaryRow label="Pending Signature" value={<Chip value={summary.pendingSignature} tone="warning" />} />
      <SummaryRow label="Not Sent" value={<Chip value={summary.notSent} tone="neutral" />} />
      <SummaryRow label="Expired" value={<Chip value={summary.expired} tone="danger" />} />
      <ActionButton label="View all documents" />
    </DashboardCard>
  );
}

function CommunicationsSummaryCard({ summary }) {
  return (
    <DashboardCard title="COMMUNICATIONS SUMMARY" className="dashboard-span-2">
      <div className="communication-grid">
        <MetricBlock label="Inbound" value={summary.inbound} />
        <MetricBlock label="Outbound" value={summary.outbound} />
        <MetricBlock label="Auto Replies" value={summary.autoReplies} />
        <MetricBlock label="Opt Outs" value={summary.optOuts} />
      </div>
      <ActionButton label="View all communications" />
    </DashboardCard>
  );
}

function PickupDeliveryCard({ rows }) {
  return (
    <DashboardCard title="PICKUP / DELIVERY OVERVIEW" className="dashboard-span-2">
      {rows.length ? (
        <DataTable headers={["Buyer", "Puppy", "Date / Time", "Status", "Balance"]} rows={rows.map((row) => [row.buyer, row.puppy, formatDateTime(row.dateTime), <Chip value={row.status} />, <Chip value={row.balanceCleared ? "Yes" : "No"} />])} />
      ) : <EmptyState text="No upcoming pickups or deliveries." />}
    </DashboardCard>
  );
}

function SyncStatusCard({ summary }) {
  return (
    <DashboardCard title="SYSTEM / SYNC STATUS" className="dashboard-span-2">
      <SummaryRow label="Zoho CRM" value={<Chip value={summary.zohoCrm} tone={summary.zohoCrm === "Connected" ? "success" : "neutral"} />} />
      <SummaryRow label="Twilio Voice" value={<Chip value={summary.twilioVoice} tone="neutral" />} />
      <SummaryRow label="Portal Sync" value={<Chip value={summary.portalSync} tone="neutral" />} />
      <SummaryRow label="Website Sync" value={<Chip value={summary.websiteSync} tone="neutral" />} />
      <SummaryRow label="Last Sync" value={formatDateTime(summary.lastSyncAt)} />
    </DashboardCard>
  );
}

function DataTable({ headers, rows }) {
  return (
    <table className="dashboard-table">
      <thead><tr>{headers.map((header) => <th key={header}>{header}</th>)}</tr></thead>
      <tbody>
        {rows.map((row, index) => <tr key={index}>{row.map((cell, cellIndex) => <td key={cellIndex}>{cell || "—"}</td>)}</tr>)}
      </tbody>
    </table>
  );
}

function SimpleBars({ rows }) {
  const max = Math.max(...rows.map((row) => row.revenue || row.adoptions || row.count || 0), 1);
  return (
    <div className="simple-chart">
      {rows.slice(0, 8).map((row, index) => {
        const value = row.revenue || row.adoptions || row.count || 0;
        return (
          <div className="simple-bar-wrap" key={`${row.date || row.period || row.label}-${index}`}>
            <div className="simple-bar" style={{ height: `${Math.max(4, (value / max) * 100)}%` }} />
            <span>{row.date || row.period || row.label}</span>
          </div>
        );
      })}
    </div>
  );
}

function SummaryRow({ label, value, detail, danger }) {
  return (
    <div className="summary-row">
      <span>{label}</span>
      <strong className={danger ? "danger-text" : ""}>{value ?? "—"}</strong>
      {detail ? <em>{detail}</em> : null}
    </div>
  );
}

function MetricBlock({ label, value }) {
  return (
    <div className="metric-block">
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  );
}

function EmptyState({ text }) {
  return <div className="dashboard-empty">{text}</div>;
}

function ActionButton({ label }) {
  const { toast } = useToast();
  return (
    <button type="button" className="dashboard-link" onClick={() => toast({ title: "This section is not connected yet." })}>
      {label}
    </button>
  );
}

function Chip({ value, tone }) {
  const label = value === undefined || value === null || value === "" ? "—" : String(value);
  const inferred = tone || inferChipTone(label);
  return <span className={`status-chip ${inferred}`}>{label}</span>;
}

function inferChipTone(value) {
  const normalized = String(value).toLowerCase();
  if (["connected", "active", "yes", "low"].some((word) => normalized.includes(word))) return "success";
  if (["pending", "medium"].some((word) => normalized.includes(word))) return "warning";
  if (["expired", "high", "no"].some((word) => normalized.includes(word))) return "danger";
  return "neutral";
}

function formatCurrency(value) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(Number(value || 0));
}

function formatDate(value) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" }).format(date);
}

function formatDateTime(value) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  const datePart = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" }).format(date);
  const timePart = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit" }).format(date);
  return `${datePart} ${timePart}`;
}
