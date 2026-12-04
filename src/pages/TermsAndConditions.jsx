import { useState } from "react";

// Fill these in once. Anything still starting with "[" is highlighted so it is easy to spot.
const CONFIG = {
//   effectiveDate: "[Insert Date]",
  goldSeller: "SRI VISHVA JEWELLERS",
//   custodian: "[Insert Custodian/Vault Provider]",
  supportEmail: "jayaprakash@srivshvajewellers.in",
  supportPhone: "90039 20920",
  address: " SRI VISHVA JEWELLERS, 27-Agraharam Street, Virudhunagar , Virudhunagar Virudhunagar Tamil Nadu 626001",
  grievanceName: "JAYAPRAKASH",
  grievanceEmail: "jayaprakash@srivshvajewellers.in",
  website: "https://srivishvajewellers.in",
};

// Block types: string = paragraph, {ul}, {ol}, {note}. Use **bold** and {{configKey}} inline.
const SECTIONS = [
  ["1. Introduction", [
    "Welcome to the Sri Vishva Jewellers mobile application (“App”).",
    "These Terms and Conditions (“Terms”) govern your access to and use of the Sri Vishva Jewellers mobile application, website and related digital gold services.",
    "The application is operated by **Sri Vishva Jewellers** (“Company”, “we”, “our” or “us”), with technology development and maintenance services provided by **Alagu Tech Solutions** (“Technology Service Provider”).",
    "By downloading, accessing, registering or using this application, you acknowledge that you have read, understood and agreed to these Terms.",
    "If you do not agree with these Terms, please discontinue using the application."]],
  ["2. Eligibility", [
    "To use the digital gold services, you must:",
    { ul: ["Be at least 18 years of age.", "Be legally capable of entering into a binding agreement under Indian law.", "Provide accurate and complete registration information.", "Have a valid mobile number and other identification details requested by the Company.", "Complete applicable verification and KYC requirements, where required."] },
    "The Company reserves the right to restrict or suspend accounts that do not satisfy applicable eligibility requirements."]],
  ["3. Account Registration", [
    "Users may register through the mobile application using their mobile number or other supported registration methods.",
    "Users agree to:",
    { ul: ["Provide accurate personal information.", "Maintain updated contact details.", "Keep login credentials and OTPs confidential.", "Not share account access with unauthorized persons.", "Notify the Company immediately if unauthorized access is suspected."] },
    "Users are responsible for activities carried out through their accounts, subject to applicable law and the Company’s security obligations."]],
  ["4. Digital Gold Services", [
    "The application provides access to digital gold-related services, which may include:",
    { ul: ["Purchasing digital gold.", "Viewing digital gold balances.", "Checking transaction history.", "Monitoring gold purchase details.", "Requesting eligible gold redemption.", "Accessing account and transaction information."] },
    "Digital gold transactions are subject to the applicable terms of the actual gold seller, supplier, custodian, vaulting provider and redemption partner.",
    { note: "**Important:** The legal seller of the digital gold is {{goldSeller}}. The custody and vaulting arrangements are provided by {{custodian}}." },
    "Sri Vishva Jewellers will clearly identify the relevant service providers and applicable transaction conditions before enabling purchases."]],
  ["5. Digital Gold Purchase", [
    "Users may purchase digital gold through the available payment methods in the application. The following conditions apply:",
    { ol: ["Gold purchases are subject to the minimum and maximum transaction limits displayed in the application.", "The applicable gold price will be displayed before payment confirmation.", "The quantity of gold credited will be calculated using the applicable transaction price and charges.", "Applicable taxes, fees and other charges will be displayed before transaction confirmation.", "A transaction confirmation or receipt will be provided after successful processing.", "Gold balances will be updated after confirmation from the relevant transaction provider."] },
    "The Company may reject or reverse transactions where payment fails, fraud is suspected or processing cannot be completed, subject to applicable law and provider procedures."]],
  ["6. Gold Price and Market Fluctuations", [
    "The price of gold may fluctuate based on market conditions. Users acknowledge that:",
    { ul: ["Gold prices can increase or decrease.", "The purchase price and selling price may differ.", "Prices may include applicable taxes, fees, spreads or service charges.", "The Company does not guarantee future gold prices.", "Historical gold prices do not guarantee future performance."] },
    "The price displayed at the time of a transaction confirmation will be applicable to that transaction, subject to the stated transaction conditions."]],
  ["7. Digital Gold Balance", [
    "The application allows users to view their available digital gold balance.",
    "The balance displayed represents the quantity recorded against the user’s account by the relevant gold service provider.",
    "Users should regularly review their balance and transaction history.",
    "If a discrepancy is identified, users should contact customer support with the relevant transaction reference.",
    "Balance corrections, if necessary, will be made after verification.",
    "The legal ownership, custody and rights attached to the recorded gold quantity are governed by the applicable agreement with the identified gold seller and custodian."]],
  ["8. Gold Redemption", [
    "Eligible users may request redemption of their digital gold balance, subject to the redemption options made available through the application. Redemption may include:",
    { ul: ["Conversion into physical gold.", "Delivery of eligible gold products.", "Collection from an authorized jewellery outlet, where available.", "Other redemption options offered by the gold service provider."] },
    "The following conditions may apply:",
    { ol: ["Minimum redemption quantities.", "Applicable making, delivery, handling and other charges.", "Identity verification and KYC requirements.", "Availability of redemption products.", "Delivery location restrictions.", "Processing and delivery timelines.", "Applicable taxes."] },
    "The exact redemption terms, charges and timelines will be displayed before the redemption request is confirmed.",
    "Redemption requests are subject to verification and confirmation by the relevant service provider."]],
  ["9. Payment Terms", [
    "Payments must be made using the payment methods supported by the application.",
    "Users agree not to use fraudulent, unauthorized or third-party payment instruments without proper authorization.",
    "The Company is not responsible for delays caused by banks, payment gateways, UPI networks or other payment service providers, but will provide reasonable assistance in investigating reported payment issues.",
    "If money is debited but the corresponding gold is not credited, users should contact customer support with the payment reference number.",
    "Verified failed transactions will be handled in accordance with the applicable payment provider’s refund and settlement procedures and applicable law."]],
  ["10. Cancellation and Refund Policy", [
    "Digital gold purchase and redemption requests may be subject to different cancellation conditions.",
    { ul: ["A completed gold purchase may not be cancellable merely because the gold price subsequently changes.", "Pending or failed transactions will be reviewed.", "Duplicate payments will be investigated.", "Eligible refunds will be processed through the original payment method or another lawful method.", "Refund processing timelines may depend on banks and payment gateways."] },
    "Refunds will be governed by applicable law and the disclosed terms of the relevant service provider."]],
  ["11. Fees and Charges", [
    "The application may display applicable charges, including:",
    { ul: ["Gold purchase charges.", "GST and other applicable taxes.", "Redemption charges.", "Making charges for physical jewellery or gold products.", "Delivery and handling charges.", "Other disclosed service fees."] },
    "All applicable charges will be disclosed before the user confirms the relevant transaction.",
    "The Company reserves the right to revise fees in accordance with applicable law, with appropriate disclosure to users."]],
  ["12. KYC and Verification", [
    "The Company or its authorized service providers may request identity verification documents or other information where required by applicable law or service provider policies.",
    "Users agree to provide genuine and accurate information.",
    "Transactions may be restricted or delayed if required verification is incomplete or unsuccessful.",
    "Personal information collected for verification will be handled in accordance with the applicable Privacy Policy and law."]],
  ["13. User Responsibilities", [
    "Users agree that they will not:",
    { ul: ["Use the application for illegal activities.", "Provide false registration or identity information.", "Attempt unauthorized access to another user’s account.", "Manipulate transaction records or gold balances.", "Interfere with application security or functionality.", "Use automated systems to abuse the services.", "Conduct fraudulent payment or redemption activities."] },
    "The Company may restrict access where misuse or suspicious activity is identified, subject to applicable law."]],
  ["14. Account Suspension and Termination", [
    "The Company may suspend or restrict an account where:",
    { ul: ["Fraudulent activity is suspected.", "Unauthorized access is detected.", "False information is provided.", "Applicable legal requirements are not met.", "A security threat affects the application or its users.", "A service provider suspends the relevant service."] },
    "Where reasonably possible, users will be informed of the reason for suspension.",
    "Suspension or termination of application access does not automatically extinguish any valid customer rights relating to previously completed transactions or recorded gold balances.",
    "Such balances and claims will be handled in accordance with the applicable service provider arrangements and law."]],
  ["15. Privacy and Personal Information", [
    "The Company may collect and process information necessary to operate the application, including:",
    { ul: ["Name and contact details.", "Mobile number and email address.", "Account and transaction information.", "KYC and verification information, where applicable.", "Device and technical information.", "Customer support communications."] },
    "Personal information will be processed for account management, transaction processing, security, customer support and legal compliance.",
    "Users should read the separate Privacy Policy for information about data collection, sharing, retention, security and their applicable privacy rights."]],
  ["16. Third-Party Services", [
    "The application may use third-party services, including:",
    { ul: ["Payment gateways.", "Banking and UPI services.", "Gold suppliers and service providers.", "Vaulting and custody providers.", "SMS and OTP services.", "Cloud hosting providers.", "Other technical service providers."] },
    "Third-party services may be subject to their own terms and policies.",
    "The Company will identify relevant third-party providers where their services directly affect a customer’s gold purchase, holding or redemption."]],
  ["17. Technology and Application Availability", [
    "The Company aims to maintain reliable access to the application. However, temporary interruptions may occur because of:",
    { ul: ["Scheduled maintenance.", "Server or network issues.", "Payment gateway interruptions.", "Third-party service failures.", "Technical errors.", "Circumstances beyond reasonable control."] },
    "The Company will make reasonable efforts to restore affected services.",
    "The Technology Service Provider, Alagu Tech Solutions, provides software development and technical maintenance services. It does not become the seller, owner, custodian or redemption provider of digital gold merely by developing or maintaining the application."]],
  ["18. Digital Gold Risk Disclosure", [
    "Users acknowledge the following risks:",
    { ol: ["Gold prices may fluctuate, resulting in gains or losses.", "Digital gold products may involve counterparty and operational risks.", "Redemption availability may depend on the gold service provider.", "Third-party service interruptions may affect transactions.", "Changes in applicable laws may affect the availability or terms of digital gold services."] },
    { note: "**Regulatory disclosure:** As stated in SEBI Press Release No. 70/2025 dated 8 November 2025, digital gold products are neither notified as securities nor regulated as commodity derivatives under SEBI’s framework. SEBI has cautioned that such products may involve counterparty and operational risks. The investor protection mechanisms available for SEBI-regulated securities and commodity derivatives do not apply to these digital gold products." },
    "Digital gold should not be represented as a SEBI-regulated investment product."]],
  ["19. Intellectual Property", [
    "All application branding, logos, designs, text, graphics and other proprietary content belong to their respective owners.",
    "Users may not copy, reproduce, distribute, modify or commercially exploit application content without prior written permission.",
    "The software and technology components developed by Alagu Tech Solutions remain subject to the applicable intellectual property and development agreements between the relevant parties."]],
  ["20. Limitation of Liability", [
    "To the extent permitted by applicable law, the Company will not be responsible for indirect or consequential losses arising from circumstances outside its reasonable control.",
    "Nothing in these Terms excludes liability that cannot legally be excluded, including liability arising from fraud, wilful misconduct or statutory consumer rights.",
    "The Company remains responsible for its own obligations relating to the services it offers.",
    "Alagu Tech Solutions acts as the technology service provider and is not the gold seller, custodian or redemption provider unless separately agreed in writing."]],
  ["21. Indemnification", [
    "Users agree to be responsible for losses and claims arising directly from their unlawful activities, fraudulent conduct, intentional misuse of the application or material breach of these Terms.",
    "This provision does not limit any rights or remedies available to users under applicable law."]],
  ["22. Changes to Services and Terms", [
    "The Company may update these Terms from time to time to reflect:",
    { ul: ["Changes in services.", "Changes in technology.", "Changes in third-party arrangements.", "Changes in applicable laws.", "Changes in operational requirements."] },
    "Updated Terms will be published through the application or website.",
    "Where required, users will be notified of material changes.",
    "Continued use after the effective date of an update will be subject to applicable law and the updated Terms."]],
  ["23. Force Majeure", [
    "The Company will not be responsible for delays or interruptions caused by events beyond its reasonable control, including natural disasters, government restrictions, war, civil disturbances, power failures, telecommunications failures and major third-party infrastructure disruptions.",
    "This provision does not remove obligations that cannot be excluded under applicable law."]],
  ["24. Customer Support and Grievance Redressal", [
    "Users may contact the Company for questions, complaints, payment issues, gold balance discrepancies and redemption-related concerns.",
    { lines: ["**Company:** Sri Vishva Jewellers", "**Website:** {{website}}", "**Customer Support Email:** {{supportEmail}}", "**Customer Support Phone:** {{supportPhone}}", "**Business Address:** {{address}}"] },
    { lines: ["**Grievance Officer:** {{grievanceName}}", "**Grievance Email:** {{grievanceEmail}}"] },
    "Complaints will be acknowledged and addressed in accordance with applicable legal requirements and the Company’s grievance redressal process."]],
  ["25. Governing Law and Jurisdiction", [
    "These Terms shall be governed by the laws of India.",
    "Any disputes arising from the use of the application shall be handled by the competent courts having jurisdiction, subject to applicable consumer protection laws and other mandatory legal remedies."]],
  ["26. Severability", [
    "If any provision of these Terms is held invalid or unenforceable, the remaining provisions will continue to apply to the extent legally permissible."]],
  ["27. Entire Agreement", [
    "These Terms, together with the applicable Privacy Policy, transaction-specific conditions, redemption policies and other disclosed service agreements, constitute the agreement governing the user’s use of the application.",
    "Where a specific transaction or gold provider agreement contains additional applicable terms, those terms will be disclosed to the user."]],
  ["28. Acceptance of Terms", [
    "By registering for or using the Sri Vishva Jewellers mobile application, users confirm that they have read, understood and agreed to these Terms and Conditions.",
    "**Thank you for choosing Sri Vishva Jewellers.** We appreciate your trust and look forward to serving you."]],
];

