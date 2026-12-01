import React, { useState } from 'react';
import { MODULE_FAMILY, ROLE_MATRIX, SKU_CATALOG } from '../data/initialData';
import {
  AppView,
  AuditLogEntry,
  Invoice,
  Lead,
  Opportunity,
  Quote,
  RevenueEntry,
  RoleTier,
  SalesOrder,
  WorkspaceTab,
} from '../types/dex';

interface WebsitePagesProps {
  view: Exclude<AppView, 'home' | 'workspace'>;
  lead: Lead;
  opportunity: Opportunity;
  quote: Quote;
  order: SalesOrder;
  invoice: Invoice;
  revenueEntries: RevenueEntry[];
  auditLogs: AuditLogEntry[];
  onNavigateView: (view: AppView) => void;
  onNavigateHomeSection: (sectionId: string) => void;
  onOpenWorkspaceTab: (tab: WorkspaceTab) => void;
  onOpenDemo: (planName?: string) => void;
  onPreviewPdf: (quote: Quote) => void;
  onTestRoleInWorkspace: (role: RoleTier) => void;
}

const SUBPAGE_TABS: { view: AppView; label: string }[] = [
  { view: 'home', label: 'Overview' },
  { view: 'modules-page', label: 'Modules & SKUs' },
  { view: 'sales-path-page', label: '6-Stage Sales Path' },
  { view: 'governance-page', label: '7-Role Governance' },
  { view: 'pricing-page', label: 'Plans & ROI Calculator' },
  { view: 'about-page', label: 'About Colakin' },
];

