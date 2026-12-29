/* Offer to Keys: starter templates. {{field}} merges a detail. {{#flag}}...{{/flag}} keeps the text only when the flag is true, {{^flag}} only when it is not. */
(function () {
const T = [];
const t = (id, name, cat, side, st, body) => T.push({ id, name, cat, side, st, body: body.trim() });

t('care', 'Client care letter', 'Client', 'both', 1, `
{{my_firm}}
{{today}}
Our ref: {{my_ref}}

Dear {{client}}

Your {{sale_or_purchase}} of {{address}}

Thank you for asking us to act for you. This letter explains what we will do, what it will cost and how to reach us.

What we will do
We will handle the legal work on your {{sale_or_purchase}} from now until {{#buying}}you are registered as the owner{{/buying}}{{#selling}}your sale has completed and any mortgage on the property has been paid off{{/selling}}.

What we will not do
We cannot advise on the condition or value of the property, on whether a mortgage is right for you, or on tax planning. {{#buying}}We strongly recommend an independent survey.{{/buying}}

What it will cost
Our fee is £{{my_fee}} plus VAT. You will also need to pay the following to other people: [list searches, Land Registry fees, bank transfer fees{{#buying}}, tax{{/buying}}{{#leasehold}}, managing agent's fees{{/leasehold}}]. We will tell you straight away if anything changes.

Who is doing the work
{{my_name}}, {{my_role}}, will look after your file. You can call {{my_phone}} or email {{my_email}}.

What we need from you now
1. Photo ID and proof of address for each of you.
2. The signed copy of our terms.
{{#buying}}3. Evidence of where your money is coming from, with six months of bank statements.
{{/buying}}{{#gift}}4. The gift letter, ID and bank statements from the person giving you money.
{{/gift}}{{#selling}}3. The property forms, filled in as fully as you can.
{{/selling}}{{#leasehold}}Please also send your most recent service charge and ground rent demands, if you have them.
{{/leasehold}}
Bank details and fraud
We will never change our bank details by email. If you get a message saying we have, ring us on {{my_phone}} before you do anything.

If you are unhappy
Please tell {{my_name}} first. If we cannot put it right, you can complain to [name of partner] and then to the Legal Ombudsman.

Yours sincerely

{{my_name}}
{{my_firm}}`);

t('redeem', 'Request a redemption figure', 'Lender', 'sell', 1, `
{{today}}
Our ref: {{my_ref}}

Dear {{lender}}

{{client}}, {{address}}
Mortgage account: {{mortgage_ac}}

We act for the borrower on the sale of this property.

Please send us a redemption statement calculated to {{completion_date}} showing:
1. the full amount needed to repay this account;
2. the amount needed to repay every other loan secured on this property, with account numbers;
3. any early repayment charge and discharge fee;
4. the daily rate of interest after that date; and
5. the bank details and reference to use for payment.

We will rely on your figures when we give our professional undertaking to repay the mortgage. Please also confirm whether you will discharge it electronically.

Yours faithfully

{{my_name}}
{{my_firm}}`);

t('pack', 'Send the contract pack', 'Other side', 'sell', 2, `
{{today}}
Our ref: {{my_ref}}

Dear {{other_firm}}

{{address}}
Our client: {{client}}. Your client: {{other_party}}
Price: {{price}}

We act for the seller and enclose:
1. draft contract for approval;
2. {{#registered}}official copies of the register and title plan for title {{title_no}}, with the documents it refers to{{/registered}}{{#unregistered}}epitome of title and index map search result{{/unregistered}};
3. TA6 property information form and TA10 fittings and contents form;
{{#leasehold}}4. the lease, TA7 and management pack (or confirmation that it has been ordered);
{{/leasehold}}{{#works}}5. planning, building regulations and guarantee documents for the works;
{{/works}}
Please tell us whether your client needs a mortgage, whether they have a related sale, and the timescale they are hoping for. We propose to adopt the Law Society Conveyancing Protocol.

{{#executor}}The seller is a personal representative. Limited title guarantee will be given{{^granted}} and completion cannot take place until the grant has been issued{{/granted}}.
{{/executor}}{{#tenant}}The property is currently let. We will confirm separately whether it is sold with vacant possession.
{{/tenant}}
Yours faithfully

{{my_name}}
{{my_firm}}`);

t('gift', 'Gift letter for the giver to sign', 'Client', 'buy', 1, `
{{today}}

To {{my_firm}} and {{lender}}

Purchase of {{address}} by {{client}}

I am giving £{{gift_amount}} to {{client}} towards this purchase.

1. My relationship to the buyer is: {{giver_relationship}}
2. This is a gift. It is not a loan and I do not expect it to be repaid.
3. I will not have any share in the property or any right to live there.
4. I am not bankrupt, and making this gift will not leave me unable to pay my debts.
5. The money comes from: {{giver_source}}. I enclose evidence.

I understand that you are not acting for me and that I can take my own legal advice.

Signed: ______________________
Name:
Address:
Date:`);

t('enquiries', 'Enquiries before contract', 'Other side', 'buy', 3, `
{{today}}
Our ref: {{my_ref}}

Dear {{other_firm}}

{{address}}
Our client: {{client}}

We have reviewed the contract papers and would be grateful for your client's replies to the following.

{{enquiries}}

These arise from the documents supplied for this property. Please let us have replies as they become available, not all together.

Yours faithfully

{{my_name}}
{{my_firm}}`);

t('report', 'Report on title', 'Client', 'buy', 4, `
{{my_firm}}
{{today}}

REPORT ON {{address}}
Prepared for {{client}}

Please read this before you sign anything. It explains what you are buying, what comes with it, and what could cause you a problem.

1. The things to think hardest about
{{findings}}

2. What you are buying
Price: {{price}}. {{#freehold}}The property is freehold: you will own it outright with no end date.{{/freehold}}{{#leasehold}}The property is leasehold. You will own the right to live there for [years] more years, on the terms in section 5.{{/leasehold}}
{{#registered}}It is registered under title number {{title_no}}.{{/registered}}{{#unregistered}}It has never been registered. We will register it after you buy.{{/unregistered}}
Please check the enclosed plan against what you saw. Tell us at once if anything looks different.

3. Rights and restrictions
[Set out the rights that benefit the property, the rights others have over it, and each covenant in plain words.]

4. What the searches showed
[Local authority, drainage, environmental and any others.]
{{#leasehold}}
5. The lease
Ground rent: [amount and reviews]. Service charge: [last three years]. Planned works: [details]. Main rules: [pets, letting, alterations].
{{/leasehold}}
6. The contract
You will pay a deposit of {{deposit}} on exchange. From then on you are committed. If you do not complete, you can lose the deposit and be asked for more. You must insure the property from the day of exchange{{#newbuild}} unless the developer keeps the risk{{/newbuild}}.
{{#mortgage}}
7. Your mortgage
Your lender is {{lender}}. You must keep up the payments, insure and repair the property, and ask before you let or alter it. Your home may be repossessed if you do not. Your special conditions are: [conditions].
{{/mortgage}}{{#joint}}
8. How you will own it
You need to choose between joint tenants (the survivor gets everything) and tenants in common (separate shares). Please return the enclosed form signed by each of you.
{{/joint}}
What we need from you
Your questions, the signed contract (not dated), and the deposit in cleared funds.

{{my_name}}
{{my_firm}}`);

t('memo', 'Memorandum of exchange', 'File note', 'both', 5, `
MEMORANDUM OF EXCHANGE

Property: {{address}}
Seller: {{seller}}
Buyer: {{buyer}}
Price: {{price}}

Formula used: {{formula}}
Date and time of exchange: {{exchange_date}} at {{exchange_time}}
Completion date: {{completion_date}}
Latest time for completion: {{completion_time}}

Deposit: {{deposit}}
Held by: {{deposit_holder}} as stakeholder

Agreed changes to the formula or contract:
{{variations}}

Contracts compared word for word: yes / no
Fittings list attached to both parts: yes / no
Client's authority to exchange today: yes, given on ____________

Our conveyancer: {{my_name}}, {{my_firm}}
Other side: {{other_person}}, {{other_firm}}

Signed: ______________________`);

t('undertaking', 'Undertaking to redeem', 'Other side', 'sell', 6, `
{{today}}

Dear {{other_firm}}

{{address}}

In consideration of your completing the purchase of this property today, we undertake:

1. to pay to {{lender}} the money needed to discharge the registered charge dated {{charge_date}}; and
2. to send you confirmation of the discharge as soon as we receive it from the lender.

This undertaking is limited to the charge named above. It takes effect only if completion happens through this firm.

Yours faithfully

{{my_name}}
{{my_firm}}`);

t('reqs', 'Completion questions', 'Other side', 'buy', 6, `
{{today}}

Dear {{other_firm}}

{{address}}
Completion: {{completion_date}}

Please confirm:
1. that the replies in the TA6 and to our enquiries are still true;
2. that vacant possession will be given{{#tenant}}, or the terms on which the tenants remain{{/tenant}};
3. where and when the keys can be collected;
4. the exact amount needed to complete, with a statement of any apportionments;
5. your client account details. We will verify these by phone;
6. that you will undertake to redeem each registered charge, naming the lender and date of each; and
7. which documents you will send on completion{{#leasehold}}, including the certificate needed for the restriction, share certificate and up-to-date receipts{{/leasehold}}.

Do you agree to adopt the Law Society Code for Completion by Post?

Yours faithfully

{{my_name}}
{{my_firm}}`);

t('exchanged', 'You have exchanged', 'Client', 'both', 5, `
Dear {{client}}

Good news: contracts were exchanged today on {{address}}. Your {{sale_or_purchase}} is now legally binding, and completion is fixed for {{completion_date}}.

What to do now
{{#buying}}- Start your buildings insurance today. The property is at your risk from now.
- Book your removals.
- Have the balance ready. We will send the exact figure and our bank details. Ring us to check them before you pay.
{{/buying}}{{#selling}}- Book your removals. The property has to be empty by {{completion_time}} on the day.
- Keep your insurance and mortgage payments going until completion.
- Arrange final meter readings and tell the council.
{{/selling}}
Call me on {{my_phone}} with any questions.

{{my_name}}`);

t('update', 'Weekly update', 'Client', 'both', 3, `
Dear {{client}}

A quick update on {{address}}.

Done since last time:
{{done_recent}}

What we are waiting for:
{{waiting}}

What happens next:
{{next}}

Best wishes

{{my_name}}
{{my_phone}}`);

t('chase', 'Chase the other side', 'Other side', 'both', 3, `
Dear {{other_firm}}

{{address}}

We are still waiting for the following:

{{waiting}}

Please let us know when we can expect each one. If something is holding you up, a short call may help: {{my_phone}}.

Yours faithfully

{{my_name}}
{{my_firm}}`);

t('notice', 'Notice to complete', 'Other side', 'both', 7, `
NOTICE TO COMPLETE

To: {{other_party}}, care of {{other_firm}}
Property: {{address}}
Contract dated: {{exchange_date}}
Completion date in the contract: {{completion_date}}

On behalf of {{client}} we give you notice that:

1. completion did not take place on the date fixed by the contract;
2. our client is ready, able and willing to complete; and
3. we require you to complete the contract in accordance with its terms and the condition governing notices to complete.

If you do not, our client will use the remedies the contract gives.

Dated: {{today}}

{{my_name}}
{{my_firm}}
for {{client}}

[Check before sending: which edition of the conditions applies, how the notice must be served, and that your client really can complete today.]`);

t('completed', 'You have completed', 'Client', 'both', 7, `
Dear {{client}}

Congratulations. Your {{sale_or_purchase}} of {{address}} completed today.

{{#buying}}The keys are ready to collect from the estate agent. Take meter readings, find the stopcock, and check the fittings list as you walk round.

We will now file your tax return and register you as the owner. The Land Registry can take many months, but you are protected while you wait. Please tell us if you plan to sell or remortgage before we confirm it is done.{{/buying}}{{#selling}}We are paying off your mortgage today and will send the balance to your account. Please cancel your buildings insurance, and send final readings to your suppliers.{{/selling}}{{#notmain}}

Remember that Capital Gains Tax may be due and has to be reported within 60 days. Please speak to your accountant this week.{{/notmain}}

Thank you for letting us help.

{{my_name}}
{{my_firm}}`);

window.OTK.TEMPLATES = T;
window.OTK.FIELDS = [
  ['client', 'Client\'s full name'], ['address', 'Property address'], ['price', 'Price'], ['deposit', 'Deposit'], ['title_no', 'Title number'],
  ['other_party', 'Other party\'s name'], ['other_firm', 'Other side\'s firm'], ['other_person', 'Person at the other firm'], ['seller', 'Seller'], ['buyer', 'Buyer'],
  ['lender', 'Lender'], ['mortgage_ac', 'Mortgage account number'], ['charge_date', 'Date of the charge'], ['exchange_date', 'Exchange date'], ['completion_date', 'Completion date'],
  ['completion_time', 'Latest time on the day'], ['sale_or_purchase', '"sale" or "purchase"'], ['today', 'Today\'s date'],
  ['my_name', 'Your name'], ['my_role', 'Your job title'], ['my_firm', 'Your firm'], ['my_phone', 'Your phone'], ['my_email', 'Your email'], ['my_ref', 'Your reference'], ['my_fee', 'Your fee'],
  ['enquiries', 'List: enquiries from the file and title'], ['findings', 'List: points to report'], ['waiting', 'List: steps you are waiting on'], ['next', 'List: next steps'], ['done_recent', 'List: recently done']
];
})();