// Renders **bold** and {{configKey}} inside a string.
function Inline({ text, config }) {
  return text.split(/(\*\*[^*]+\*\*|\{\{\w+\}\})/).map((part, i) => {
    if (part.startsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("{{")) {
      const v = config[part.slice(2, -2)] ?? part;
      return v.startsWith("[") ? <mark key={i} className="tc-mark">{v}</mark> : <span key={i}>{v}</span>;
    }
    return part;
  });
}

function Block({ block, config }) {
  if (typeof block === "string") return <p><Inline text={block} config={config} /></p>;
  if (block.note) return <p className="tc-note"><Inline text={block.note} config={config} /></p>;
  if (block.lines) return <p>{block.lines.map((l, i) => <span key={i}><Inline text={l} config={config} /><br /></span>)}</p>;
  const List = block.ol ? "ol" : "ul";
  return <List>{(block.ol || block.ul).map((li, i) => <li key={i}>{li}</li>)}</List>;
}

/**
 * Usage: <TermsAndConditions />  (optional: config={{ supportEmail: "help@x.com" }}, onBack={fn})
 */
export default function TermsAndConditions({ config: overrides = {}, onBack }) {
  const config = { ...CONFIG, ...overrides };
  const [open, setOpen] = useState(() => new Set([0]));
  const allOpen = open.size === SECTIONS.length;

  const toggle = (i) =>
    setOpen((prev) => {
      const next = new Set(prev);
      next.has(i) ? next.delete(i) : next.add(i);
      return next;
    });

  return (
    <div className="tc-root">
      <style>{CSS}</style>
      {onBack && <button type="button" className="tc-btn" onClick={onBack}>Back</button>}
      <h1>Sri Vishva Jewellers<br />Terms and Conditions</h1>
      <p className="tc-meta">
        Effective date: <Inline text="{{effectiveDate}}" config={config} /> · Last updated: 4 December 2026
      </p>
      <button
        type="button"
        className="tc-btn"
        onClick={() => setOpen(allOpen ? new Set() : new Set(SECTIONS.map((_, i) => i)))}
      >
        {allOpen ? "Collapse all" : "Expand all"}
      </button>

      {SECTIONS.map(([title, blocks], i) => (
        <section key={title} className="tc-sec">
          <button
            type="button"
            className="tc-head"
            aria-expanded={open.has(i)}
            onClick={() => toggle(i)}
          >
            <span>{title}</span>
            <span aria-hidden="true" className="tc-icon">{open.has(i) ? "\u2212" : "+"}</span>
          </button>
          {open.has(i) && (
            <div className="tc-body">
              {blocks.map((b, j) => <Block key={j} block={b} config={config} />)}
            </div>
          )}
        </section>
      ))}
    </div>
  );
}

