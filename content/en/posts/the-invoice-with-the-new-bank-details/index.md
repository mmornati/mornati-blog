---
title: "Ordinary Attacks, Episode 10: the Invoice with the New Bank Details"
categories:
- security
tags:
- security
- cybersecurity
- bec
- fraud
- email
- dmarc
- ordinary-attacks
date: '2027-01-03T08:00:00+01:00'
draft: false
slug: the-invoice-with-the-new-bank-details
translationKey: ordinary-attacks-10
series:
- Ordinary Attacks
series_order: 10
cover: cover.jpg
showHero: true
description: "An email from your usual supplier: same logo, same signature, same tone, and one small change, the bank details. Between 2013 and 2015 two tech giants paid more than $100 million to a fake copy of one of their real suppliers; in 2024 the FBI recorded $2.77 billion lost to this kind of fraud. Why the email checks all pass, why the only verification that works happens outside email, and the simple rule that stops it: new bank details are confirmed by phone, on a number you already had."
summary: "The fake invoice doesn't look fake: it comes from a look-alike domain set up properly, or from the supplier's real, hacked mailbox. How two tech giants lost more than $100 million this way, why authenticated does not mean ours, and the callback rule that stops it in every company, from the bakery to the multinational."
mastodon: |-
  Ordinary Attacks, episode 10: the usual supplier, the usual logo, new bank details. Facebook and Google wired more than $100 million to a fake copy of a real supplier. The email checks all pass, because the look-alike domain is set up properly. The check that works is a phone call, on a number you already had.

  #Cybersecurity #Phishing #BEC #Fraud
---

{{< badge >}}At work{{< /badge >}}

*Episode 10 of [Ordinary Attacks](/ordinary-attacks-security-explained-for-everyone/), a series on real security situations, told without jargon.*

## The scene

Monday, 9:47 am. In the accounts inbox, an email from a supplier you've worked with for years. Same logo, same signature, same polite tone, the invoice number follows the last one. One small change:

> *Hello, our bank has changed. Please use these new details for invoice F-2611. Kind regards.*

The amount, €18,400, matches the order. The email passed the spam filter, no warning banner, no spelling mistakes. The new account is in another country, but suppliers change banks all the time. You enter the new details, the payment goes out at noon.

Three weeks later, the real supplier calls: they haven't been paid.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-10-la-facture/?embed=1&lang=en&subs=1" title="Ordinary Attacks, episode 10: the invoice with the new bank details" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*The episode in 93 seconds (sound on, subtitles included). French and Italian are in the control bar.*

## What really happened

