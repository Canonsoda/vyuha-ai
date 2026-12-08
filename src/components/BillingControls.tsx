"use client";

import { useState } from "react";
import type { BillingPlan } from "@/lib/billing/plans";
import { CreditCardIcon } from "./ui/Icons";

export function BillingControls({
  plan,
  billingEnabled = true,
}: {
  plan: BillingPlan;
  billingEnabled?: boolean;
}) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Without Stripe configured there is nothing to buy: show the plan, no button.
  if (!billingEnabled) {
    return (
      <div className="vyuha-billing">
        <span className={`vyuha-billing-button is-${plan}`} aria-label="Current plan">
          <CreditCardIcon size={16} />
          <span className="vyuha-plan">{plan === "pro" ? "Pro" : "Free"}</span>
          <span className="vyuha-plan-copy">{plan === "pro" ? "100 runs/hr" : "3 runs/hr · 1 Max"}</span>
        </span>
      </div>
    );
  }

  async function openBilling() {
    setLoading(true);
    setError("");
    try {
      const endpoint = plan === "pro" ? "/api/billing/portal" : "/api/billing/checkout";
      const response = await fetch(endpoint, { method: "POST" });
      const body = (await response.json()) as { url?: string; error?: string };
      if (!response.ok || !body.url) throw new Error(body.error ?? "Unable to open billing.");
      window.location.assign(body.url);
    } catch (billingError) {
      setError((billingError as Error).message);
      setLoading(false);
    }
  }

  return (
    <div className="vyuha-billing">
      <button
        className={`vyuha-billing-button is-${plan}`}
        onClick={openBilling}
        disabled={loading}
        aria-label={plan === "pro" ? "Manage Pro billing" : "Upgrade to Vyuha AI Pro"}
      >
        <CreditCardIcon size={16} />
        <span className="vyuha-plan">{plan === "pro" ? "Pro" : "Free"}</span>
        <span className="vyuha-plan-copy">{plan === "pro" ? "100 runs/hr" : "3 runs/hr · 1 Max"}</span>
        <strong>{loading ? "Opening…" : plan === "pro" ? "Manage" : "Upgrade"}</strong>
      </button>
      {error ? <span className="vyuha-billing-error" role="status">{error}</span> : null}
    </div>
  );
}
