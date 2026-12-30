/* Offer to Keys: the guided route. Every step is written twice: `p` + `y` for someone moving home, `d` for the person running the file.
   S(id, stage, title, plain-English why, [what the conveyancer does], what the client does, {if, due, miss, prob, letter}) */
window.OTK = window.OTK || {};
(function () {
const STAGES = [
  { n: 1, t: 'Get set up', s: 'Prove who you are, agree the price of the work, open the file.' },
  { n: 2, t: 'The contract pack', s: 'The seller proves they own it and describes what is being sold.' },
  { n: 3, t: 'Check everything', s: 'Searches, survey, title and questions. Nobody is committed yet.' },
  { n: 4, t: 'Report and sign', s: 'The findings are explained, then both sides sign their own copy.' },
  { n: 5, t: 'Exchange', s: 'A phone call that makes the deal legally binding.' },
  { n: 6, t: 'Ready the money', s: 'Final searches, the transfer deed and every pound lined up.' },
  { n: 7, t: 'Completion day', s: 'Money moves, keys are released, ownership changes hands.' },
  { n: 8, t: 'After the keys', s: 'Pay off the old mortgage, file the tax, register the new owner.' }
];

/* What can be true about each side of a matter. g = group heading in the setup form. */
const FLAGS = {
  sell: [
    ['mortgage', 'There is a mortgage to pay off', 'Money'],
    ['tight', 'The sale price may not cover everything owed', 'Money'],
    ['notmain', 'It has not always been the seller\'s main home', 'Money'],
    ['joint', 'More than one owner', 'People'],
    ['executor', 'The owner has died and executors are selling', 'People'],
    ['survivor', 'A joint owner has died and the other is selling', 'People'],
    ['separating', 'The owners are separating or divorcing', 'People'],
    ['occupier', 'Another adult lives there who is not an owner', 'People'],
    ['attorney', 'Someone will sign under a power of attorney', 'People'],
    ['company', 'The seller is a company', 'People'],
    ['tenant', 'Tenants live there', 'Property'],
    ['works', 'Extension, loft room, new windows or other works', 'Property'],
    ['part', 'Only part of the land is being sold', 'Property'],
    ['estate', 'Estate or management charges on a freehold', 'Property'],
    ['highrise', 'The block is 11m+ or 5+ storeys', 'Property'],
    ['solar', 'Solar panels on the roof', 'Property'],
    ['septic', 'Septic tank or private drainage', 'Property']
  ],
  buy: [
    ['mortgage', 'Buying with a mortgage', 'Money'],
    ['gift', 'Part of the money is a gift', 'Money'],
    ['lisa', 'Using a Lifetime ISA', 'Money'],
    ['ftb', 'Every buyer is a first-time buyer', 'Money'],
    ['additional', 'Will own another home when this completes', 'Money'],
    ['nonres', 'A buyer lives outside the UK', 'Money'],
    ['joint', 'More than one buyer', 'People'],
    ['occupier', 'Another adult will live there but not own it', 'People'],
    ['attorney', 'Someone will sign under a power of attorney', 'People'],
    ['newbuild', 'Brand new home from a developer', 'Property'],
    ['auction', 'Buying at auction', 'Property'],
    ['shared', 'Shared ownership', 'Property'],
    ['part', 'Buying part of a larger title', 'Property'],
    ['works', 'It has been extended or altered', 'Property'],
    ['listed', 'Listed, or in a conservation area', 'Property'],
    ['estate', 'Estate or management charges on a freehold', 'Property'],
    ['highrise', 'The block is 11m+ or 5+ storeys', 'Property'],
    ['tenant', 'Tenants live there now', 'Property'],
    ['septic', 'Septic tank or private drainage', 'Property'],
    ['mining', 'A mining, brine or quarrying area', 'Property'],
    ['deadseller', 'The seller is an executor', 'Property']
  ]
};

const steps = [];
let side = 'sell';
const S = (id, st, t, p, d, y, o) => steps.push(Object.assign({ id: side + '-' + id, side, st, t, p, d, y }, o || {}));
const F = f => f.ten === 'F', L = f => f.ten === 'L', U = f => !f.reg;
const has = k => f => f.x.includes(k);

/* ============ SELLING ============ */
S('care', 1, 'Agree the terms and the cost',
  'Before any work starts, the conveyancer has to tell the seller in writing what they will do, what it will cost and who to complain to. The estimate should include everyone else\'s charges too, such as Land Registry fees and VAT.',
  ['Send the client care letter with terms of engagement and an itemised estimate: fees, VAT, disbursements, bank transfer fees.', 'Say when the estimate could change, and update it promptly if it does.', 'Get a signed copy back before doing chargeable work.', 'Open the file with a checklist at the front so anyone can pick it up.'],
  'Read the estimate and ask what is not included. Sign and return the terms.', { letter: 'care' });
S('id', 1, 'Prove identity and the right to sell',
  'Property is a favourite way to clean dirty money, and criminals do try to sell homes they do not own. So everyone is checked, even people the conveyancer has known for years.',
  ['Identify every owner with photo ID plus proof of address, or a digital identity check.', 'Match the names to the ownership section of the register, character by character.', 'Complete and save a risk assessment for this client and this matter.', 'Look harder at empty, mortgage-free or tenanted homes, and at owners who live elsewhere. These are the usual targets for impersonation fraud.', 'Meet or ring anyone who may be vulnerable on their own, and check they understand and are not under pressure.'],
  'Have your passport or driving licence and a recent bill ready. If your name has changed since you bought, dig out the certificate.', { prob: ['name', 'capacity', 'fraud'] });
S('mort', 1, 'Find out what is owed on the property',
  'The mortgage has to be paid off from the sale money on completion day, so the first job is making sure the sale price is enough. People often forget a second loan secured on the house.',
  ['Ask for the lender, account number and any second or further loans.', 'Request an indicative redemption figure covering every loan secured on the property, with the daily interest rate.', 'Look for early repayment charges and tell the client about them now.', 'Check whether the lender will deal with your firm on a sale.'],
  'Find your mortgage account number. Ask your lender about early repayment charges and whether you can move the deal to your next home.', { if: has('mortgage'), letter: 'redeem', prob: ['shortfall', 'charge2'] });
S('tight', 1, 'Test whether the sale can afford to complete',
  'If the mortgage, agent and legal fees come to more than the sale price, the seller has to find the difference or get the lender to agree. Finding out on completion day is a disaster, because the buyer has been promised a clear title.',
  ['Fill in the Money page with the redemption figure, agent\'s fee and costs.', 'If there is a gap, ask how it will be covered and get the cash in before exchange.', 'If the lender must accept less than it is owed, get written consent to release the charge before exchange.'],
  'Be honest about every loan and card secured on the house.', { if: has('tight'), prob: ['shortfall'] });
S('grant', 1, 'Get the grant of probate moving',
  'Executors can market a home straight away, but they cannot hand over legal ownership until the court issues a grant of probate (or letters of administration if there was no will).',
  ['Ask whether the grant has been applied for, and for an official copy when it arrives.', 'Take the seller names for the contract exactly from the grant. All proving executors must sign.', 'Plan to give limited title guarantee.', 'Tell the buyer\'s side the position on day one so nobody books a van.'],
  'Apply for probate as early as you can. Tell your buyer it is outstanding.', { if: has('executor'), prob: ['died'] });
S('surv', 1, 'Deal with the owner who has died',
  'If the couple owned as joint tenants, the survivor already owns everything and only a death certificate is needed. If they owned as tenants in common, the share of the person who died belongs to their estate, and a second person must sign so the buyer is protected.',
  ['Get an official copy of the death certificate.', 'Look for a Form A restriction on the register. If there is one, arrange for a second trustee to be appointed in the transfer or by deed.', 'If the survivor now owns the whole beneficial share, gather the evidence to cancel the restriction (form ST5 or a statutory declaration).'],
  'Send the death certificate and the will, if there is one.', { if: has('survivor'), prob: ['codied', 'forma'] });
S('sep', 1, 'Agree how the split will work',
  'Both legal owners must sign, whatever has happened between them. A spouse who is not on the title can still register home rights and stop the sale.',
  ['Work out whether you can act for both. If their interests conflict, one of them needs their own lawyer.', 'Get signed instructions from both on the price and on where the money goes.', 'Check for a home rights notice, and plan its removal (form HR4) before exchange.', 'If there is a court order, read it before drafting anything.'],
  'Try to agree in writing who gets what. If you cannot, the money can wait in the solicitor\'s account while you sort it out.', { if: has('separating'), prob: ['divorce'] });
S('poaS', 1, 'Check the power of attorney works',
  'A power of attorney lets someone else sign. The type matters, and so does the number of people: when two people own a home, one co-owner acting for the other usually cannot give the buyer a safe receipt alone.',
  ['Get a certified copy of every page. A lasting power must be registered with the Office of the Public Guardian.', 'If the power is over 12 months old, line up evidence that nobody knew it had been revoked.', 'If the attorney is also the only other owner, bring in another trustee to sign.', 'Identify both the attorney and the person they act for.'],
  'Find the original document. A lasting power is no use until it is registered.', { if: has('attorney'), prob: ['poa'] });
S('coS', 1, 'Check the company can sell',
  'A company sells through its directors, and its lenders may hold charges that do not appear on the property\'s own register.',
  ['Search Companies House: is it active, who are the directors, are there fixed or floating charges?', 'Get a letter of non-crystallisation from any floating charge holder.', 'Confirm how it will sign: two authorised signatories, or one director with a witness.', 'If it was formed abroad, check it is on the Register of Overseas Entities.'],
  'Provide the company number and the names of the people who will sign.', { if: has('company'), prob: ['company'] });
S('tenS', 1, 'Decide: sell with the tenants, or wait for them to leave',
  'In England a landlord can no longer use a "no fault" section 21 notice. To sell an empty home, the landlord must use the selling ground (Ground 1A): at least four months\' notice, not ending inside the first 12 months of the tenancy, then court if the tenants stay.',
  ['Get the tenancy agreement, deposit certificate, safety certificates and rent record.', 'If selling empty, do not exchange until the tenants have actually gone.', 'If selling with tenants in, the contract must say so and rent gets apportioned.', 'Warn the client: after using Ground 1A they cannot re-let for 12 months from the end of the notice.', 'Wales has its own system of occupation contracts. Do not use the English notices there.'],
  'Speak to your tenants early. Do not promise a buyer an empty house until it is one.', { if: has('tenant'), prob: ['tenant'] });
S('cgt', 1, 'Flag Capital Gains Tax',
  'Selling your only home is normally tax free. If it was ever let, was a second home or was inherited and grew in value, tax may be due, and it has to be reported within 60 days of completion.',
  ['Tell the client in writing to take tax advice. Do not calculate it for them unless you are qualified to.', 'Diarise 60 days from completion.', 'Current rates are 18% or 24% with a £3,000 yearly allowance (2026/27).'],
  'Ask an accountant now, while there is time to find receipts for improvements.', { if: has('notmain') });

S('forms', 2, 'Fill in the property forms',
  'The seller answers a long set of questions about boundaries, disputes, works, flooding and services (form TA6), and lists what stays and what goes (form TA10). These answers are promises the buyer can rely on. A careless answer can cost thousands years later.',
  ['Send the current versions: TA6 (6th edition), TA10, and TA7 if leasehold.', 'Check each answer against the title, the agent\'s particulars and the papers. Query anything that does not match.', 'Do not let "not known" stand if the client clearly does know.', 'Tell the client to update you if anything changes before completion.'],
  'Answer honestly and fully. If you had an argument with a neighbour, say so. Go room by room for the fittings list.', { prob: ['misrep'] });
S('oc', 2, 'Get up-to-date title documents',
  'The Land Registry keeps the official record of who owns each registered property. A fresh copy shows the owner, the land on a plan, and anything that limits or burdens it.',
  ['Download the register, the title plan and every document the register refers to (£7 each online).', 'Check the class of title: absolute is best.', 'List every charge, restriction and notice, and how each will be cleared. Paste the register into the Title page here and it will flag them for you.', 'Put second charges on the front of the file. Missing one is a classic, expensive mistake.'],
  'Look at the plan. Does the red line match your garden as you know it?', { if: f => f.reg, prob: ['charge2', 'boundary', 'forma', 'notice'] });
S('epit', 2, 'Build the epitome of title',
  'This home has never been registered, so ownership is proved the old way: with the deeds themselves. The seller\'s side copies them into a numbered bundle that starts with a good root, a deed at least 15 years old.',
  ['Find the originals. They may be with a lender, a bank, a past solicitor or in the loft.', 'Pick a root of title at least 15 years old, ideally a conveyance on sale.', 'Copy every deed since, with land charges results, plus older deeds that created covenants or rights.', 'Do an index map search (SIM) to prove nobody has registered any of it.', 'Consider registering voluntarily first. It costs less than a compulsory first registration and removes the doubt.'],
  'Hunt for the deeds now. They cannot be downloaded or replaced.', { if: U, prob: ['unreg', 'lost'] });
S('papers', 2, 'Collect the paperwork for works',
  'Buyers and lenders want proof that extensions, windows, wiring and boilers were done properly. Missing certificates are one of the most common causes of delay.',
  ['Ask for planning permission, building regulations completion certificates and guarantees.', 'Windows since April 2002 need FENSA, CERTASS or council sign-off. Notifiable electrics since January 2005 need a certificate too.', 'Get a price for copies or for indemnity insurance where something is missing.', 'Tell the client not to ring the council until you have advised them. It can make insurance impossible.'],
  'Check the kitchen drawer, your email and the council\'s website for certificates.', { if: has('works'), prob: ['nobr', 'nopp', 'fensa'] });
S('lpack', 2, 'Order the management pack',
  'For a leasehold home, the freeholder or managing agent holds the information a buyer needs: service charge accounts, insurance, planned works. They charge for it and they can be slow, so order it first.',
  ['Get the lease, any deeds of variation, and the last ground rent receipt.', 'Order the LPE1 pack from the managing agent and pay up front.', 'Ask for three years of accounts, the current budget, the buildings insurance schedule and any section 20 notices.', 'Check the lease for consent to sell, a deed of covenant or a certificate of compliance.'],
  'Pay for the pack as soon as you accept an offer. This is the biggest delay you can remove.', { if: L, prob: ['pack', 'shortlease', 'groundrent', 'consent'] });
S('bsaS', 2, 'Find the building safety paperwork',
  'In taller blocks in England, most leaseholders are protected from the cost of fixing old fire safety defects. The proof is a pair of certificates, one from the leaseholder and one from the landlord.',
  ['Find or complete the leaseholder deed of certificate and send it to the landlord with proof of delivery.', 'Ask for the landlord\'s certificate. They have four weeks.', 'Get the fire risk assessment, the external wall report if there is one, and the remediation plan.', 'Check whether it is a registered higher-risk building (18m or 7 storeys).'],
  'Ask your managing agent what fire safety work is planned and who is paying.', { if: f => L(f) && f.x.includes('highrise'), prob: ['cladding'] });
S('estS', 2, 'Get the estate charge information',
  'Some freehold homes pay towards private roads or shared green space. The buyer needs the accounts, and the Land Registry may refuse to register them until the estate company signs a certificate.',
  ['Read the restriction on the register for the exact certificate wording.', 'Ask the estate company for an information pack, any arrears and its transfer requirements (often a deed of covenant).', 'Find out its fees and turnaround time.'],
  'Find your latest estate charge bill and the company\'s contact details.', { if: f => F(f) && f.x.includes('estate'), prob: ['rentcharge'] });
S('solS', 2, 'Find out who owns the solar panels',
  'If the seller bought the panels, it is simple. If a company put them up for free, it probably holds a 25-year lease of the roof that the buyer and their lender must accept.',
  ['Get the lease or the purchase invoice, the MCS certificate and the feed-in tariff papers.', 'Prepare the assignment of any tariff to the buyer.', 'If there is a roof lease, check it for lender consent and removal terms.'],
  'Find the installation paperwork and tariff details.', { if: has('solar'), prob: ['solar'] });
S('sepS', 2, 'Check the private drainage is legal',
  'Septic tanks may no longer empty into a ditch or stream. A system that does has to be replaced or upgraded, and buyers will want to know who pays.',
  ['Find out where it drains, when it was last emptied and whether it is shared.', 'Check whether it meets the general binding rules (England) or needs a permit. In Wales it must be registered with Natural Resources Wales instead.', 'Make sure there are rights to use and repair any pipes on other land.'],
  'Find the last emptying receipt and any installation papers.', { if: has('septic'), prob: ['septic'] });
S('occS', 2, 'Get other adults to agree to leave',
  'Someone who lives in a home and has paid towards it can have a right to stay, even though their name is nowhere on the deeds. So they sign too.',
  ['Name every occupier over 17 in the contract, and have them sign to release any rights and agree to move out.', 'Do not advise them yourself. Tell them in writing to take their own advice.'],
  'Tell your conveyancer about grown-up children, parents and partners living with you.', { if: has('occupier'), prob: ['occupier'] });
S('draft', 2, 'Draft the contract',
  'The contract sets out who is selling what to whom, and for how much. Nearly every home sale in England and Wales uses the same printed rulebook, the Standard Conditions of Sale, with the particulars added on the front.',
  ['Copy the seller\'s name and the property description from the register. Leave the date and completion date blank.', 'Disclose every covenant and right the buyer will be bound by.', 'Choose the title guarantee: full for an ordinary owner, limited for executors and trustees.', 'Add special conditions only where this sale needs them.', 'If the seller promised to obey covenants when they bought, require an indemnity covenant from the buyer.'],
  'Check the price, the names and the plan.', { prob: ['covbreach'] });
S('draftpart', 2, 'Draw the line and write the new rights',
  'Splitting a title means deciding exactly where the new boundary runs and which rights each half needs over the other: access, drains, light, support.',
  ['Get a Land Registry compliant plan, scaled, with the sold land edged in colour.', 'Write new rights, reservations and covenants into the contract and a TP1 transfer.', 'Get the lender\'s consent to release the part being sold (form DS3).', 'Check for overage, and for planning conditions that tie the land together.'],
  'Walk the line with a tape measure and mark it with pegs.', { if: has('part'), prob: ['boundary', 'access'] });
S('send', 2, 'Send the pack to the buyer\'s side',
  'This is the starting gun for the buyer\'s conveyancer. A complete pack on day one saves weeks.',
  ['Send the draft contract, title documents, TA6, TA10, certificates and any leasehold papers together.', 'Confirm whether you are both following the Law Society Protocol.', 'Ask about the buyer\'s mortgage, their own sale and their timescale.'],
  'Ask your conveyancer to tell you the day it goes out.', { letter: 'pack' });

S('enqS', 3, 'Answer the buyer\'s questions',
  'The buyer\'s conveyancer reads everything and asks about whatever is missing or odd. The answers can be relied on, so they need to be right, not just quick.',
  ['Reply to what the papers already answer, then send the rest to the client with a plain explanation.', 'Get the client to approve the answers in writing before they go out.', 'Push back politely on questions that are not about this property.', 'Never answer "not so far as the seller is aware" without asking the seller.'],
  'Reply the same day if you can. Say so if you do not know.', { prob: ['misrep', 'nobr'] });
S('chainS', 3, 'Map the chain',
  'A chain can only move as fast as its slowest link. Knowing who is where stops nasty surprises in the last week.',
  ['Ask the agent for every link, up and down, with each one\'s mortgage, search and survey status.', 'Mark steps as "waiting" here so the file shows who you are chasing and since when.'],
  'Tell everyone your dates to avoid now: holidays, exams, a baby.', { prob: ['chain', 'gazunder'] });

S('repS', 4, 'Explain the contract to the seller',
  'Before signing, the seller should understand what they are promising: to hand over clear ownership and an empty house on a fixed date, or pay for the consequences.',
  ['Report in writing on price, deposit, fittings, completion date and what happens if anyone is late.', 'Ask the client to check the plan again and confirm that the TA6 answers are still true.', 'Recheck that the money works if the price has dropped.'],
  'Read it. Ask what happens if you cannot move out on the day.');
S('signS', 4, 'Sign the contract, undated',
  'Signing does not commit the seller. The signed copy sits on file until the two conveyancers exchange.',
  ['Get every owner and every occupier to sign.', 'Attach the fittings list to the contract. It has to match the buyer\'s copy exactly.', 'Get clear written authority to exchange, with the completion dates the client accepts.'],
  'Sign, but do not date anything. Give a range of dates that work for you.');

S('exS', 5, 'Exchange contracts',
  'Until this phone call, either side can walk away for nothing. After it, they cannot. The two conveyancers read the contracts to each other, agree the date and time, and from that second the deal is binding.',
  ['Confirm authority to exchange today and that the buyer\'s contract is identical, amendments included.', 'Agree the formula. Formula B is usual: each side holds its own client\'s signed part. Use C in a chain.', 'Agree the completion date, the deposit and who holds it. Write it all down with names and the time.', 'If the client is also buying, exchange both together. Never exchange the sale alone.', 'Send the signed part out the same day. The formula is a professional promise.'],
  'Keep your phone on. Do not resign, book or pay for anything big until you hear "you have exchanged".', { letter: 'memo', prob: ['chain', 'dates', 'lowdep'] });
S('exS2', 5, 'Tell everyone and book the final mortgage figure',
  'Now the date is certain, the lender can give an exact figure for that day.',
  ['Tell the client and the agent.', 'Request redemption statements for the completion date for every charge, with a daily rate.', 'Enter the dates on the Dates page here. The deadlines fill themselves in.'],
  'Book removals, redirect your post, tell the council and utilities. Keep paying your mortgage. Keep your buildings insurance until completion.');

S('trS', 6, 'Approve and sign the transfer deed',
  'The TR1 is the document that actually moves ownership. The buyer\'s side drafts it, the seller signs it in front of a witness, and it waits, undated, until completion.',
  ['Check names, title number, price, title guarantee and any indemnity covenant against the contract.', 'Send the final copy for signature with clear witness instructions: an independent adult, physically present, adding name, address and occupation.', 'Hold it to your order, undated.'],
  'Sign in front of someone who is not family and does not live with you. Do not date it.', { due: ['comp', -5, 'the signed-copy deadline under the standard conditions'] });
S('ta13S', 6, 'Confirm the completion arrangements',
  'The buyer\'s side asks how the money should be sent, how the mortgage will be cleared and where the keys will be. The reply contains a promise the seller\'s firm is personally bound by.',
  ['Reply to the TA13. Limit your undertaking to the named charges with their dates, never "all mortgages".', 'Give bank details by a secure route and tell the other side to verify them by phone.', 'Send a completion statement if anything is being apportioned.'],
  'Tell your conveyancer where the keys will be.', { letter: 'undertaking', prob: ['fraud'] });
S('figS', 6, 'Prepare the final figures',
  'A one-page statement showing the money in, the money out and what lands in the seller\'s account.',
  ['Get the agent\'s invoice and the client\'s written approval to pay it.', 'Check the redemption figure with the client, and allow a few days of extra interest.', 'If there are joint sellers, pay them jointly unless both sign other instructions.', 'Confirm the client\'s bank details in person or on a number you already hold.'],
  'Check the figures and give your new address.', { prob: ['shortfall'] });

S('dayS', 7, 'Move out and hand over the keys',
  'The home must be empty of people and belongings, apart from what the fittings list says stays. That is what "vacant possession" means.',
  ['Remind the client of the completion time in the contract (2pm unless changed).', 'Check with the agent that the keys are in.'],
  'Clear the loft, shed and garage. Take photos of the meters. Drop the keys at the agent before noon.', { prob: ['notout'] });
S('compS', 7, 'Receive the money and complete',
  'When the money lands, the seller\'s conveyancer dates the transfer, rings to say it is done, and tells the agent to release the keys.',
  ['Check the exact amount has arrived in client account.', 'Date the transfer and confirm completion by phone, with the time.', 'Release the keys through the agent.', 'If it is late, tell the client, record the time and reserve the right to compensation.'],
  'Wait for the call. Do not hand over the keys yourself until your conveyancer says so.', { due: ['comp', 0, 'completion day'], prob: ['late', 'nocomplete'] });

S('payS', 8, 'Pay off the mortgage the same day',
  'The buyer has been promised a clear title, so this payment comes before anything else.',
  ['Send the redemption money by same-day transfer with the account number as reference.', 'Pay second charges too.', 'Send the dated transfer and the other documents to the buyer\'s side.'],
  'Cancel your direct debit only once your lender confirms the loan is closed.', { if: has('mortgage'), due: ['comp', 0, 'the same day as completion'], prob: ['ds1'] });
S('acctS', 8, 'Pay the agent, take the fees, send the balance',
  'The seller gets the rest, usually the same day.',
  ['Pay the agent if authorised, and transfer billed costs to office account.', 'Send the net proceeds to the verified account.', 'Tell the client to cancel their buildings insurance.'],
  'Check the money has arrived. Cancel insurance and council tax. Send final meter readings.');
S('dischS', 8, 'Prove the mortgage has gone',
  'Most lenders tell the Land Registry electronically. The seller\'s firm is on the hook until that is confirmed.',
  ['Chase the lender for the electronic discharge or form DS1.', 'Send the evidence to the buyer\'s side and ask them to release you from the undertaking in writing.'],
  'Nothing. Keep the letter from your lender.', { if: has('mortgage'), due: ['comp', 15, 'a sensible chase date'], prob: ['ds1'] });
S('cgtS', 8, 'Report the gain within 60 days',
  'If tax is due on a home that was not always the seller\'s main one, HMRC wants the report and the payment within 60 days of completion.',
  ['Remind the client in writing. This is theirs to file.'],
  'Report and pay online through your HMRC property account.', { if: has('notmain'), due: ['cgt', 0, '60 days after completion'] });
S('closeS', 8, 'Close the file',
  'A file only closes when the client\'s ledger reads zero and every promise has been kept.',
  ['Check client and office ledgers are nil.', 'Check every undertaking is marked as discharged.', 'Record the destruction date. Licensed conveyancers keep a sale file for at least 6 years.'],
  'Keep your completion statement with your tax papers.');

/* ============ BUYING ============ */
side = 'buy';
S('care', 1, 'Agree the terms and the cost',
  'The conveyancer sets out in writing what they will do and the full likely cost, including the tax and Land Registry fee, which are often bigger than the legal fee.',
  ['Send the client care letter with terms and an itemised estimate: fees, VAT, searches, tax, registration.', 'Check you are on the lender\'s panel. If not, the lender will use its own lawyer and the client pays for both.', 'Explain what you do not cover: survey, value, tax planning.', 'Open the file with a checklist.'],
  'Compare the total, not the headline fee. Ask if they are on your lender\'s panel.', { letter: 'care' });
S('id', 1, 'Prove identity and where the money came from',
  'Two separate checks. Who are you, and how did you come to have this money? A bank balance answers neither: the conveyancer has to understand how the savings built up.',
  ['Verify every buyer, and complete the risk assessment.', 'Get six months of statements and trace the big deposits: salary, sale of a home, inheritance, investments, gift.', 'Search for financial sanctions and politically exposed people.', 'If something does not add up, speak to your money laundering reporting officer. Do not tell the client you have.'],
  'Do not move money around before this is done. Have payslips, statements and proof of any lump sum ready.', { prob: ['funds'] });
S('gift', 1, 'Check the gift and the giver',
  'Money from parents is common and fine, but the lender wants to know it is a real gift with no strings, and the giver has to be checked too.',
  ['Get a signed gift letter: amount, relationship, not a loan, no share in the property.', 'Identify the giver and get evidence of their source of funds.', 'Report the gift to the lender if its instructions require it.', 'Do a bankruptcy search on the giver. A gift can be clawed back if they go bankrupt within five years.'],
  'Warn your parents that they will be asked for ID and bank statements too.', { if: has('gift'), letter: 'gift', prob: ['gift'] });
S('own', 1, 'Decide how you will own it together',
  'Joint tenants own the whole thing together, and the survivor gets everything automatically. Tenants in common own separate shares they can leave in a will. Getting this wrong is one of the biggest sources of claims.',
  ['Explain both in writing, then get written instructions from each buyer.', 'If shares or contributions are unequal, recommend a declaration of trust.', 'If a buyer has children from an earlier relationship, raise tenants in common.', 'Suggest new wills.'],
  'Talk about it now: what happens if one of you dies, or you split up?', { if: has('joint'), prob: ['shares'] });
S('survey', 1, 'Get a survey, not just a valuation',
  'The lender\'s valuation only tells the lender whether the house is worth the loan. The seller has no duty to point out faults. The rule is "buyer beware".',
  ['Explain the RICS Level 1, 2 and 3 surveys and recommend one is done.', 'Record the client\'s decision.', 'Do not comment on condition or value yourself.'],
  'Level 2 suits an ordinary house in fair condition. Choose Level 3 for anything old, altered or run-down.', { if: f => !f.x.includes('newbuild'), prob: ['survey', 'downval'] });
S('snag', 1, 'Read the reservation terms',
  'Developers set a short deadline, often 28 days, to exchange. Builders signed up to the New Homes Quality Code must give 14 days to change your mind after reserving.',
  ['Check the exchange deadline and tell the client if it is unrealistic.', 'Get the UK Finance disclosure form. Every incentive must be reported to the lender.', 'Check the warranty provider is one the lender accepts.'],
  'Ask about a snagging inspection. Get every promise in writing.', { if: has('newbuild'), prob: ['newbuild'] });
S('auc', 1, 'Do the legal work before you bid',
  'At a traditional auction the contract is made when the hammer falls. The buyer pays 10% that day and usually has 28 days or less to complete. There is no time to find out about problems afterwards.',
  ['Read the legal pack and the special conditions, especially extra fees, before the auction.', 'Check the title, tenancies and searches in the pack and what is missing.', 'With the "modern method", check the non-refundable reservation fee and the time limit.'],
  'Do not bid until you have had the pack read. Have your finance lined up.', { if: has('auction'), prob: ['auction'] });
S('lisa', 1, 'Plan the Lifetime ISA withdrawal',
  'The conveyancer, not the saver, asks for the money. It is only penalty-free if the home costs £450,000 or less, is bought with a mortgage, and the account has been open a year.',
  ['Get the investor declaration signed and send yours to the provider.', 'Allow up to 30 days for the money to arrive. Complete within 90 days of receiving it or ask for an extension.', 'Decide whether it is needed for the deposit or for completion.', 'If the price is over £450,000, the charge on an otherwise qualifying purchase is 20% from 29 October 2026.'],
  'Tell your conveyancer you have one on the first day. Never withdraw it yourself.', { if: has('lisa'), prob: ['lisa'] });
S('poaB', 1, 'Check the power of attorney works',
  'If a buyer cannot sign in person, an attorney can, but lenders are strict about it.',
  ['Check the lender\'s rules on attorneys, in both parts of its handbook. One joint borrower generally cannot sign as attorney for the other.', 'Certify every page, and check the power is registered if it is a lasting power.', 'If it will be over 12 months old at completion, line up evidence it has not been revoked.'],
  'Get this sorted weeks ahead. Signing abroad with a witness may be simpler.', { if: has('attorney'), prob: ['poa'] });
S('nonres', 1, 'Check the extra tax for non-residents',
  'In England, a buyer who spent fewer than 183 days in the UK in the year before completion usually pays 2% more stamp duty. If one buyer is non-resident, it applies to the whole purchase.',
  ['Count days for every buyer.', 'Expect enhanced identity checks and more time to explain the funds.', 'A refund may be possible if the buyer later spends enough time in the UK.', 'Wales has no equivalent surcharge.'],
  'Keep a record of your travel dates.', { if: has('nonres'), prob: ['funds'] });

S('packB', 2, 'Read the contract pack',
  'The buyer\'s conveyancer checks that what is on paper is what the buyer thinks they are buying.',
  ['Compare names, price, address and tenure with the agent\'s memo and the register.', 'Read the special conditions and strike out anything unfair.', 'Read the TA6 for disputes, works, occupiers and flooding.', 'Check the title guarantee. Ask why if it is not full.'],
  'Tell your conveyancer about anything you noticed on viewings: a shared drive, a loft room, a path across the garden.', { prob: ['misrep'] });
S('titleB', 2, 'Read the title',
  'The register has three parts: what the property is, who owns it, and what burdens it. The buyer takes it with every burden that is not cleared.',
  ['Check the class of title, the owner\'s name and how long they have owned it. Under six months must usually be reported to the lender.', 'List each charge, restriction and notice, and what will clear it.', 'Read every covenant and right. Do they fit how the client will use the home?', 'Check there is a legal way in from the road, and for the drains.', 'Paste the register into the Title page here for a flagged reading.'],
  'Compare the plan with what you saw. Say if you plan to extend, run a business or park a caravan.', { if: f => f.reg, prob: ['access', 'covenant', 'covbreach', 'sixmonths', 'restrict'] });
S('rootB', 2, 'Investigate the old deeds',
  'With an unregistered home the buyer\'s conveyancer has to follow the chain of ownership by hand, from a deed at least 15 years old down to today\'s seller.',
  ['Check the root is a good one: at least 15 years old, deals with the whole property, and casts no doubt.', 'Follow every link: A to B, B to C. Check deaths, marriages, signatures and stamping.', 'Search land charges (K15) against every owner for the years they owned.', 'Do an index map search (SIM).', 'Make sure the plan is good enough for the Land Registry to register from.'],
  'Expect it to take longer. It becomes registered after you buy.', { if: U, prob: ['unreg', 'lost'] });
S('leaseB', 2, 'Read the lease',
  'A lease is a long rental with rules. What the buyer owns is the right to live there for the years that are left, on the terms written down. The years left, the ground rent and the service charge matter as much as the price.',
  ['Work out the years left. Below about 80 the cost of extending rises sharply, and many lenders have a minimum.', 'Read the ground rent and every review. Doubling clauses worry lenders.', 'Check who repairs and insures the structure, and that every flat has a matching lease.', 'Read the rules on pets, letting, wood floors and alterations.', 'Get the LPE1 pack, three years of accounts and any section 20 notice.', 'Check for forfeiture on insolvency. Lenders will not accept it.'],
  'Ask three things: how many years are left, what do I pay a year, and what big works are coming?', { if: L, prob: ['shortlease', 'groundrent', 'major', 'deflease', 'leasealt'] });
S('bsaB', 2, 'Check who pays for fire safety work',
  'In blocks of 11 metres or five storeys and up in England, most leases granted before 14 February 2022 are protected from historic safety costs. The protection has to be evidenced.',
  ['Get the leaseholder deed of certificate and proof it reached the landlord.', 'Get the landlord\'s certificate.', 'Ask for the external wall assessment, remediation plan and funding.', 'Check the lender\'s current requirements before reporting.'],
  'Do not rely on "it is all being sorted". Ask for the certificates.', { if: f => L(f) && f.x.includes('highrise'), prob: ['cladding'] });
S('sharedB', 2, 'Understand what a share means',
  'With shared ownership you buy a slice and pay rent on the rest, under a long lease for the whole home. You are usually responsible for all of the service charge.',
  ['Check the lease is the model form and which version, because repair and staircasing rules differ.', 'Explain staircasing, rent increases and the landlord\'s right to find a buyer when they sell.', 'Discuss the stamp duty choice: pay on the full market value now, or on the share.', 'Check the lender accepts the lease and has mortgagee protection.'],
  'Add the mortgage, rent and service charge together before you decide.', { if: has('shared'), prob: ['shared'] });
S('newB', 2, 'Check the developer\'s paperwork',
  'The buyer is relying on things that may not exist yet: roads, drains, permissions, a warranty.',
  ['Check planning permission, its conditions and the section 106 agreement.', 'Check the road (section 38) and sewer (section 104) agreements and their bonds.', 'Get the warranty cover note and building regulations position.', 'Negotiate a long-stop date so the client can leave if it is never finished.', 'Look for estate charges and a management company.'],
  'Ask who will own the roads and what the yearly charge is.', { if: has('newbuild'), prob: ['newbuild', 'rentcharge'] });
S('estB', 2, 'Check the estate charges',
  'Owning the freehold does not always mean no charges. Private estates can bill for roads and open space, with fewer protections than leaseholders have.',
  ['Get the accounts, the budget and the deed that creates the charge.', 'Check what happens on arrears. Some old rentcharges carry extreme remedies.', 'Find the certificate the restriction requires and who signs it.'],
  'Ask how much it was in each of the last three years.', { if: f => F(f) && f.x.includes('estate'), prob: ['rentcharge'] });
S('grantB', 2, 'See the grant of probate',
  'An executor can agree a sale but cannot complete it without the grant.',
  ['Ask for an official copy of the grant and check the seller\'s name matches it.', 'Do not let the client exchange on a fixed date until it has been issued.', 'Expect limited title guarantee and few answers on the TA6.'],
  'Because the seller may know little about the house, lean on your survey.', { if: has('deadseller'), prob: ['died'] });

S('search', 3, 'Order the searches',
  'Searches ask public bodies what they know: planning, roads, drains, flooding, mining. They reveal things neither the seller nor a survey will.',
  ['Order local (LLC1 and CON29), water and drainage (CON29DW) and environmental searches.', 'Add searches for the location. An online provider will suggest them from the postcode.', 'Use CON29O for extras such as common land.', 'Note the date. Lenders usually want results under six months old at completion.'],
  'Ask to order these early. They are the slowest part you can start yourself.', { due: ['searchexp', 0, 'searches go stale'], prob: ['flood', 'contam', 'stale', 'road'] });
S('mine', 3, 'Order the ground stability searches',
  'Old mines and brine pumping can make ground sink. The right search depends on where you are.',
  ['Coal: CON29M, for former coalfields such as South Wales, Yorkshire, the Midlands and the North East.', 'Tin and clay: Cornwall and West Devon. Brine: Cheshire. Limestone: the Black Country.', 'Ask your surveyor about anything it shows.'],
  'Ask your insurer whether they will cover subsidence.', { if: has('mining'), prob: ['mining'] });
S('resB', 3, 'Read the results and act on them',
  'A search result is only useful if someone reads it and asks the next question.',
  ['Local: enforcement notices, conditions, conservation area, tree orders, road schemes, unadopted road, financial charges.', 'Drainage: is it connected, and has anything been built over a public sewer?', 'Environmental: flood risk, contaminated land, energy schemes.', 'Report anything that affects value to the lender.'],
  'Get buildings insurance quotes as soon as flood results arrive.', { prob: ['flood', 'contam', 'road', 'sewer', 'chancel'] });
S('mortB', 3, 'Check the mortgage offer',
  'The offer is a set of conditions as well as a sum of money. The conveyancer also acts for the lender, and has to confirm every condition can be met.',
  ['Check name, address, price, term and tenure match.', 'Read the special conditions, and both parts of the lender\'s handbook.', 'Note retentions, fees deducted and the expiry date.', 'Report price changes, gifts, incentives and other occupiers.', 'If the client\'s and lender\'s interests conflict, stop acting for the lender.'],
  'Note the expiry date. Do not change jobs or take new credit before completion.', { if: has('mortgage'), due: ['offerexp', 0, 'the mortgage offer runs out'], prob: ['downval', 'offerexp'] });
S('worksB', 3, 'Check the works were allowed',
  'Building work can need three separate permissions: planning, building regulations, and consent under old covenants. Having one does not mean having the others.',
  ['Match the agent\'s photos and the survey to the permissions: loft room, knocked-through wall, conservatory, garage conversion.', 'Get planning permission and the building regulations completion certificate for each.', 'Check covenants that need a former owner\'s consent.', 'Do not contact the council before deciding on insurance. It can stop a policy being issued.'],
  'Insurance pays for legal trouble. It does not make a bad loft safe. Get a surveyor to look.', { if: has('works'), prob: ['nobr', 'nopp', 'fensa', 'covbreach'] });
S('listB', 3, 'Check listed building consent',
  'On a listed building, almost any change needs consent, inside and out. There is no time limit on enforcement, and the current owner is responsible for past owners\' work.',
  ['Get the list entry and the consents for every alteration.', 'Check for conservation area and Article 4 restrictions.', 'Get specialist survey advice. Tell the client to use a specialist insurer.'],
  'Assume you cannot change windows, doors or layout without permission.', { if: has('listed'), prob: ['listed'] });
S('septB', 3, 'Check the private drainage',
  'A private system can be the buyer\'s problem from day one, including replacing one that empties into a stream.',
  ['Ask where it is, where it drains, who shares it and when it was emptied.', 'Ask for proof it meets the general binding rules (England), or for the permit. In Wales it must be registered with Natural Resources Wales instead.', 'Check for rights over neighbouring land.'],
  'Pay for a drainage survey.', { if: has('septic'), prob: ['septic'] });
S('tenB', 3, 'Decide what happens to the tenants',
  'If the home is sold empty, the tenants must be out before exchange. If it is sold with them in, the buyer becomes their landlord with all the duties that go with it.',
  ['If buying empty, do not exchange until they have left and it has been inspected. The seller\'s eviction case does not pass to a buyer.', 'If buying with tenants, get the agreement, deposit papers, safety certificates and rent record.', 'Check the mortgage is right. A home loan will not allow tenants.'],
  'Go and see for yourself that it is empty.', { if: has('tenant'), prob: ['tenant'] });
S('occB', 3, 'Get the other adult to sign for the lender',
  'The lender wants to be able to sell an empty house if things go wrong, so any adult living there signs to say the lender comes first.',
  ['Tell the lender who will live there.', 'Send the consent form and advise them to get independent advice.', 'If they are putting money in, ask whether they expect a share, and record the answer.'],
  'Tell your conveyancer who else will live with you, even if they pay nothing.', { if: f => f.x.includes('occupier') && f.x.includes('mortgage'), prob: ['occupier'] });
S('enqB', 3, 'Raise enquiries',
  'Everything that is missing, unclear or worrying goes to the seller\'s side as a question. Once the answers are in, the buyer knows what they are taking on.',
  ['Ask only what matters for this property. The Letters page builds a list from your file and title.', 'Keep a table of what is asked, answered and still open.', 'Read the replies critically. "Buyer to rely on own inspection" means nobody is promising anything.'],
  'Send your own questions once, in one list.', { letter: 'enquiries', prob: ['misrep'] });

S('repB', 4, 'Report to the buyer',
  'The most important document in the whole job. It pulls the title, searches, contract, survey points and mortgage together, in words the buyer can act on.',
  ['Cover the title, rights, covenants, searches, replies, fittings, contract terms, mortgage conditions and lease.', 'Lead with the things that might change their mind.', 'Ask them to check the plan against the ground.', 'Explain the deposit, and that they can lose it.', 'Keep proof of what you said and what they decided.'],
  'Read it with a pen. Go back and look at the property again with it in your hand.', { letter: 'report', prob: ['covenant'] });
S('signB', 4, 'Sign the contract and mortgage deed',
  'The contract can be signed ahead of time and only bites on exchange. The mortgage deed needs an independent witness.',
  ['Get every buyer to sign the contract. Attach the fittings list.', 'Have the mortgage deed signed and witnessed properly. A botched one can leave the lender with a weaker security.', 'Leave both undated.', 'Get written authority to exchange.'],
  'Use a witness who is over 18 and not family. Leave the dates blank.');
S('dep', 4, 'Get the deposit in',
  'Usually 10% of the price. If the buyer pulls out after exchange, the seller normally keeps it. Paying less than 10% does not cap the loss: the seller can demand the rest.',
  ['Collect cleared funds before exchange, from the account you have already checked.', 'If it is under 10%, get the seller\'s agreement and explain the top-up risk.', 'In a chain, agree to pass the deposit up the line.'],
  'Ring your conveyancer on a number you already have to check the bank details. Send £1 first if you can.', { prob: ['lowdep', 'fraud'] });
S('insq', 4, 'Line up buildings insurance',
  'Under the standard conditions the risk passes to the buyer on exchange, not completion. If the house burns down in between, the buyer still has to buy it.',
  ['Tell the client to have cover ready to start at exchange. Check it meets the lender\'s requirements.', 'For flats, check the block policy covers the full rebuild cost.', 'New builds usually stay at the builder\'s risk until completion.'],
  'Get a quote now and start the policy the minute you exchange.', { prob: ['damage'] });

S('exB', 5, 'Exchange contracts',
  'This is the point of no return. Before it, you can walk away and lose only your costs. After it, pulling out costs at least the deposit.',
  ['Check: signed contract, cleared deposit, mortgage offer in date, searches in date, insurance ready, all enquiries closed, client\'s authority for today.', 'Compare contracts with the other side word for word.', 'Agree the formula, completion date, time and deposit holder. Write a memorandum of exchange.', 'If the client is also selling, exchange on both at the same time.', 'Send the contract and deposit the same day.'],
  'Keep your phone on. Once it is done, start your insurance and book the van.', { letter: 'memo', prob: ['chain', 'dates'] });
S('exB2', 5, 'Consider protecting the contract',
  'If completion is months away, or there is any reason to distrust the seller, the contract can be noted on the register so nobody else can jump in.',
  ['Registered land: apply for an agreed or unilateral notice. Unregistered: a class C(iv) land charge.', 'Worth doing for new builds, long gaps, stage payments or a dispute.', 'Put the contract dates into the Dates page here.'],
  'Nothing to do.', { if: f => f.x.includes('newbuild') || f.x.includes('part') });

S('trB', 6, 'Draft the transfer deed',
  'The buyer\'s side writes the TR1, the deed that moves ownership. Joint buyers also use it to say how they own the property.',
  ['Use TR1 for a whole title, TP1 for part. Developers normally supply their own.', 'Copy names, title number and guarantee from the contract.', 'Tick the right box in panel 10 for joint buyers. Leaving it blank causes trouble for years.', 'Send it for approval. The standard conditions say at least 12 working days before completion.', 'The buyer signs too if they are joint buyers or are giving a covenant.'],
  'Sign in front of an independent witness if you are asked to.', { due: ['comp', -12, 'the draft deadline under the standard conditions'], prob: ['shares'] });
S('ta13B', 6, 'Ask for completion information',
  'Where are the keys, how much exactly, which bank account, and will you definitely pay off your mortgage?',
  ['Send the TA13, and read the reply properly.', 'Get a clear undertaking for each charge on the register, by name and date.', 'Verify the bank details by ringing a number from a public source.'],
  'Nothing to do.', { letter: 'reqs', prob: ['charge2', 'fraud'] });
S('os1', 6, 'Do the final Land Registry search',
  'This freezes the register for 30 working days so nobody can slip in ahead of the buyer. It is also a last look for new entries.',
  ['Do an OS1 (whole title) or OS2 (part), searching from the date of your official copies.', 'With a mortgage, search in the lender\'s name. It protects the buyer as well.', 'Diarise the priority date. A second search does not extend the first. It starts a new one.', 'If anything new shows up, ring the seller\'s side at once.'],
  'Nothing to do.', { if: f => f.reg, due: ['comp', -6, 'about a week before completion'], prob: ['priority', 'restrict'] });
S('k15', 6, 'Do the final land charges search',
  'For unregistered land the search is against people, not the property. It protects the buyer for 15 working days.',
  ['Search K15 against every estate owner with exact names, old counties and years of ownership.', 'Complete within the 15 working day window.', 'Get the seller\'s undertaking to remove any entry that should not be there.'],
  'Nothing to do.', { if: U, due: ['comp', -6, 'about a week before completion'] });
S('k16', 6, 'Search the buyer for bankruptcy',
  'No lender will release money to a bankrupt borrower.',
  ['Do a K16 against each borrower\'s full name, and anyone giving money.', 'If a name matches, prove it is someone else before certifying. Get an official copy of the entry if you need to.'],
  'Tell your conveyancer about any past names or addresses.', { if: has('mortgage'), due: ['comp', -6, 'about a week before completion'], prob: ['bankrupt'] });
S('cot', 6, 'Ask the lender for the money',
  'The conveyancer signs a certificate telling the lender the title is good. The lender relies on it, and can sue if it is wrong.',
  ['Check every special condition is met first.', 'Send the certificate of title with enough notice. Many lenders want five working days or more.', 'Ask for the money the day before completion.'],
  'Expect interest to start from the day the money is released.', { if: has('mortgage'), due: ['comp', -7, 'enough notice for most lenders'], prob: ['late'] });
S('cht', 6, 'Get the final inspection and warranty cover',
  'The lender will not release money for a new home until it is finished and covered.',
  ['Get the building regulations final certificate and the warranty cover note before you send the certificate of title.', 'Allow for the lender to reinspect.', 'Expect the developer\'s notice to complete to be short, often 10 working days.'],
  'Do your snagging visit now and send the list.', { if: has('newbuild'), prob: ['newbuild'] });
S('figB', 6, 'Send the final bill and collect the balance',
  'The statement shows the price, tax, fees and everything already paid, and the one figure still needed.',
  ['Work it out on the Money page and have a second person check it.', 'Include tax and the registration fee. Never complete without them in hand.', 'Allow for deductions from the mortgage advance.', 'Ask for cleared funds the day before.'],
  'Send the money two days early. Check your bank\'s daily limit. Verify the account details by phone.', { due: ['comp', -2, 'so the money clears in time'], prob: ['fraud', 'late'] });
S('ltr', 6, 'Prepare the tax return for signing',
  'The buyer is personally responsible for the stamp duty return, even though the conveyancer files it.',
  ['Confirm first-time buyer, additional home and residence status in writing.', 'Prepare the return and get the buyer to approve it before completion.'],
  'Tell the truth about other properties, including inherited shares and homes abroad.', { prob: ['sdlt'] });

S('compB', 7, 'Send the money and complete',
  'The balance goes by same-day bank transfer. When it arrives, the seller\'s side confirms, and the keys are released.',
  ['Send the exact amount early. Ring to say it has gone.', 'Agree the time of completion and note it.', 'Date the mortgage deed.', 'Check the seller has undertaken to redeem.'],
  'Do not hand anything over or move in until you are told. Then collect the keys.', { due: ['comp', 0, 'completion day'], prob: ['late', 'nocomplete', 'notout'] });
S('checkB', 7, 'Check the home on the day',
  'Walk round before the van is unpacked. It is easier to sort out something today than next month.',
  ['Tell the client who to ring if something is missing or people are still there.'],
  'Photograph the meters. Check the fittings list. Find the stopcock. Change the locks.', { prob: ['notout', 'defects'] });

S('sdlt', 8, 'File the return and pay the tax',
  'Stamp Duty Land Tax in England is due within 14 days of completion. Land Transaction Tax in Wales is due within 30. A return is usually needed even if there is nothing to pay.',
  ['File online the same day and pay.', 'Keep the certificate (SDLT5, or the WRA certificate). The Land Registry will not register without it.', 'If the higher rate was paid because the old home had not sold, diarise the refund.'],
  'If you pay a higher rate and sell your old home within three years, claim it back.', { due: ['tax', 0, 'the tax deadline'], prob: ['sdlt'] });
S('ap1', 8, 'Register the new owner',
  'The buyer is not the legal owner until the Land Registry says so. The application has to arrive before the protection from the final search runs out.',
  ['Submit the AP1 through the digital service with the transfer, mortgage deed, tax certificate and discharge.', 'Do not wait for a slow discharge. Apply on time and follow up.', 'Answer any requisition quickly. Missing the deadline can cancel the application and lose its place.'],
  'It may take many months. You can still live there, but tell your conveyancer if you plan to remortgage or sell.', { if: f => f.reg, due: ['prio', 0, 'priority runs out'], prob: ['priority', 'ds1'] });
S('fr1', 8, 'Apply for first registration',
  'Buying unregistered land triggers compulsory registration. Miss two months and legal ownership goes back to the seller on trust.',
  ['Submit FR1 with form DL, the original deeds, the plan, searches and tax certificate.', 'Check the register closely when it arrives. This is when mistakes are born.'],
  'Keep any old deeds you get back. They may be the only record of a boundary or right.', { if: U, due: ['fr', 0, 'first registration deadline'], prob: ['frlate'] });
S('noticeB', 8, 'Serve notice on the freeholder',
  'The landlord has to be told there is a new owner and a new mortgage, normally within a month, with a small fee.',
  ['Serve notice of transfer and charge in duplicate with the fee, and get a receipted copy.', 'Complete any deed of covenant, get the certificate of compliance and transfer the management company share.'],
  'Set up your service charge and ground rent payments.', { if: L, due: ['notice', 0, 'the usual one-month limit'], prob: ['consent'] });
S('tid', 8, 'Check the finished register',
  'Mistakes happen. A wrong name or missing right is easy to fix now and hard in ten years.',
  ['Check names, price, charges, rights and the plan.', 'Send copies to the client, and to the lender if it wants them.'],
  'Sign up for free Property Alert from the Land Registry. It emails you if anyone tries to change your title.');
S('closeB', 8, 'Close the file',
  'Zero balance, no loose promises, everything returned.',
  ['Check ledgers are nil and any surplus has gone back to the client.', 'Return or list original documents.', 'Record the destruction date. Licensed conveyancers keep a purchase file for at least 15 years.'],
  'Keep the register, guarantees and certificates together. You will need them when you sell.');

OTK.STAGES = STAGES; OTK.FLAGS = FLAGS; OTK.STEPS = steps;
OTK.stepsFor = (sd, facts) => steps.filter(s => s.side === sd && (!s.if || s.if(facts)));
})();