export const WebsitePages: React.FC<WebsitePagesProps> = ({
  view,
  lead,
  opportunity,
  quote,
  order,
  invoice,
  revenueEntries,
  auditLogs,
  onNavigateView,
  onOpenWorkspaceTab,
  onOpenDemo,
  onPreviewPdf,
  onTestRoleInWorkspace,
}) => {
  return (
    <div className="flex flex-col">
      {/* Persistent Website Sub-Navigation Strip */}
      <div className="bg-light-surface-container-lowest border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {SUBPAGE_TABS.map((item) => {
              const active = item.view === view;
              return (
                <button
                  key={item.view}
                  type="button"
                  onClick={() => onNavigateView(item.view)}
                  className={`px-3.5 py-1.5 rounded-full font-label text-xs sm:text-label-sm transition-colors cursor-pointer ${
                    active
                      ? 'bg-light-primary text-light-on-primary shadow-sm'
                      : 'bg-light-surface text-light-on-surface-variant border border-light-outline-variant hover:border-light-primary hover:text-light-primary'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => onOpenWorkspaceTab('leads')}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-blue-soft text-light-primary font-label text-xs font-semibold hover:bg-light-primary hover:text-light-on-primary transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[15px]">interactive_space</span>
            <span>Launch Live CRM Sandbox</span>
          </button>
        </div>
      </div>

      {view === 'modules-page' && (
        <ModulesDetailPage
          quote={quote}
          onOpenWorkspaceTab={onOpenWorkspaceTab}
          onPreviewPdf={onPreviewPdf}
          onOpenDemo={onOpenDemo}
        />
      )}

      {view === 'sales-path-page' && (
        <SalesPathDetailPage
          lead={lead}
          opportunity={opportunity}
          quote={quote}
          order={order}
          invoice={invoice}
          revenueEntries={revenueEntries}
          onOpenWorkspaceTab={onOpenWorkspaceTab}
          onPreviewPdf={onPreviewPdf}
        />
      )}

      {view === 'governance-page' && (
        <GovernanceDetailPage
          auditLogs={auditLogs}
          onTestRoleInWorkspace={onTestRoleInWorkspace}
          onOpenWorkspaceTab={onOpenWorkspaceTab}
        />
      )}

      {view === 'pricing-page' && (
        <PricingDetailPage onOpenDemo={onOpenDemo} onOpenWorkspaceTab={onOpenWorkspaceTab} />
      )}

      {view === 'about-page' && (
        <AboutColakinPage onOpenDemo={onOpenDemo} onOpenWorkspaceTab={onOpenWorkspaceTab} />
      )}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 1. MODULES & PRODUCT ARCHITECTURE PAGE                                     */
/* -------------------------------------------------------------------------- */
const ModulesDetailPage: React.FC<{
  quote: Quote;
  onOpenWorkspaceTab: (tab: WorkspaceTab) => void;
  onPreviewPdf: (quote: Quote) => void;
  onOpenDemo: (planName?: string) => void;
}> = ({ quote, onOpenWorkspaceTab, onPreviewPdf, onOpenDemo }) => {
  const [selectedModId, setSelectedModId] = useState(MODULE_FAMILY[0].id);
  const [skuQtys, setSkuQtys] = useState<Record<string, number>>({
    'DEX-CORE-12M': 1,
    'DEX-MIG-ONB': 1,
    'DEX-PTR-COLLAB': 0,
    'DEX-BRAND-ENT': 0,
  });
  const [discountPct, setDiscountPct] = useState(10);
  const [domainInput, setDomainInput] = useState('apexfinancial.com');

  const activeMod = MODULE_FAMILY.find((m) => m.id === selectedModId) ?? MODULE_FAMILY[0];

  const grossTotal = SKU_CATALOG.reduce(
    (sum, sku) => sum + sku.unitPrice * (skuQtys[sku.sku] ?? 0),
    0,
  );
  const netTotal = Math.round(grossTotal * (1 - discountPct / 100));

  const KNOWN_DOMAINS = ['apexfinancial.com', 'acrocorp.io', 'ampersand.global', 'meridianfreight.co'];
  const normalizedDomain = domainInput.trim().toLowerCase();
  const isDuplicateDomain = KNOWN_DOMAINS.includes(normalizedDomain);

  return (
    <>
      <section className="colakin-dot-grid colakin-hero-glow border-b border-light-outline-variant py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-col gap-6">
          <div className="max-w-3xl">
            <span className="font-label text-label-sm text-light-primary uppercase">
              Product Architecture • FR-LD / FR-OR / FR-OP / FR-QT / FR-OD / FR-IN / FR-AN
            </span>
            <h1 className="font-display text-display-md-mobile md:text-display-lg text-light-on-surface mt-2">
              The <span className="colakin-gradient-text">DeX Sales</span> Module Family
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant mt-3">
              Every module operates on a shared relational schema so organisations, contacts, line
              items, and financial numbers remain synchronized without re-keying or drift.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
            {MODULE_FAMILY.map((mod) => {
              const active = mod.id === selectedModId;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => setSelectedModId(mod.id)}
                  className={`text-left p-4 rounded-xl border transition-all cursor-pointer ${
                    active
                      ? 'bg-light-primary text-light-on-primary border-light-primary shadow-md'
                      : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:border-light-primary'
                  }`}
                >
                  <span
                    className={`font-mono text-xs ${
                      active ? 'text-light-inverse-primary' : 'text-light-primary'
                    }`}
                  >
                    {mod.code}
                  </span>
                  <h2 className="font-headline text-headline-sm mt-1">{mod.title}</h2>
                  <p
                    className={`text-xs mt-1 ${
                      active ? 'text-light-inverse-on-surface' : 'text-light-on-surface-variant'
                    }`}
                  >
                    {mod.subtitle}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 sm:p-8 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-blue-soft text-light-primary font-mono text-xs font-semibold">
                  {activeMod.code}
                </span>
                <span className="font-label text-label-sm text-light-secondary uppercase">
                  {activeMod.subtitle}
                </span>
              </div>
              <h3 className="font-headline text-headline-md text-light-on-surface">
                {activeMod.title}
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {activeMod.description}
              </p>

              <div className="space-y-2.5 pt-2">
                <h4 className="font-label text-label-sm text-light-on-surface uppercase">
                  Core Functional Capabilities
                </h4>
                {activeMod.highlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant/60"
                  >
                    <span className="material-symbols-outlined text-[18px] text-light-primary shrink-0">
                      check_circle
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between gap-6 bg-light-surface rounded-xl border border-light-outline-variant p-6">
              <div className="space-y-3">
                <h4 className="font-label text-label-sm text-light-secondary uppercase">
                  Commercial &amp; Security Guardrails
                </h4>
                {activeMod.guardrails.map((g) => (
                  <div
                    key={g}
                    className="flex items-start gap-2.5 p-3 rounded-lg bg-gold-soft border border-gold-accent/30"
                  >
                    <span className="material-symbols-outlined text-[18px] text-light-secondary shrink-0">
                      shield_lock
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface">{g}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onOpenWorkspaceTab(activeMod.workspaceTab)}
                  className="flex-1 px-5 py-2.5 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer"
                >
                  Try {activeMod.title} in Live CRM
                </button>
                <button
                  type="button"
                  onClick={() => onPreviewPdf(quote)}
                  className="px-4 py-2.5 rounded-md bg-white border border-light-outline-variant font-label text-label-sm text-light-on-surface hover:border-light-primary cursor-pointer"
                >
                  Sample Branded PDF
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive SKU Catalogue & Duplicate Domain Checker */}
      <section className="colakin-blue-band py-16 text-light-on-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 bg-light-surface-container-lowest text-light-on-surface rounded-xl p-6 sm:p-8 shadow-lg">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-light-outline-variant">
              <div>
                <span className="font-mono text-xs text-light-primary">FR-QT-004 • UP TO 100 LINES</span>
                <h3 className="font-headline text-headline-md text-light-on-surface">
                  Interactive SKU Catalogue &amp; Quote Snapshot Sandbox
                </h3>
              </div>
              <span className="px-3 py-1 rounded-full bg-gold-soft text-light-secondary font-label text-xs font-semibold">
                {discountPct > 15 ? 'Manager Approval Required' : 'BD User Eligible'}
              </span>
            </div>

            <div className="divide-y divide-light-outline-variant/60 mt-3">
              {SKU_CATALOG.map((sku) => {
                const qty = skuQtys[sku.sku] ?? 0;
                return (
                  <div key={sku.sku} className="py-3.5 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <span className="font-mono text-xs text-light-primary">{sku.sku}</span>
                      <p className="font-title text-title-md text-light-on-surface">{sku.name}</p>
                      <span className="font-body text-xs text-light-on-surface-variant tabular-nums">
                        ${sku.unitPrice.toLocaleString()} / {sku.unitLabel}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setSkuQtys((prev) => ({
                            ...prev,
                            [sku.sku]: Math.max(0, (prev[sku.sku] ?? 0) - 1),
                          }))
                        }
                        className="w-8 h-8 rounded border border-light-outline-variant bg-light-surface hover:border-light-primary font-bold cursor-pointer"
                      >
                        -
                      </button>
                      <span className="w-8 text-center font-mono text-sm tabular-nums">{qty}</span>
                      <button
                        type="button"
                        onClick={() =>
                          setSkuQtys((prev) => ({
                            ...prev,
                            [sku.sku]: (prev[sku.sku] ?? 0) + 1,
                          }))
                        }
                        className="w-8 h-8 rounded border border-light-outline-variant bg-light-surface hover:border-light-primary font-bold cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 pt-4 border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <label htmlFor="quote-disc" className="font-label text-label-sm text-light-on-surface">
                  Simulated Line Discount:
                </label>
                <input
                  id="quote-disc"
                  type="range"
                  min={0}
                  max={30}
                  value={discountPct}
                  onChange={(e) => setDiscountPct(Number(e.target.value))}
                  className="accent-light-primary cursor-pointer"
                />
                <span className="font-mono text-sm font-semibold tabular-nums text-light-primary">
                  {discountPct}%
                </span>
              </div>

              <div className="text-right">
                <span className="text-xs text-light-on-surface-variant block">
                  Locked Net Quote Total (Gross ${grossTotal.toLocaleString()})
                </span>
                <span className="font-display text-2xl font-bold text-light-primary tabular-nums">
                  ${netTotal.toLocaleString()} USD
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-light-surface-container-lowest text-light-on-surface rounded-xl p-6 sm:p-8 shadow-lg flex flex-col gap-5">
            <div>
              <span className="font-mono text-xs text-light-primary">FR-OR-001 • ORG GUARDRAIL</span>
              <h3 className="font-headline text-headline-sm text-light-on-surface mt-1">
                Live Duplicate Domain Check
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
                Test how DeX prevents split ownership when creating a new account. Try typing a new
                domain like <code className="font-mono text-light-primary">northstar.io</code>.
              </p>
            </div>

            <div>
              <label htmlFor="domain-tester" className="font-label text-label-sm text-light-on-surface">
                Organisation Corporate Domain
              </label>
              <input
                id="domain-tester"
                type="text"
                value={domainInput}
                onChange={(e) => setDomainInput(e.target.value)}
                className="mt-1.5 w-full rounded-md border border-light-outline-variant bg-light-surface px-4 py-2.5 font-mono text-sm text-light-on-surface focus:outline-none focus:border-light-primary"
              />
            </div>

            {normalizedDomain.length > 0 && (
              <div
                className={`p-4 rounded-lg border ${
                  isDuplicateDomain
                    ? 'bg-light-error-container/60 border-light-error text-light-on-error-container'
                    : 'bg-success-container border-success/40 text-success'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-[18px] shrink-0">
                    {isDuplicateDomain ? 'gpp_bad' : 'verified'}
                  </span>
                  <div className="text-xs space-y-1">
                    <p className="font-semibold">
                      {isDuplicateDomain
                        ? `Duplicate Blocked: "${normalizedDomain}" already exists in DeX.`
                        : `Clear Domain: "${normalizedDomain}" is eligible for Lead creation.`}
                    </p>
                    <p>
                      {isDuplicateDomain
                        ? 'Ownership stays intact — request a multi-org contact addition instead.'
                        : 'Assigns primary contact & mandatory Next Action at Prospect stage.'}
                    </p>
                  </div>
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={() => onOpenDemo('DeX Sales Business')}
              className="mt-2 w-full px-5 py-3 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer"
            >
              Request Custom Architecture Walkthrough
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

/* -------------------------------------------------------------------------- */
/* 2. 6-STAGE LEAD-TO-CASH SALES PATH BLUEPRINT PAGE                          */
/* -------------------------------------------------------------------------- */
const SalesPathDetailPage: React.FC<{
  lead: Lead;
  opportunity: Opportunity;
  quote: Quote;
  order: SalesOrder;
  invoice: Invoice;
  revenueEntries: RevenueEntry[];
  onOpenWorkspaceTab: (tab: WorkspaceTab) => void;
  onPreviewPdf: (quote: Quote) => void;
}> = ({
  lead,
  opportunity,
  quote,
  order,
  invoice,
  revenueEntries,
  onOpenWorkspaceTab,
  onPreviewPdf,
}) => {
  const [stepIdx, setStepIdx] = useState(0);
  const collectedTotal = revenueEntries.reduce((s, r) => s + r.amount, 0);

  const stages = [
    {
      code: 'STAGE 01 • FR-LD',
      title: 'Lead Intake & Manager Qualification',
      recordId: lead.id,
      owner: lead.owner,
      tab: 'leads' as WorkspaceTab,
      copiedFields: ['Organisation Name', 'Corporate Domain', 'Primary Contact', 'Estimated Value'],
      gateRule: 'Only Manager, Admin, Super Admin, or Partner Admin can mark a lead Qualified.',
      statusBadge: `${lead.stageStatus} • ${lead.score}/100 ${lead.temperature}`,
      summary: lead.managerOutcomeNote,
      metrics: [
        { label: 'Organisation', value: lead.company },
        { label: 'Next Action', value: `${lead.nextAction} (${lead.nextActionDue})` },
        { label: 'Estimated Value', value: `$${lead.estimatedValue.toLocaleString()} USD` },
      ],
    },
    {
      code: 'STAGE 02 • FR-OP',
      title: 'Weighted Opportunity Pipeline',
      recordId: opportunity.id,
      owner: opportunity.owner,
      tab: 'opportunities' as WorkspaceTab,
      copiedFields: ['Linked Lead ID', 'Parent Organisation', 'Opportunity Owner', 'Gross Deal Value'],
      gateRule: 'Opens automatically at Discovery (20%) and updates weighted forecast per stage.',
      statusBadge: `${opportunity.stage} (${opportunity.probability}%)`,
      summary: `Converted cleanly from ${opportunity.leadId}. Weighted pipeline reflects $${Math.round((opportunity.grossValue * opportunity.probability) / 100).toLocaleString()}.`,
      metrics: [
        { label: 'Opportunity Title', value: opportunity.title },
        { label: 'Gross Value', value: `$${opportunity.grossValue.toLocaleString()} USD` },
        { label: 'Expected Close', value: opportunity.expectedClose },
      ],
    },
    {
      code: 'STAGE 03 • FR-QT',
      title: 'Locked Quote & Branded Proposal PDF',
      recordId: quote.id,
      owner: quote.owner,
      tab: 'quotes' as WorkspaceTab,
      copiedFields: ['Opportunity Reference', 'SKU Catalogue Lines', 'Discount Rules', 'Terms & SHA-256'],
      gateRule: 'Up to 100 line items. Sent proposals lock immediately; changes require Revise.',
      statusBadge: `${quote.status} • ${quote.revision}`,
      summary: `Cryptographic snapshot hash ${quote.sha256.slice(0, 18)}... guarantees PDF and order totals stay 100% aligned.`,
      metrics: [
        { label: 'Revision', value: quote.revision },
        { label: 'Catalogue Lines', value: `${quote.items.length} locked line items` },
        { label: 'Proposal Created', value: quote.createdAt },
      ],
    },
    {
      code: 'STAGE 04 • FR-OD',
      title: 'One-to-One Sales Order Commitment',
      recordId: order.id,
      owner: 'Manager Gate',
      tab: 'orders' as WorkspaceTab,
      copiedFields: ['Accepted Quote ID', 'Customer PO Number', 'Locked Total Amount', 'Fulfillment Event'],
      gateRule: 'Single Sales Order per Accepted Quote; automatically transitions Opportunity to Won (100%).',
      statusBadge: `${order.status} • ${order.poNumber}`,
      summary: `Committed against ${order.quoteId} with ${order.webhooksDispatched} downstream provisioning webhooks dispatched.`,
      metrics: [
        { label: 'Customer PO', value: order.poNumber },
        { label: 'Committed Total', value: `$${order.totalAmount.toLocaleString()} USD` },
        { label: 'Linked Quote', value: order.quoteId },
      ],
    },
    {
      code: 'STAGE 05 • FR-IN',
      title: 'Gap-Free Sequential Invoicing',
      recordId: invoice.id,
      owner: 'Finance / Manager Gate',
      tab: 'invoices' as WorkspaceTab,
      copiedFields: ['Sales Order ID', 'Bill-To Entity', 'Payment Terms', 'Exact Remaining Balance'],
      gateRule: 'INV-yyyy-nnnn sequential numbers are assigned only upon Manager issuance — zero gaps.',
      statusBadge: `${invoice.status} • ${invoice.paymentTerms}`,
      summary: `Total invoiced $${invoice.totalAmount.toLocaleString()} with $${invoice.collectedAmount.toLocaleString()} collected and zero overpayment permitted.`,
      metrics: [
        { label: 'Invoice Balance Due', value: `$${(invoice.totalAmount - invoice.collectedAmount).toLocaleString()} USD` },
        { label: 'Due Date', value: invoice.dueDate },
        { label: 'Linked Order', value: invoice.orderId },
      ],
    },
    {
      code: 'STAGE 06 • FR-IN-009',
      title: 'Cash-Basis Earned Revenue Recognition',
      recordId: revenueEntries[0]?.id ?? 'REV-2026-012',
      owner: 'Cash Ledger',
      tab: 'revenue' as WorkspaceTab,
      copiedFields: ['Paid Invoice ID', 'Settled Date', 'Payment Method', 'Days Sales Outstanding'],
      gateRule: 'Unpaid invoices never inflate Earned Revenue. Ledger recognizes cash strictly on payment date.',
      statusBadge: 'Cash Basis Verified',
      summary: `Cumulative settled cash across workspace totals $${collectedTotal.toLocaleString()} USD with full DSO traceability.`,
      metrics: [
        { label: 'Latest Settled Amount', value: `$${(revenueEntries[0]?.amount ?? 60000).toLocaleString()} USD` },
        { label: 'Total Cash Recognized', value: `$${collectedTotal.toLocaleString()} USD` },
        { label: 'DSO Cycle', value: `${revenueEntries[0]?.dsoDays ?? 1} day` },
      ],
    },
  ];

  const active = stages[stepIdx];

  return (
    <section className="colakin-dot-grid colakin-hero-glow py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-col gap-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl">
            <span className="font-label text-label-sm text-light-primary uppercase">
              GOVERNED WORKFLOW BLUEPRINT
            </span>
            <h1 className="font-display text-display-md-mobile md:text-display-lg text-light-on-surface mt-2">
              6-Stage <span className="text-light-secondary">Lead-to-Cash</span> State Machine
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant mt-2">
              Step through Apex Financial Group’s live transaction chain to inspect what carries
              forward automatically and which governance gate protects each transition.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
              disabled={stepIdx === 0}
              className="px-3.5 py-2 rounded-md border border-light-outline-variant bg-white font-label text-xs font-semibold disabled:opacity-40 cursor-pointer"
            >
              ← Prev Stage
            </button>
            <button
              type="button"
              onClick={() => setStepIdx((i) => Math.min(stages.length - 1, i + 1))}
              disabled={stepIdx === stages.length - 1}
              className="px-3.5 py-2 rounded-md bg-light-primary text-light-on-primary font-label text-xs font-semibold disabled:opacity-40 cursor-pointer"
            >
              Next Stage →
            </button>
          </div>
        </div>

        {/* Interactive Stage Selector Strip */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {stages.map((st, idx) => {
            const isActive = idx === stepIdx;
            const isPast = idx < stepIdx;
            return (
              <button
                key={st.code}
                type="button"
                onClick={() => setStepIdx(idx)}
                className={`text-left p-3.5 rounded-xl border transition-all cursor-pointer ${
                  isActive
                    ? 'bg-light-primary text-light-on-primary border-light-primary shadow-md'
                    : isPast
                      ? 'bg-blue-soft/60 text-light-primary border-light-primary/30'
                      : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:border-light-primary'
                }`}
              >
                <span
                  className={`font-mono text-[10px] uppercase block ${
                    isActive ? 'text-light-inverse-primary' : 'text-light-on-surface-variant'
                  }`}
                >
                  Step 0{idx + 1}
                </span>
                <span className="font-mono text-xs font-semibold block mt-0.5 truncate">
                  {st.recordId}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Stage Inspection Panel */}
        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 sm:p-8 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 flex flex-col gap-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs text-light-primary">{active.code}</span>
              <span className="px-3 py-1 rounded-full bg-gold-soft text-light-secondary font-label text-xs font-semibold">
                {active.statusBadge}
              </span>
            </div>

            <div>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                {active.title}
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant mt-2">
                {active.summary}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {active.metrics.map((m) => (
                <div
                  key={m.label}
                  className="p-3.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant/60"
                >
                  <span className="font-label text-xs text-light-on-surface-variant">{m.label}</span>
                  <p className="font-title text-sm font-semibold text-light-on-surface mt-1 tabular-nums">
                    {m.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-lg bg-blue-soft border border-light-primary/20">
              <span className="font-label text-xs uppercase text-light-primary font-semibold">
                Transition Governance Gate
              </span>
              <p className="font-body text-sm text-light-on-surface mt-1">{active.gateRule}</p>
            </div>
          </div>

          <div className="lg:col-span-5 bg-light-surface border border-light-outline-variant rounded-xl p-6 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <h3 className="font-label text-xs uppercase text-light-on-surface-variant font-semibold">
                Zero Re-Keying • Inherited Data Snapshot
              </h3>
              <div className="space-y-2">
                {active.copiedFields.map((field) => (
                  <div
                    key={field}
                    className="flex items-center justify-between p-2.5 rounded-md bg-white border border-light-outline-variant/70 text-xs"
                  >
                    <span className="font-medium text-light-on-surface">{field}</span>
                    <span className="font-mono text-success flex items-center gap-1">
                      <span className="material-symbols-outlined text-[14px]">link</span>
                      Carried Forward
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={() => onOpenWorkspaceTab(active.tab)}
                className="w-full px-5 py-3 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer"
              >
                Open {active.recordId} in Live CRM
              </button>
              {stepIdx === 2 && (
                <button
                  type="button"
                  onClick={() => onPreviewPdf(quote)}
                  className="w-full px-5 py-2.5 rounded-md bg-white border border-light-outline-variant font-label text-xs font-semibold text-light-primary hover:border-light-primary cursor-pointer"
                >
                  Inspect Locked Branded PDF Snapshot
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* -------------------------------------------------------------------------- */
/* 3. GOVERNANCE & 7-ROLE RBAC MATRIX PAGE                                    */
/* -------------------------------------------------------------------------- */
const GovernanceDetailPage: React.FC<{
  auditLogs: AuditLogEntry[];
  onTestRoleInWorkspace: (role: RoleTier) => void;
  onOpenWorkspaceTab: (tab: WorkspaceTab) => void;
}> = ({ auditLogs, onTestRoleInWorkspace, onOpenWorkspaceTab }) => {
  const [simRole, setSimRole] = useState<RoleTier>('BD User');
  const [simRelation, setSimRelation] = useState<'Owner' | 'Team Member' | 'Unassigned External'>(
    'Team Member',
  );

  const canWrite = !['Viewer', 'Partner Viewer'].includes(simRole);
  const isCrossTenant = ['Admin', 'Super Admin'].includes(simRole);
  const visibilityAllowed =
    isCrossTenant ||
    simRelation === 'Owner' ||
    (simRelation === 'Team Member' && simRole !== 'Viewer');

  return (
    <>
      <section className="colakin-dot-grid colakin-hero-glow border-b border-light-outline-variant py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-col gap-8">
          <div className="max-w-3xl">
            <span className="font-label text-label-sm text-light-primary uppercase">
              FR-SEC-002 • SERVER-ENFORCED GOVERNANCE
            </span>
            <h1 className="font-display text-display-md-mobile md:text-display-lg text-light-on-surface mt-2">
              7-Role RBAC &amp; <span className="text-light-secondary">Two-Layer Visibility</span>
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant mt-2">
              Every action in DeX requires both functional role permission and record ownership or
              team membership — eliminating unauthorized discounts, premature orders, or invoice
              tampering.
            </p>
          </div>

          {/* Full 7-Role Comparison Table */}
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl shadow-sm overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[820px]">
              <thead>
                <tr className="bg-light-surface-container-low border-b border-light-outline-variant text-xs font-label uppercase text-light-on-surface-variant">
                  <th className="py-3.5 px-4">Role Tier</th>
                  <th className="py-3.5 px-4">Leads</th>
                  <th className="py-3.5 px-4">Opps &amp; Quotes</th>
                  <th className="py-3.5 px-4">Orders &amp; Invoices</th>
                  <th className="py-3.5 px-4">Earned Revenue</th>
                  <th className="py-3.5 px-4">Admin &amp; Audit</th>
                  <th className="py-3.5 px-4 text-right">Sandbox</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant/60 text-sm">
                {ROLE_MATRIX.map((spec) => (
                  <tr key={spec.role} className="hover:bg-light-surface/70">
                    <td className="py-3.5 px-4 font-semibold text-light-on-surface">
                      <div>{spec.role}</div>
                      <span className="font-mono text-[11px] text-light-primary">{spec.tag}</span>
                    </td>
                    <td className="py-3.5 px-4 text-xs text-light-on-surface-variant">
                      {spec.permissions.leads}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-light-on-surface-variant">
                      {spec.permissions.oppsAndQuotes}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-light-on-surface-variant">
                      {spec.permissions.ordersAndInvoices}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-light-on-surface-variant">
                      {spec.permissions.earnedRevenue}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-light-primary font-medium">
                      {spec.permissions.adminAndAudit}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => onTestRoleInWorkspace(spec.role)}
                        className="px-3 py-1.5 rounded bg-blue-soft text-light-primary font-label text-xs font-semibold hover:bg-light-primary hover:text-light-on-primary transition-colors cursor-pointer"
                      >
                        Impersonate
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Interactive Two-Layer Visibility Tester + Audit Feed */}
      <section className="py-14 bg-light-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 sm:p-8 shadow-sm flex flex-col gap-5">
            <div>
              <span className="font-label text-xs uppercase text-light-primary">
                Layer 1 (Role) + Layer 2 (Relationship)
              </span>
              <h2 className="font-headline text-headline-sm text-light-on-surface mt-1">
                Interactive Visibility Policy Simulator
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="font-label text-xs text-light-on-surface-variant block mb-1.5">
                  Layer 1: Authenticated Role
                </label>
                <select
                  value={simRole}
                  onChange={(e) => setSimRole(e.target.value as RoleTier)}
                  className="w-full rounded-md border border-light-outline-variant bg-light-surface px-3 py-2 text-sm text-light-on-surface"
                >
                  {ROLE_MATRIX.map((r) => (
                    <option key={r.role} value={r.role}>
                      {r.role}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="font-label text-xs text-light-on-surface-variant block mb-1.5">
                  Layer 2: Record Relationship
                </label>
                <select
                  value={simRelation}
                  onChange={(e) =>
                    setSimRelation(e.target.value as 'Owner' | 'Team Member' | 'Unassigned External')
                  }
                  className="w-full rounded-md border border-light-outline-variant bg-light-surface px-3 py-2 text-sm text-light-on-surface"
                >
                  <option value="Owner">Record Owner / Creator</option>
                  <option value="Team Member">Assigned Team Member</option>
                  <option value="Unassigned External">Unassigned External</option>
                </select>
              </div>
            </div>

            <div
              className={`p-4 rounded-lg border ${
                visibilityAllowed
                  ? 'bg-success-container border-success/40 text-success'
                  : 'bg-light-error-container/60 border-light-error text-light-on-error-container'
              }`}
            >
              <p className="font-semibold text-sm">
                {visibilityAllowed
                  ? `ACCESS GRANTED (${canWrite ? 'Read & Authorized Write' : 'Read-Only'})`
                  : 'ACCESS DENIED — Outside Two-Layer Scope'}
              </p>
              <p className="text-xs mt-1">
                {visibilityAllowed
                  ? `User with role "${simRole}" and "${simRelation}" scope passes both Layer 1 and Layer 2 checks.`
                  : `Role "${simRole}" cannot inspect "${simRelation}" records without explicit team assignment or Admin elevation.`}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 sm:p-8 shadow-sm flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <h2 className="font-headline text-headline-sm text-light-on-surface">
                  Live Audit Ledger Preview
                </h2>
                <button
                  type="button"
                  onClick={() => onOpenWorkspaceTab('governance')}
                  className="font-label text-xs text-light-primary hover:underline cursor-pointer"
                >
                  Open Full Audit Log →
                </button>
              </div>
              <div className="space-y-2.5">
                {auditLogs.slice(0, 4).map((log) => (
                  <div
                    key={log.id}
                    className="p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant/60 flex items-center justify-between gap-3 text-xs"
                  >
                    <div className="min-w-0">
                      <p className="font-semibold text-light-on-surface truncate">{log.action}</p>
                      <span className="text-light-on-surface-variant">
                        {log.actor} ({log.role}) • {log.entity}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] text-light-primary shrink-0">
                      {log.checksum}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

/* -------------------------------------------------------------------------- */
/* 4. PRICING COMPARISON & ROI ROLLOUT CALCULATOR PAGE                        */
/* -------------------------------------------------------------------------- */
const PricingDetailPage: React.FC<{
  onOpenDemo: (planName?: string) => void;
  onOpenWorkspaceTab: (tab: WorkspaceTab) => void;
}> = ({ onOpenDemo, onOpenWorkspaceTab }) => {
  const [salesReps, setSalesReps] = useState(12);
  const [partnerUsers, setPartnerUsers] = useState(4);
  const [avgDealValue, setAvgDealValue] = useState(85000);
  const [monthlyQuotes, setMonthlyQuotes] = useState(28);

  const recommendedPlan =
    salesReps > 30
      ? 'DeX Sales Enterprise'
      : partnerUsers > 0 || salesReps >= 8
        ? 'DeX Sales Business'
        : 'DeX Sales Core';

  const hoursSavedMonthly = Math.round(monthlyQuotes * 2.4 + salesReps * 3.5);
  const leakagePreventedAnnual = Math.round(avgDealValue * monthlyQuotes * 12 * 0.018);

  return (
    <>
      <section className="colakin-dot-grid colakin-hero-glow border-b border-light-outline-variant py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-col gap-10">
          <div className="text-center max-w-3xl mx-auto">
            <span className="font-label text-label-sm text-light-primary uppercase">
              DEPLOYMENT PLANS &amp; ROI ESTIMATOR
            </span>
            <h1 className="font-display text-display-md-mobile md:text-display-lg text-light-on-surface mt-2">
              Governed Revenue Scaling, <span className="text-light-secondary">Measured</span>
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant mt-2">
              Compare every feature across DeX Sales tiers and estimate admin time saved plus
              discount &amp; invoice leakage eliminated.
            </p>
          </div>

          {/* Interactive Rollout & ROI Calculator */}
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 sm:p-8 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <div className="flex justify-between text-xs font-label mb-1.5">
                  <span>Internal Sales &amp; Managers</span>
                  <span className="font-mono font-bold text-light-primary tabular-nums">{salesReps} seats</span>
                </div>
                <input
                  type="range"
                  min={3}
                  max={60}
                  value={salesReps}
                  onChange={(e) => setSalesReps(Number(e.target.value))}
                  className="w-full accent-light-primary cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-label mb-1.5">
                  <span>External Partner Collaborators</span>
                  <span className="font-mono font-bold text-light-primary tabular-nums">{partnerUsers} seats</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={25}
                  value={partnerUsers}
                  onChange={(e) => setPartnerUsers(Number(e.target.value))}
                  className="w-full accent-light-primary cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-label mb-1.5">
                  <span>Average B2B Deal Value</span>
                  <span className="font-mono font-bold text-light-primary tabular-nums">
                    ${avgDealValue.toLocaleString()}
                  </span>
                </div>
                <input
                  type="range"
                  min={15000}
                  max={250000}
                  step={5000}
                  value={avgDealValue}
                  onChange={(e) => setAvgDealValue(Number(e.target.value))}
                  className="w-full accent-light-primary cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-label mb-1.5">
                  <span>Monthly Quotes &amp; Orders</span>
                  <span className="font-mono font-bold text-light-primary tabular-nums">{monthlyQuotes}/mo</span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={120}
                  value={monthlyQuotes}
                  onChange={(e) => setMonthlyQuotes(Number(e.target.value))}
                  className="w-full accent-light-primary cursor-pointer"
                />
              </div>
            </div>

            <div className="lg:col-span-5 bg-light-primary text-light-on-primary rounded-xl p-6 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <span className="font-label text-xs uppercase text-light-inverse-primary">
                  Recommended Rollout Tier
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container text-xs font-semibold">
                  {recommendedPlan}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="p-3 rounded-lg bg-white/10">
                  <span className="text-xs text-light-inverse-on-surface block">
                    Zero Re-Keying Hours Saved
                  </span>
                  <span className="font-display text-2xl font-bold tabular-nums">
                    {hoursSavedMonthly} hrs/mo
                  </span>
                </div>
                <div className="p-3 rounded-lg bg-white/10">
                  <span className="text-xs text-light-inverse-on-surface block">
                    Est. Leakage Prevented
                  </span>
                  <span className="font-display text-2xl font-bold tabular-nums">
                    ${(leakagePreventedAnnual / 1000).toFixed(0)}k/yr
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => onOpenDemo(recommendedPlan)}
                  className="flex-1 px-4 py-2.5 rounded-md bg-white text-light-primary font-label text-xs font-semibold hover:bg-light-surface-container-low cursor-pointer"
                >
                  Request {recommendedPlan} Quote
                </button>
                <button
                  type="button"
                  onClick={() => onOpenWorkspaceTab('quotes')}
                  className="px-4 py-2.5 rounded-md border border-white/30 text-white font-label text-xs font-semibold hover:bg-white/10 cursor-pointer"
                >
                  Inspect Quotes
                </button>
              </div>
            </div>
          </div>

          {/* Full Comparison Matrix */}
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl shadow-sm overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="bg-light-surface-container-low border-b border-light-outline-variant text-xs font-label uppercase text-light-on-surface-variant">
                  <th className="py-3.5 px-5">Platform Capability</th>
                  <th className="py-3.5 px-5">DeX Sales Core</th>
                  <th className="py-3.5 px-5 text-light-primary">DeX Sales Business</th>
                  <th className="py-3.5 px-5">DeX Sales Enterprise</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant/60 text-sm">
                {[
                  ['6-Stage Lead-to-Cash Sequence', 'Included', 'Included', 'Included'],
                  ['100-Line Quote Snapshots & Branded PDF', 'Standard Brand', 'Standard Brand', 'Custom Templates'],
                  ['Manager Qualification & Gap-Free Invoicing', 'Included', 'Included', 'Included'],
                  ['Partner Viewer & Partner Admin Roles', '—', 'Included', 'Included + Co-Branding'],
                  ['13-Month Activity Reports & CSV Exports', '—', 'Included', 'Included + Scheduled'],
                  ['Dedicated Deployment SLA & Audit Integration', '—', 'Standard Support', 'Dedicated SLA & Webhook'],
                ].map(([cap, core, biz, ent]) => (
                  <tr key={cap} className="hover:bg-light-surface/60">
                    <td className="py-3.5 px-5 font-medium text-light-on-surface">{cap}</td>
                    <td className="py-3.5 px-5 text-xs text-light-on-surface-variant">{core}</td>
                    <td className="py-3.5 px-5 text-xs font-semibold text-light-primary">{biz}</td>
                    <td className="py-3.5 px-5 text-xs text-light-on-surface-variant">{ent}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
};

/* -------------------------------------------------------------------------- */
/* 5. ABOUT COLAKIN & GLOBAL HUBS PAGE                                        */
/* -------------------------------------------------------------------------- */
const AboutColakinPage: React.FC<{
  onOpenDemo: (planName?: string) => void;
  onOpenWorkspaceTab: (tab: WorkspaceTab) => void;
}> = ({ onOpenDemo, onOpenWorkspaceTab }) => {
  const hubs = [
    {
      region: 'Australia',
      role: 'COLAKIN PTY LTD • Global Headquarters',
      focus: 'Enterprise Governance, Financial Ledger Compliance & APAC Strategy',
      badge: 'HQ • AUD / USD',
    },
    {
      region: 'India',
      role: 'Engineering & Product Delivery Centre',
      focus: 'DeX Core Architecture, Rule-Based Analytics & Branded PDF Generation',
      badge: 'Core Engineering',
    },
    {
      region: 'United States',
      role: 'North America Commercial Operations',
      focus: 'Multi-Org B2B Rollouts, Partner Ecosystem Onboarding & Customer Success',
      badge: 'Americas Delivery',
    },
  ];

  return (
    <section className="colakin-dot-grid colakin-hero-glow py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-col gap-10">
        <div className="max-w-3xl">
          <span className="font-label text-label-sm text-light-primary uppercase">
            COLAKIN PTY LTD • ABOUT DEX SALES
          </span>
          <h1 className="font-display text-display-md-mobile md:text-display-lg text-light-on-surface mt-2">
            Built for B2B Teams That Require{' '}
            <span className="colakin-gradient-text">Zero Financial Drift</span>
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant mt-3">
            Colakin builds governed operational platforms across Australia, India, and the United
            States. DeX Sales unifies CRM pipeline discipline with strict cash-basis revenue
            accounting in one auditable workspace.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {hubs.map((hub) => (
            <article
              key={hub.region}
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 shadow-sm flex flex-col justify-between gap-4"
            >
              <div>
                <span className="px-2.5 py-1 rounded-full bg-blue-soft text-light-primary font-label text-xs font-semibold">
                  {hub.badge}
                </span>
                <h2 className="font-headline text-headline-md text-light-on-surface mt-3">
                  {hub.region}
                </h2>
                <p className="font-label text-xs text-light-secondary uppercase mt-1">{hub.role}</p>
                <p className="font-body text-body-sm text-light-on-surface-variant mt-3">
                  {hub.focus}
                </p>
              </div>
              <span className="font-mono text-xs text-light-primary pt-3 border-t border-light-outline-variant">
                Colakin Global Operations
              </span>
            </article>
          ))}
        </div>

        <div className="bg-light-primary text-light-on-primary rounded-xl p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="font-headline text-headline-md">
              Ready to evaluate DeX Sales with your leadership team?
            </h2>
            <p className="font-body text-body-md text-light-inverse-on-surface mt-1">
              Explore the live Apex Financial Group scenario in our interactive workspace or schedule
              a 30-minute architecture briefing with Colakin.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onOpenDemo('DeX Sales Enterprise')}
              className="px-5 py-3 rounded-md bg-white text-light-primary font-label text-label-lg hover:bg-light-surface-container-low cursor-pointer"
            >
              Schedule a Strategy Call
            </button>
            <button
              type="button"
              onClick={() => onOpenWorkspaceTab('leads')}
              className="px-5 py-3 rounded-md border border-white/30 text-white font-label text-label-lg hover:bg-white/10 cursor-pointer"
            >
              Open Live CRM
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