const CSS = `
.tc-root{--bg:#fbfaf7;--fg:#1d2433;--mute:#5b6475;--line:#dcd8cc;--acc:#8a6a12;--hl:#fff1b8;--card:#fff;
  max-width:46rem;margin:0 auto;padding:1.25rem 1rem 3rem;background:var(--bg);color:var(--fg);
  font:17px/1.65 Georgia,"Times New Roman",serif;box-sizing:border-box}
@media (prefers-color-scheme:dark){.tc-root{--bg:#12151c;--fg:#e8e6df;--mute:#a1a8b6;--line:#2b3140;--acc:#d9b455;--hl:#5a4a12;--card:#181c25}}
.tc-root *{box-sizing:border-box}
.tc-root h1{font-size:1.6rem;line-height:1.2;margin:.4rem 0 .3rem}
.tc-meta{color:var(--mute);font:.88rem/1.5 system-ui,sans-serif;margin:0 0 1rem}
.tc-btn{font:600 .85rem system-ui,sans-serif;padding:.5rem .9rem;margin:0 .5rem 1rem 0;border:1px solid var(--acc);background:none;color:var(--acc);border-radius:6px;cursor:pointer}
.tc-sec{border-top:1px solid var(--line)}
.tc-sec:last-child{border-bottom:1px solid var(--line)}
.tc-head{all:unset;box-sizing:border-box;width:100%;cursor:pointer;display:flex;justify-content:space-between;gap:1rem;padding:.85rem 0;font:600 1rem/1.4 system-ui,sans-serif;color:var(--fg)}
.tc-icon{color:var(--acc);font-size:1.3rem;line-height:1}
.tc-btn:focus-visible,.tc-head:focus-visible{outline:2px solid var(--acc);outline-offset:2px}
.tc-body{padding-bottom:1rem}
.tc-body p{margin:.6rem 0}.tc-body ul,.tc-body ol{padding-left:1.3rem;margin:.6rem 0}.tc-body li{margin:.25rem 0}
.tc-note{border-left:3px solid var(--acc);background:var(--card);padding:.6rem .9rem}
.tc-mark{background:var(--hl);color:inherit;padding:0 .2em;border-radius:3px}
`;