- **Two tech giants, 2013 to 2015.** A fraudster registered a company with the same name as a real Taiwanese hardware manufacturer that supplied both Facebook and Google, opened bank accounts in its name and sent fake invoices, contracts and letters from look-alike email addresses. The two companies wired about [$99 million and $23 million](https://www.securityweek.com/lithuanian-man-sentenced-prison-over-bec-scheme-targeting-facebook-google/) before it was noticed. He was sentenced to five years in prison in 2019; most of the money was recovered, after years of legal work.
- **Billions a year.** The FBI's Internet Crime Complaint Center calls it *business email compromise*. In 2024 it received 21,442 complaints and recorded [$2.77 billion in reported losses](https://www.ic3.gov/AnnualReport/Reports/2024_IC3Report.pdf), the second-costliest type of fraud after investment scams. And those are only the cases reported in the US.

If it worked on companies with whole security teams, it can work on a bakery, a medical practice or a town hall. The trick isn't technical. It's a change of bank details that nobody verifies.

## How it works, without jargon

There are two ways to send that email, and they lead to the same place.

1. **A look-alike domain.** The fraudster buys an address almost identical to the supplier's: `fournitures-amaud.fr` instead of `fournitures-arnaud.fr` (an *rn* became an *m*), a hyphen added, `.com` instead of `.fr`. Then they set it up properly. The email checks your mail server runs (SPF, DKIM, DMARC) **all pass**, because the email really does come from that domain. These checks prove the email comes from the domain it claims, not that the domain is the one you know. Authenticated does not mean ours.
2. **The supplier's real mailbox, hacked.** Even simpler: the fraudster steals the password of someone at the supplier (a fake login page, [episode 4](/your-password-has-expired-the-fake-text-from-it/); a reused password, [episode 6](/one-password-a-thousand-doors/)), reads the conversations for a few weeks, and replies in a real thread at the right moment, from the real address.

```mermaid
flowchart LR
  A[Fake or hacked supplier email] --> B[New bank details]
  B --> C{Verified outside email?}
  C -- No --> D[Payment to the fraudster]
  C -- Yes: callback on a known number --> E[Fraud stopped]
```

In both cases, **nothing in the email itself** can tell you for sure. The only check that works is through another channel: call the supplier back on a number **you already had** (an old invoice, the contract, your supplier database), never the one in the email, which may lead to the fraudster.

<details>
<summary><strong>For the technical readers</strong></summary>

- **Protect your own domain** so it can't be spoofed directly: SPF listing your real senders, DKIM on every sending service, and DMARC moved progressively from `p=none` to `p=quarantine` then `p=reject`, using the aggregate reports to find legitimate senders first (newsletter, invoicing software, CRM). This doesn't stop look-alikes, but it stops the cheapest attack.
- **Spot look-alikes on the receiving side**: flag first-time senders and domains registered recently, show a visible "external" banner, and use your mail gateway's look-alike/cousin-domain detection against your own domain and your main suppliers' domains.
- **Watch your own domain's cousins**: certificate transparency logs and domain registration monitoring reveal look-alikes of your name, often before they're used. Registering the most obvious ones yourself is cheap.
- **Mailbox compromise** shows in the audit logs: new inbox rules (forward, move to RSS or archive), logins from new countries, OAuth grants to unknown apps. Phishing-resistant MFA ([episode 4](/your-password-has-expired-the-fake-text-from-it/)) on accounts that handle payments.
- **In the ERP or banking tool**: any change of a supplier's bank details triggers a hold, a callback task and a second approver; many banks also offer payee name checks (Verification of Payee in the UK, and in the EU since October 2025 for euro transfers).
</details>

## Why it works

- **It looks exactly like normal work.** Suppliers do change banks. Invoices do arrive by email. Nothing is out of place.
- **The email checks reassure everyone.** No warning, no spam folder: everything says "legitimate".
- **Timing.** The message arrives at the end of the month, before a holiday, when an invoice is actually expected, because the fraudster read the real exchanges.
- **Pressure, gently applied.** "Our old account is closed, the payment will bounce, please update today."
- **Nobody owns the verification.** Accounts payable thinks purchasing checked, purchasing thinks the bank checks, and for years the bank only checked the account number.

## The signs

- **A change of bank details**, by email, whatever the reason given. This alone is the sign.
- A new account **in another country** or another name than the supplier's.
- **Urgency or secrecy**: "today", "the old account is closed", "don't call, I'm in meetings".
- A sender address that is **almost** right, or a reply-to address different from the sender.
- An unusual **phone number** in the signature, or one that differs from your records.

## What to do

**For you**
1. New bank details in an email: **call the supplier back** on the number you already have, never the one in the message, and confirm the details out loud.
2. Never update bank details from an email alone, even if it comes from someone you know, even if it's urgent.
3. If something feels off, tell your manager. A day's delay costs less than a payment lost.

**For your team or company**
1. Write the rule down: **no change of bank details without a callback** to a known number, recorded in the supplier file.
2. **Two people** approve any change of bank details, and the first payment to new details.
3. Tell your own clients **how you'll never change your bank details** (by email alone), on your invoices and your website. It protects them, and your reputation.

**If you're technical**
1. Publish SPF, DKIM and a DMARC policy at `p=reject` for your domain once the reports are clean.
2. Flag look-alike domains, recently registered domains and first-time senders in the mail client.
3. Make a bank detail change in the ERP a blocking workflow: hold, callback task, second approver.

## If it already happened

- **Call your bank immediately**, not tomorrow: ask for a recall of the transfer. In the first hours or days, the money can sometimes be frozen at the receiving bank.
- **File a complaint** with the police, and report it: in France on [Cybermalveillance.gouv.fr](https://www.cybermalveillance.gouv.fr/) and with your bank's fraud team; in the US at [ic3.gov](https://www.ic3.gov/).
- **Warn the real supplier**: their mailbox may be hacked, and their other clients are being targeted too.
- **Check your own mailboxes** for inbox rules and unknown logins: the fraudster may have read your side too.
- **Keep everything**: the email with its full headers, the invoice, the bank confirmations.

## Live it in BREACH

The [BREACH](https://breach.insertnocoin.eu/) side series **The look-alike domain** follows a small accounting firm whose clients receive fake invoices with a new IBAN. In **1. The invoice that changes bank**, you read the headers of the fake email, see SPF, DKIM and DMARC pass, query the domain's whois and understand why "authenticated" does not mean "ours". **2. Our own name** has the fraudsters use the firm's real domain: you read its policy with `dig` and harden SPF and DMARC without breaking the newsletter. **3. What the website tells** asks how the fraudsters knew who pays the invoices and with which software, and has you reduce what the firm publishes.

{{< alert "circle-info" >}}
**Takeaway**

- Any change of bank details by email is suspect until verified outside email.
- Call back on a number you already had, never the one in the message.
- Authenticated does not mean ours: the email checks prove where it comes from, not that it's who you know.
{{< /alert >}}

*Next episode, Tuesday: the living-room camera.*

## Sources

- SecurityWeek, [Lithuanian man sentenced to prison over BEC scheme targeting Facebook, Google](https://www.securityweek.com/lithuanian-man-sentenced-prison-over-bec-scheme-targeting-facebook-google/) (December 2019)
- FBI Internet Crime Complaint Center, [2024 Internet Crime Report](https://www.ic3.gov/AnnualReport/Reports/2024_IC3Report.pdf) (April 2025)
