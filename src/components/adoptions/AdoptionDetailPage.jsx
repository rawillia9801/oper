import React, { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import {
  Bell,
  Building2,
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  CreditCard,
  Dog,
  Edit3,
  FileText,
  Folder,
  Home,
  MessageSquare,
  PawPrint,
  Search,
  Settings,
  ShieldCheck,
  Truck,
  User,
  Users,
  WalletCards,
} from "lucide-react";
import { getAdoptionDetail } from "@/lib/zoho/adoptions";
import { useToast } from "@/components/ui/use-toast";

const tabs = [
  ["overview", "Overview", Home],
  ["buyer", "Buyer", User],
  ["puppy", "Puppy", PawPrint],
  ["payments", "Payments", WalletCards],
  ["pickup-delivery", "Pickup / Delivery", Truck],
  ["documents", "Documents", FileText],
  ["communications", "Communications", MessageSquare],
  ["financing", "Financing", CreditCard],
  ["system", "System", Settings],
  ["notes", "Notes", ClipboardList],
];

export default function AdoptionDetailPage() {
  const { id = "ADP-2025-0042" } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const [adoption, setAdoption] = useState(null);
  const [loading, setLoading] = useState(true);
  const activeTab = searchParams.get("tab") || "overview";

  useEffect(() => {
    let active = true;
    setLoading(true);
    getAdoptionDetail(id)
      .then((detail) => {
        if (active) setAdoption(detail);
      })
      .catch(() => {
        if (active) setAdoption(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return <div className="adoption-admin adoption-loading">Loading adoption record...</div>;
  }

  if (!adoption) {
    return <div className="adoption-admin adoption-loading">Adoption record is not available.</div>;
  }

  const displayId = adoption.dealName || id;

  return (
    <div className="adoption-admin">
      <Sidebar />
      <main className="adoption-main">
        <Header adoption={adoption} displayId={displayId} />
        <nav className="adoption-tabs" aria-label="Adoption sections">
          {tabs.map(([key, label, Icon]) => (
            <button
              key={key}
              type="button"
              className={`adoption-tab ${activeTab === key ? "active" : ""}`}
              onClick={() => setSearchParams(key === "overview" ? {} : { tab: key })}
            >
              <Icon size={16} />
              {label}
            </button>
          ))}
        </nav>

        {activeTab === "overview" ? (
          <OverviewGrid adoption={adoption} />
        ) : (
          <section className="detail-card coming-soon">
            <h2>{tabs.find(([key]) => key === activeTab)?.[1] || "Section"}</h2>
            <p>This section is not connected yet.</p>
          </section>
        )}
      </main>
    </div>
  );
}

function Sidebar() {
  const management = [
    ["Dashboard", Home, "/admin/dashboard"],
    ["Leads", Users, "#"],
    ["Applications", ClipboardList, "#"],
    ["Adoptions", Home, "/adoptions/ADP-2025-0042"],
    ["Puppies", PawPrint, "/admin/puppies"],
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
    ["Reports", ClipboardList, "#"],
    ["Settings", Settings, "/admin/settings"],
  ];

  return (
    <aside className="adoption-sidebar">
      <div>
        <div className="brand">
          <PawPrint size={31} />
          <span><strong>swva</strong>voice.com</span>
        </div>
        <SidebarSection items={management} active="Adoptions" title="Management" />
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

function Header({ adoption, displayId }) {
  return (
    <header className="adoption-header">
      <div>
        <div className="breadcrumb"><span>Adoptions</span><span>/</span><strong>{displayId}</strong></div>
        <div className="title-row">
          <h1>Adoption: {displayId}</h1>
          <Chip value={adoption.adoption.status || "Active"} tone="success" />
        </div>
        <p className="meta-line">
          Created: {formatDate(adoption.createdAt || "2025-05-05")} <span>•</span> Updated: {formatDate(adoption.updatedAt || "2025-05-12")}
        </p>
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
        <button className="primary-action" type="button"><Edit3 size={16} />Edit</button>
        <button className="secondary-action" type="button">More Actions <ChevronDown size={16} /></button>
        <button className="icon-button" type="button" aria-label="Previous adoption"><ChevronLeft size={20} /></button>
        <button className="icon-button" type="button" aria-label="Next adoption"><ChevronRight size={20} /></button>
      </div>
    </header>
  );
}

function OverviewGrid({ adoption }) {
  return (
    <div className="overview-grid">
      <AdoptionSummaryCard adoption={adoption} />
      <PuppySnapshotCard adoption={adoption} />
      <PaymentSummaryCard adoption={adoption} />
      <PickupDeliveryCard adoption={adoption} />
      <BuyerInformationCard adoption={adoption} />
      <ReservationDetailsCard adoption={adoption} />
      <CommunicationsCard adoption={adoption} />
      <DocumentsCard adoption={adoption} />
      <FinancingCard adoption={adoption} />
      <SystemInformationCard adoption={adoption} />
      <DescriptionCard adoption={adoption} />
    </div>
  );
}

function AdoptionSummaryCard({ adoption }) {
  return (
    <Card title="ADOPTION SUMMARY" icon={Building2}>
      <Field label="Adoption Name" value={adoption.dealName} />
      <Field label="Buyer Name" value={adoption.buyer.name} />
      <Field label="Puppy" value={joinPuppy(adoption)} />
      <Field label="Stage" value={<Chip value={adoption.adoption.stage} tone="info" />} />
      <Field label="Status" value={<Chip value={adoption.adoption.status} />} />
      <Field label="Pipeline" value={adoption.adoption.pipeline} />
      <Field label="Type" value={adoption.adoption.type} />
      <Field label="Portal Access" value={<Chip value={booleanLabel(adoption.adoption.portalAccess, "Enabled", "Disabled")} />} />
    </Card>
  );
}

function PuppySnapshotCard({ adoption }) {
  return (
    <Card title="PUPPY SNAPSHOT" icon={Dog}>
      <div className="puppy-snapshot">
        <div className="puppy-photo">
          {adoption.puppy.imageUrl ? <img src={adoption.puppy.imageUrl} alt={adoption.puppy.name || "Puppy"} /> : <span className="puppy-illustration" aria-hidden="true" />}
        </div>
        <div className="snapshot-fields">
          <Field label="Name" value={adoption.puppy.name} />
          <Field label="Breed" value={adoption.puppy.breed} />
          <Field label="Sex" value={adoption.puppy.sex} />
          <Field label="Color" value={adoption.puppy.color} />
          <Field label="DOB" value={formatDate(adoption.puppy.dob)} />
          <Field label="Status" value={<Chip value={adoption.puppy.status} />} />
        </div>
      </div>
      <CardButton label="View Puppy Profile" />
    </Card>
  );
}

function PaymentSummaryCard({ adoption }) {
  return (
    <Card title="PAYMENT SUMMARY" icon={ShieldCheck} iconTone="green">
      <Field label="Amount (Price)" value={formatCurrency(adoption.payment.amountPrice)} strong />
      <Field label="Deposit Paid" value={formatCurrency(adoption.payment.depositPaid)} strong />
      <Field label="Admin Fee" value={formatCurrency(adoption.payment.adminFee)} strong />
      <Field label="Balance Remaining" value={formatCurrency(adoption.payment.balanceRemaining)} valueClass="success-text" strong />
      <Field label="Payment Status" value={<Chip value={adoption.payment.paymentStatus} tone="info" />} />
      <Field label="Financing Record" value={adoption.payment.financingRecordName} />
      <Field label="Expected Revenue" value={formatCurrency(adoption.payment.expectedRevenue)} strong />
      <CardButton label="View Payments" icon={WalletCards} />
    </Card>
  );
}

function PickupDeliveryCard({ adoption }) {
  const pickup = adoption.pickupDelivery;
  return (
    <Card title="PICKUP / DELIVERY SUMMARY" icon={Truck} iconTone="purple">
      <Field label="Type" value={pickup.type} strong />
      <Field label="Status" value={<Chip value={pickup.status} />} />
      <Field label="Scheduled Date / Time" value={formatDateTime(pickup.scheduledDateTime)} strong />
      <Field label="Balance Cleared" value={<Chip value={booleanLabel(pickup.balanceClearedForPickup)} />} />
      <Field label="Delivery Address Confirmed" value={<Chip value={booleanLabel(pickup.deliveryAddressConfirmed)} />} />
      <Field label="Confirmation Sent" value={<Chip value={booleanLabel(pickup.confirmationSent)} />} />
      <Field label="Reminder Sent" value={<Chip value={booleanLabel(pickup.reminderSent)} />} />
      {pickup.notes ? <p className="note-line">{pickup.notes}</p> : null}
      <CardButton label="View Pickup / Delivery" icon={Truck} />
    </Card>
  );
}

function BuyerInformationCard({ adoption }) {
  const buyer = adoption.buyer;
  return (
    <Card title="BUYER INFORMATION" icon={User}>
      <Field label="Name" value={buyer.name} />
      <Field label="Phone" value={buyer.phone} />
      <Field label="Email" value={buyer.email} link={buyer.email ? `mailto:${buyer.email}` : null} />
      <Field label="Street" value={buyer.street} />
      <Field label="City, State, Zip" value={formatCityStateZip(buyer)} />
      <Field label="Application Status" value={<Chip value={buyer.applicationStatus} tone="info" />} />
      <Field label="Portal Access" value={<Chip value={booleanLabel(buyer.portalAccess, "Enabled", "Disabled")} />} />
      <CardButton label="View Buyer Profile" icon={Users} />
    </Card>
  );
}

function ReservationDetailsCard({ adoption }) {
  return (
    <Card title="RESERVATION DETAILS" icon={Calendar}>
      <Field label="Pick Date" value={formatDate(adoption.adoption.pickDate)} />
      <Field label="Closing Date" value={formatDate(adoption.adoption.closingDate)} />
      <Field label="Next Step" value={adoption.adoption.nextStep} strong />
      <Field label="Description" value={shortDescription(adoption.adoption.description)} multiline />
    </Card>
  );
}

function CommunicationsCard({ adoption }) {
  const comms = adoption.communications;
  return (
    <Card title="PORTAL / COMMUNICATIONS" icon={MessageSquare}>
      <Field label="Auto Responders Enabled" value={<Chip value={booleanLabel(comms.autoRespondersEnabled)} />} />
      <Field label="Conversation Team Assigned" value={comms.conversationTeamAssigned} strong />
      <Field label="SMS Message Opt Out" value={booleanLabel(comms.smsOptOut)} />
      <Field label="Last Replied (Smooth)" value={formatDate(comms.lastRepliedAt)} />
      <Field label="Last Sent (Smooth)" value={formatDate(comms.lastSentAt)} />
      <Field label="Inbound Messages" value={comms.inboundCount} />
      <Field label="Outbound Messages" value={comms.outboundCount} />
      <CardButton label="View Communications" icon={MessageSquare} />
    </Card>
  );
}

function DocumentsCard({ adoption }) {
  const docs = adoption.documents || [];
  return (
    <Card title="DOCUMENTS" icon={Folder}>
      {docs.length ? docs.map((doc) => (
        <Field key={doc.label} label={doc.label} value={<Chip value={doc.status} />} />
      )) : <p className="empty-state">No documents found</p>}
      <CardButton label="View Documents" icon={FileText} />
    </Card>
  );
}

function FinancingCard({ adoption }) {
  return (
    <Card title="FINANCING / CREDIT DETAILS" icon={Building2} className="span-2 compact-card">
      <div className="two-column-fields">
        <div>
          <Field label="Financing Record" value={adoption.payment.financingRecordName} />
          <Field label="Credit ID" value={adoption.credit.creditId} />
          <Field label="Business Credit ID" value={adoption.credit.businessCreditId} />
          <Field label="Business Name" value={adoption.credit.businessName} />
        </div>
        <div>
          <Field label="Employer Identification" value={adoption.credit.employerIdentification} />
          <Field label="SSN" value={adoption.credit.ssnLast4 ? `••••••-${adoption.credit.ssnLast4}` : null} />
          <Field label="Social Lead ID" value={adoption.credit.socialLeadId} />
        </div>
      </div>
    </Card>
  );
}

function SystemInformationCard({ adoption }) {
  const system = adoption.system;
  return (
    <Card title="SYSTEM INFORMATION" icon={Settings} className="span-2 compact-card">
      <div className="system-grid">
        <div>
          <Field label="Adoption Owner" value={adoption.ownerName} />
          <Field label="Created By" value={system.createdBy} />
        </div>
        <div>
          <Field label="Modified By" value={system.modifiedBy} />
          <Field label="Connected To" value={formatConnectedTo(system)} link={system.connectedToId ? "#" : null} />
        </div>
        <div>
          <Field label="Zoho Record ID" value={system.zohoRecordId} />
          <Field label="Last Sync" value={formatDateTime(system.lastSyncAt)} />
          <Field label="Sync Status" value={<Chip value={system.syncStatus || "Not connected"} />} />
        </div>
      </div>
    </Card>
  );
}

function DescriptionCard({ adoption }) {
  return (
    <Card title="DESCRIPTION / NOTES" icon={FileText} className="span-4 notes-card">
      <p>{adoption.adoption.description || "—"}</p>
    </Card>
  );
}

function Card({ title, icon: Icon, iconTone = "blue", className = "", children }) {
  return (
    <section className={`detail-card ${className}`}>
      <h2><Icon className={`card-icon ${iconTone}`} size={19} />{title}</h2>
      {children}
    </section>
  );
}

function Field({ label, value, strong = false, multiline = false, link = null, valueClass = "" }) {
  const content = value === undefined || value === null || value === "" ? "—" : value;
  const className = `field-value ${strong ? "strong" : ""} ${multiline ? "multiline" : ""} ${valueClass}`;
  return (
    <div className="field-row">
      <span className="field-label">{label}</span>
      {link ? <a className={className} href={link}>{content}</a> : <span className={className}>{content}</span>}
    </div>
  );
}

function Chip({ value, tone }) {
  const label = value || "—";
  const chipTone = tone || inferChipTone(label);
  return <span className={`status-chip ${chipTone}`}>{label}</span>;
}

function CardButton({ label, icon: Icon = ClipboardList }) {
  const { toast } = useToast();
  return (
    <button
      type="button"
      className="card-button"
      onClick={() => toast({ title: "This section is not connected yet." })}
    >
      <Icon size={15} />
      {label}
    </button>
  );
}

function formatCurrency(value) {
  if (value === undefined || value === null || value === "") return "—";
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(Number(value));
}

function formatDate(value) {
  if (!value) return "—";
  const date = parseDisplayDate(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" }).format(date);
}

function formatDateTime(value) {
  if (!value) return "—";
  const date = parseDisplayDate(value);
  if (Number.isNaN(date.getTime())) return value;
  const datePart = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" }).format(date);
  const timePart = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit" }).format(date);
  return `${datePart} ${timePart}`;
}

function parseDisplayDate(value) {
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    const [year, month, day] = value.split("-").map(Number);
    return new Date(year, month - 1, day);
  }
  return new Date(value);
}

function booleanLabel(value, yes = "Yes", no = "No") {
  if (value === null || value === undefined) return "—";
  return value ? yes : no;
}

function inferChipTone(value) {
  const normalized = String(value).toLowerCase();
  if (["active", "enabled", "yes", "synced", "paid", "confirmed", "approved", "reserved", "signed", "uploaded"].some((word) => normalized.includes(word))) return "success";
  if (["scheduled", "pending", "deposit", "partial", "not sent"].some((word) => normalized.includes(word))) return "warning";
  if (["no", "overdue", "missing", "disabled", "not cleared"].some((word) => normalized.includes(word))) return "danger";
  if (["adoption", "approved"].some((word) => normalized.includes(word))) return "info";
  return "neutral";
}

function joinPuppy(adoption) {
  const breed = adoption.puppy.breed;
  const name = adoption.puppy.name;
  if (breed && name) return `${breed} – ${name}`;
  return name || breed || null;
}

function shortDescription(description) {
  if (!description) return null;
  if (description.length <= 34) return description;
  return description.split(". ").slice(0, 2).join(". ");
}

function formatCityStateZip(buyer) {
  const cityState = [buyer.city, buyer.state].filter(Boolean).join(", ");
  return [cityState, buyer.zipCode].filter(Boolean).join(" ") || null;
}

function formatConnectedTo(system) {
  if (!system.connectedToId && !system.connectedToName) return null;
  return system.connectedToName ? `${system.connectedToId || ""} (${system.connectedToName})`.trim() : system.connectedToId;
}
