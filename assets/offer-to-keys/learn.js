/* Offer to Keys: glossary, forms, law watch, title reader rules and practice drills. */
(function () {
const O = window.OTK;

O.TERMS = [
['absolute title', 'The best class of registered title. The state guarantees it.'],
['adverse possession', 'Claiming land by occupying it openly for years without permission. Often called squatter\'s rights.'],
['apportionment', 'Splitting a bill, such as service charge, so each side pays for the days they own the home.'],
['assignment', 'Passing an existing lease from one owner to the next.'],
['bridging loan', 'Short, expensive borrowing that covers the gap when you buy before you sell.'],
['caveat emptor', '"Let the buyer beware." The buyer has to find physical faults. The seller need not volunteer them, but must not lie about them.'],
['certificate of title', 'The conveyancer\'s signed promise to the lender that the title is good, which releases the mortgage money.'],
['CHAPS', 'A same-day bank transfer used for large sums.'],
['charge', 'A debt secured on a property, usually a mortgage. It has to be cleared or accepted before ownership passes.'],
['charging order', 'A court order that secures an unpaid debt on someone\'s home.'],
['chattels', 'Loose belongings such as curtains and freestanding appliances, as opposed to things fixed to the building.'],
['commonhold', 'Owning a flat freehold and running the block together with the other owners. Rare in England and Wales so far.'],
['completion', 'The day the money is paid, the keys are released and ownership passes.'],
['conveyance', 'The old deed that transferred unregistered land. Today a transfer is used.'],
['covenant', 'A promise in a deed about land. Restrictive ones stop you doing something. Positive ones make you do or pay something.'],
['declaration of trust', 'A deed recording who owns what share of a home and what happens if they split.'],
['deduce title', 'To prove, with documents, that the seller owns what they are selling.'],
['deed', 'A formal document that must say it is a deed, be signed in front of a witness, and be delivered.'],
['deed of covenant', 'A buyer\'s direct promise to a landlord or estate company to pay and follow the rules.'],
['deed of variation', 'A document that changes a lease or other deed. Everyone affected has to sign.'],
['disbursement', 'Money your conveyancer pays to others for you, such as search and registration fees.'],
['easement', 'A right over someone else\'s land, such as a right of way or a right to run drains.'],
['engrossment', 'The final, clean copy of a deed, ready to sign.'],
['epitome of title', 'A numbered list of the deeds that prove unregistered ownership, with copies attached.'],
['equity of redemption', 'A borrower\'s right to pay off the mortgage and have the property back free of it.'],
['escrow', 'Signed and held, waiting for a condition to be met. A transfer waits in escrow for the money.'],
['exchange', 'The moment the contract becomes binding.'],
['first registration', 'Putting unregistered land on the Land Registry\'s books for the first time. Compulsory on sale.'],
['floating charge', 'A lender\'s claim over all of a company\'s assets, which can "crystallise" onto the property.'],
['forfeiture', 'A landlord ending a lease because its terms were broken.'],
['freehold', 'Owning the building and the land with no end date.'],
['full title guarantee', 'The seller\'s fullest set of promises about their ownership.'],
['ground rent', 'Yearly rent a leaseholder pays the freeholder. New long leases can only charge a peppercorn.'],
['home rights', 'A spouse or civil partner\'s right to stay in the family home, even if not on the deeds. Can be registered.'],
['indemnity covenant', 'The buyer\'s promise to protect the seller if the buyer breaks an old covenant.'],
['indemnity insurance', 'A one-off policy that pays out if a legal defect causes a loss. It does not fix the defect.'],
['joint tenants', 'Owning the whole together. When one dies, the survivor owns it all, whatever the will says.'],
['land charge', 'An entry against an owner\'s name protecting a claim on unregistered land.'],
['leasehold', 'Owning the right to live somewhere for a fixed number of years. The freeholder owns the building.'],
['limited title guarantee', 'A smaller set of promises, normally given by executors who never lived there.'],
['local land charge', 'A restriction or debt recorded by the council that binds every owner of the land.'],
['long-stop date', 'The last date for something to happen before a party can leave the contract.'],
['marriage value', 'The extra value created when a short lease is extended. Shared with the landlord if under 80 years are left.'],
['memorandum of exchange', 'A note made during the phone call recording exactly what was agreed and when.'],
['notice to complete', 'A formal demand giving a late party 10 working days to complete, or lose the contract.'],
['occupier', 'Anyone living at the property. Adults who are not owners may still have rights.'],
['official copies', 'Up-to-date copies of the register and plan, accepted as proof of title.'],
['overage', 'A right to a share of future profit if land is developed.'],
['overreach', 'Paying two trustees so that hidden beneficiaries\' claims move from the house to the money.'],
['overriding interest', 'A right that binds a buyer even though it is not on the register, such as that of someone living there.'],
['peppercorn', 'A rent of nothing in practice.'],
['possessory title', 'A weaker class of title, given when deeds are lost or land was claimed by occupation.'],
['power of attorney', 'A deed letting one person sign for another.'],
['priority period', 'The 30 working days after a final search when nobody else\'s application can jump ahead.'],
['redemption', 'Paying off a mortgage in full.'],
['rentcharge', 'A yearly sum payable by a freeholder, often for estate upkeep.'],
['requisition', 'A question about title. Also what the Land Registry sends when an application has a problem.'],
['restriction', 'An entry stopping registration until a condition is met, such as a consent.'],
['retention', 'Money held back after completion until something is done.'],
['root of title', 'The deed, at least 15 years old, where proof of unregistered ownership starts.'],
['section 20 notice', 'A landlord\'s warning to leaseholders that expensive works are coming.'],
['service charge', 'A leaseholder\'s share of the cost of running the building.'],
['source of funds', 'Where the money for this purchase came from, shown with documents.'],
['staircasing', 'Buying further shares in a shared ownership home.'],
['stakeholder', 'Someone holding the deposit for both sides, who can only release it at completion.'],
['statement of truth', 'A signed statement of fact used as evidence, without the need to swear it.'],
['statutory declaration', 'A formal statement of fact made in front of a solicitor.'],
['tenants in common', 'Owning separate shares. Each can leave theirs to anyone.'],
['title number', 'The Land Registry\'s unique reference for a property.'],
['TR1', 'The standard deed that transfers a whole registered title.'],
['undertaking', 'A binding professional promise. Breaking one is a disciplinary matter for the firm.'],
['unregistered', 'Land that has never been put on the Land Registry\'s books. Proved with paper deeds.'],
['vacant possession', 'Handing over the property empty of people and belongings.']
];

O.FORMS = [
['TA6', 'Property information form', 'Seller', 'Boundaries, disputes, works, flooding, services. 6th edition, compulsory for Law Society accredited firms on new matters from 30 March 2026.'],
['TA7', 'Leasehold information form', 'Seller', 'Landlord, service charge, notices, consents.'],
['TA10', 'Fittings and contents form', 'Seller', 'What stays and what goes. Gets attached to the contract.'],
['TA13', 'Completion information and undertakings', 'Buyer asks, seller answers', 'Keys, money, bank details and the promise to pay off the mortgage.'],
['LPE1', 'Leasehold property enquiries', 'Managing agent', 'The management pack.'],
['OC1 / OC2', 'Official copies', 'Either', 'Register and plan (OC1) or filed documents (OC2). £7 each online.'],
['SIM', 'Index map search', 'Either', 'Is any of this land registered, and to whom?'],
['LLC1 / CON29', 'Local search', 'Buyer', 'What the council knows about the property.'],
['CON29O', 'Optional enquiries', 'Buyer', 'Extras such as common land.'],
['CON29DW', 'Water and drainage', 'Buyer', 'Connections, public sewers, build-over agreements.'],
['CON29M', 'Coal and brine', 'Buyer', 'Mining past, present and planned.'],
['OS1 / OS2', 'Final search with priority', 'Buyer', 'Whole title or part. Freezes the register for 30 working days.'],
['K15', 'Land charges search', 'Buyer', 'Unregistered land. Searches owners\' names. 15 working days\' protection.'],
['K16', 'Bankruptcy search', 'Buyer\'s lender', 'Checks the borrower. £6 a name online.'],
['TR1', 'Transfer of whole', 'Buyer drafts, seller signs', 'The deed that moves ownership.'],
['TP1', 'Transfer of part', 'Seller usually drafts', 'Splits a title. Needs a proper plan.'],
['TR2', 'Transfer under power of sale', 'Lender', 'Used when a repossessed home is sold.'],
['AS1', 'Assent', 'Executor', 'Passes a home to someone who inherits it.'],
['AP1', 'Application to change the register', 'Buyer', 'Registers the new owner of registered land.'],
['FR1 + DL', 'First registration', 'Buyer', 'For unregistered land, within two months.'],
['DS1 / e-DS1', 'Discharge of a mortgage', 'Seller\'s lender', 'Proof that the old mortgage has gone.'],
['HR1 / HR4', 'Home rights', 'Spouse', 'HR1 registers them. HR4 removes them.'],
['RX1 / RX3', 'Restrictions', 'Either', 'RX1 adds one. RX3 cancels one.'],
['ST1 to ST5', 'Statements of truth', 'Owner', 'Evidence for occupation, lost deeds, rights of way and cancelling a Form A restriction.'],
['SDLT1', 'Stamp duty return', 'Buyer', 'England. Within 14 days of completion.'],
['LTT return', 'Land Transaction Tax return', 'Buyer', 'Wales. Within 30 days.']
];

O.CHECKED = '29 December 2026';
O.WATCH = [
['now', 'New property forms', 'TA6 6th edition and the updated TA7 are compulsory for accredited firms on matters started from 30 March 2026.', 'https://www.infotrack.co.uk/about/blog/ta6-6th-edition-and-updated-ta7-what-changes-in-march-2026/'],
['now', 'No more section 21', 'In England from 1 May 2026, a landlord selling an empty home must use Ground 1A with at least four months\' notice.', 'https://england.shelter.org.uk/professional_resources/legal/possession_and_eviction/grounds_for_possession/possession_when_a_landlord_wants_to_sell_or_move_in'],
['now', 'Extend a lease from day one', 'The two-year ownership rule ended on 31 January 2025.', 'https://hoa.org.uk/advice/guides-for-homeowners/for-owners/leasehold-reform/'],
['now', 'Lifetime ISA charge cut', 'From 29 October 2026 the charge on a first home over £450,000 is 20% if the purchase otherwise qualifies.', 'https://www.propertymark.co.uk/resource/budget-2026-raises-landlord-taxes-as-new-support-targets-first-time-buyers.html'],
['now', 'Stamp duty rates', 'Unchanged since 1 April 2025. The surcharge for additional homes is 5%.', 'https://www.gov.uk/stamp-duty-land-tax/residential-property-rates'],
['now', 'Land Transaction Tax rates', 'Wales. Higher rates changed on 11 December 2024. The Welsh Government proposes no change for 2027-28.', 'https://www.gov.wales/land-transaction-tax-rates-and-bands'],
['now', 'Land Registry fees', 'Set on 9 December 2024.', 'https://www.gov.uk/guidance/hm-land-registry-registration-services-fees'],
['next', 'Conveyancing Protocol rewrite', 'The Law Society is consulting on the first update since 2019. Closes 14 January 2027.', 'https://www.localgovernmentlawyer.co.uk/property/404-property-news/101918-law-society-consults-on-updates-to-conveyancing-protocol-for-first-time-since-2019'],
['next', '£250 ground rent cap, commonhold, end of forfeiture', 'In a Bill introduced on 19 November 2026. Not law. The cap is expected in 2028.', 'https://hoa.org.uk/advice/guides-for-homeowners/for-owners/leasehold-reform/'],
['next', '990-year lease extensions and no marriage value', 'Passed in 2024 but not switched on. A legal challenge reaches the Court of Appeal in April 2027.', 'https://hoa.org.uk/advice/guides-for-homeowners/for-owners/leasehold-reform/'],
['next', 'Your First Home equity loans', 'Applications planned from February 2027, first loans from April 2027.', 'https://www.propertymark.co.uk/resource/budget-2026-raises-landlord-taxes-as-new-support-targets-first-time-buyers.html'],
['next', 'Sales packs and binding contracts', 'A government roadmap promises laws requiring searches and a condition report before listing. Voluntary for now.', 'https://www.gov.uk/government/consultations/home-buying-and-selling-reform/outcome/home-buying-and-selling-reform-roadmap']
];

/* Title reader. [id, colour, regex, heading, meaning, action, problem id, enquiry text]. Colours follow title plan tints. */
O.TITLE_RULES = [
['possess', 'red', /\bpossessory\b[^.\n]*/i, 'Possessory title', 'The Land Registry does not guarantee anything that existed before registration.', 'Ask how it arose, whether it can be upgraded, and whether there is insurance. Check the lender accepts it.', 'possess', 'The title is possessory. Please explain how this arose, supply any statutory declaration lodged and any indemnity policy, and confirm whether an application to upgrade has been made.'],
['goodlease', 'red', /good leasehold/i, 'Good leasehold title', 'The landlord\'s right to grant the lease was never proved.', 'Look for the freehold title and ask for an upgrade or insurance.', 'possess', 'The title is good leasehold only. Please deduce the superior title or provide indemnity insurance acceptable to our client\'s lender.'],
['qualified', 'red', /\bqualified\b (?:freehold|leasehold|title)/i, 'Qualified title', 'The Land Registry spotted a specific flaw and will not guarantee it.', 'Read the entry that explains the flaw. Many lenders will refuse.', 'possess', 'The title is qualified. Please explain the qualification and how the Seller proposes to deal with it.'],
['forma', 'red', /no disposition by a sole proprietor[\s\S]{0,260}?(?:court\.?|arises[^.]*\.)/i, 'Form A restriction: do not pay one owner alone', 'The home is held on trust, probably as tenants in common. Paying a single seller would not give a clean receipt.', 'Make sure two trustees sign the transfer, or get the restriction cancelled first.', 'forma', 'There is a Form A restriction. Please confirm that two trustees will execute the transfer and give a receipt for the purchase money.'],
['formk', 'red', /no disposition of the registered estate[^.]{0,200}written notice of the disposition was given to[^.]*\./i, 'Restriction protecting a creditor', 'Someone has a charging order over one owner\'s share. They must be told about the sale.', 'Find out the debt, give the notice it asks for and keep proof.', 'charge2', 'Please confirm the debt behind the restriction requiring notice to be given will be discharged on completion, and supply the certificate needed to comply with it.'],
['mgmt', 'brown', /no (?:disposition|transfer)[^.]{0,220}(?:certificate|consent)[^.]{0,220}(?:management|estate|limited|clause|paragraph|secretary|conveyancer)[^.]*\./i, 'Restriction needing a certificate', 'The buyer cannot be registered until the named person signs a certificate.', 'Find out who gives it, what they charge and how long they take. Get it for completion.', 'restrict', 'Please confirm that the certificate required by the restriction in the proprietorship register will be handed over on completion, and who will pay for it.'],
['chargerestr', 'blue', /no disposition[^.]{0,200}written consent signed by the proprietor for the time being of the charge[^.]*\./i, 'Lender\'s restriction', 'Protects the mortgage lender. Routine.', 'It goes when that mortgage is paid off. Name the charge in the undertaking.', 'restrict', ''],
['charge', 'blue', /registered charge(?:s)? dated[^.\n]*/gi, 'Registered charge', 'A mortgage or other secured loan. Each has to be cleared on completion.', 'Match each one to a redemption figure and a named undertaking.', 'charge2', 'Please confirm that you will undertake on completion to discharge each registered charge, identified by date and lender.'],
['chargingorder', 'red', /(?:interim|final) charging order[^.\n]*|equitable charge[^.\n]*/i, 'Charging order', 'A court has secured a debt on this property.', 'Get the sum owed in writing. It must be paid or released.', 'charge2', 'Please supply a redemption figure for the charging order and confirm it will be discharged on completion.'],
['bankr', 'red', /\bbankrupt(?:cy)?\b[^.\n]*/i, 'Bankruptcy entry', 'The owner may no longer be able to sell. Control may have passed to a trustee.', 'Stop. Find out who the trustee in bankruptcy is and deal with them.', 'bankrupt', 'There is a bankruptcy entry on the title. Please confirm the position and who has authority to sell.'],
['homer', 'red', /(?:home rights|matrimonial home rights)[^.\n]*|family law act 1996[^.\n]*/i, 'Home rights notice', 'A spouse or civil partner has registered a right to live there.', 'Get the signed release (HR4) before exchange, and make sure they are moving out.', 'divorce', 'Please provide form HR4 executed by the person with the benefit of the home rights notice, to be held to our order pending exchange.'],
['unilat', 'red', /unilateral notice[^.]*\./i, 'Unilateral notice', 'Someone claims an interest without the owner agreeing. The Land Registry has not checked it is valid.', 'Find out what it is. Get form UN2 from the beneficiary before exchange.', 'notice', 'Please explain the unilateral notice, supply the document it protects, and confirm it will be removed before completion.'],
['caution', 'red', /\bcaution(?:s)? (?:against|in favour|dated)[^.\n]*/i, 'Old caution', 'A claim registered before October 2003. Still effective until removed.', 'Ask for form CN1 or a withdrawal.', 'notice', 'Please supply evidence of the interest protected by the caution and confirm that it will be withdrawn before completion.'],
['option', 'red', /\b(?:option to purchase|right of pre-?emption|estate contract|agreement for sale)\b[^.\n]*/i, 'Option, pre-emption or estate contract', 'Someone else may have a right to buy this land.', 'Get the document. Check it is not triggered by this sale, or has ended.', 'overage', 'Please supply a copy of the option, pre-emption or contract noted on the register, and confirm it does not affect this sale.'],
['overage', 'red', /\b(?:overage|clawback|uplift)\b[^.\n]*/i, 'Overage', 'A former owner may be paid if the land gets more valuable, usually through planning permission.', 'Check what triggers it, how much, and when it ends.', 'overage', 'Please supply the overage deed and confirm whether a deed of covenant is needed from our client.'],
['missingcov', 'brown', /neither the original deed nor a certified copy[^.]*\./i, 'Covenants nobody can read', 'The land is bound by rules whose wording was never lodged.', 'Ask for old papers. Otherwise get unknown covenant insurance.', 'missingcov', 'The register refers to covenants of which no copy was produced on first registration. Please supply a copy, or indemnity insurance at the Seller\'s cost.'],
['indem', 'brown', /covenant to observe and perform[^.]*\./i, 'Indemnity covenant', 'The current owner promised to obey old covenants and protect the previous owner. They will want the same promise from the buyer.', 'Seller: require it in the contract. Buyer: expect it in the TR1, and sign.', 'covenant', ''],
['restcov', 'brown', /\b(?:restrictive )?covenants?\b/i, 'Covenants', 'Promises about how the land is used. They pass to the buyer.', 'Read the full wording in the deed or schedule. Test it against the works done and the buyer\'s plans.', 'covenant', 'Please confirm the Seller has complied with all covenants on the title and has received no complaint or notice of breach.'],
['rentch', 'brown', /\brent ?charges?\b[^.\n]*/i, 'Rentcharge', 'A yearly sum payable by the freeholder.', 'Find out who collects it and how much. Check the remedies clause against the lender\'s rules.', 'rentcharge', 'Please supply the deed creating the rentcharge, receipts for the last three years and confirmation there are no arrears.'],
['chancel', 'brown', /\bchancel\b[^.\n]*/i, 'Chancel repair', 'The land may have to contribute to church repairs.', 'It is on the register, so it binds the buyer. Get details and consider insurance.', 'chancel', 'Please supply details of the chancel repair liability noted on the title and any claim made.'],
['mines', 'grey', /mines and minerals[^.\n]*/i, 'Mines and minerals excepted', 'Someone else owns what is underground. Very common.', 'Check there is no right to work from the surface. Consider a mining search.', 'mining', ''],
['flying', 'brown', /flying freehold|(?:first|upper) floor (?:only )?(?:is|are) (?:included|not included)|only the (?:ground|first|second)[^.\n]*floor[^.\n]*/i, 'Part of the building is at a different level', 'The title may overlap a neighbour\'s vertically.', 'Compare with the survey. Check for rights of support and access.', 'flying', 'Part of the property appears to be a flying freehold. Please confirm what rights of support, shelter and access for repair exist.'],
['s106', 'brown', /section 106|section 52[^.\n]*town and country/i, 'Planning agreement', 'A binding deal with the council, sometimes limiting who can live there or how much it sells for.', 'Get it, and check every obligation has been met.', 'nopp', 'Please supply the planning agreement and evidence that all obligations have been discharged.'],
['row', 'green', /right(?:s)? of way[^.\n]*/i, 'Right of way', 'Either a benefit (you may cross other land) or a burden (others may cross yours). The wording tells you which.', 'Mark the route on the plan. Check it covers vehicles and services if needed, and who pays for repairs.', 'access', 'Please confirm who maintains the way referred to in the register, what the Seller has contributed, and that there have been no disputes.'],
['drain', 'green', /(?:right[^.\n]*(?:drain|sewer|pipes|cables)|passage of water|free passage)[^.\n]*/i, 'Rights for drains and services', 'Pipes or cables cross between properties.', 'Check you have the right to connect and to go in for repairs.', 'access', ''],
['light', 'grey', /light (?:or|and) air/i, 'No right to light', 'The owner cannot object to nearby building on the ground of lost light under this deed.', 'Mention it if the view or light matters to the client.', 'road', ''],
['substation', 'grey', /sub-?station[^.\n]*/i, 'Electricity substation', 'The power company has a lease or rights for equipment.', 'Usually harmless. Report it to the buyer and lender.', 'notice', ''],
['solarlease', 'brown', /solar[^.\n]*|air ?space[^.\n]*lease/i, 'Solar or airspace lease', 'A company may hold a lease of the roof.', 'Get the lease and check it against the lender\'s requirements.', 'solar', 'Please supply the solar panel lease and evidence of the lender\'s consent to it.']
];

O.SAMPLE_TITLE = `Title number: MWK48213
Edition date: 14 March 2026

A: PROPERTY REGISTER
This register describes the land and estate comprised in the title.
WESTMOOR : MARLOW RISE
1 (02.06.1987) The Freehold land shown edged with red on the plan of the above title filed at the Registry and being 14 Marlow Rise, Westmoor (WM4 7QT).
2 The land has the benefit of a right of way on foot and with vehicles over the passageway tinted brown on the title plan.
3 The mines and minerals are excepted from this registration.

B: PROPRIETORSHIP REGISTER - ABSOLUTE FREEHOLD
This register specifies the class of title and identifies the owner.
1 (11.09.2014) PROPRIETOR: DANIEL OKAFOR and HELEN MARY OKAFOR of 14 Marlow Rise, Westmoor WM4 7QT.
2 (11.09.2014) The price stated to have been paid on 29 August 2014 was £214,000.
3 (11.09.2014) The Transfer to the proprietor contains a covenant to observe and perform the covenants referred to in the Charges Register and of indemnity in respect thereof.
4 (11.09.2014) RESTRICTION: No disposition by a sole proprietor of the registered estate (except a trust corporation) under which capital money arises is to be registered unless authorised by an order of the court.
5 (11.09.2014) RESTRICTION: No disposition of the registered estate by the proprietor of the registered estate is to be registered without a written consent signed by the proprietor for the time being of the Charge dated 29 August 2014 in favour of Prudhoe Building Society referred to in the Charges Register.

C: CHARGES REGISTER
This register contains any charges and other matters that affect the land.
1 A Conveyance of the land in this title and other land dated 4 February 1931 made between (1) Albert Finch and (2) George Mellor contains restrictive covenants but neither the original deed nor a certified copy or examined abstract thereof was produced on first registration.
2 (11.09.2014) REGISTERED CHARGE dated 29 August 2014.
3 (11.09.2014) Proprietor: PRUDHOE BUILDING SOCIETY of 1 Quay Street, Newcastle.
4 (20.01.2021) REGISTERED CHARGE dated 8 January 2021.
5 (20.01.2021) Proprietor: BRIGHTLINE FINANCE LIMITED (Co. Regn. No. 00000000) of 9 Canal Road, Leeds.

End of register`;

/* Practice: [question, [[answer, right?, why]], problem id] */
O.DRILLS = [
['It is 11:40 on completion day. An email from the seller\'s solicitor says their bank details have changed. What do you do?', [['Send to the new account. Completion is at 2pm.', 0, 'This is exactly the pressure a fraudster is relying on.'], ['Reply to the email and ask them to confirm.', 0, 'If the mailbox is hacked, the criminal answers you.'], ['Ring the firm on a number from its official website.', 1, 'An independent number is the only safe check. Being late costs a little interest. Being wrong costs everything.']], 'fraud'],
['A buyer\'s father is lending them £30,000 but asks you to call it a gift, "to keep the lender happy".', [['Fine, if he signs the gift letter.', 0, 'You would be helping to mislead a lender. That is mortgage fraud.'], ['Tell them it has to be declared as a loan, and that the lender must agree.', 1, 'You act for the lender too. If the client will not let you tell it, you must stop acting for the lender.'], ['Say nothing. It is a family matter.', 0, 'You know, so silence is a breach of the lender\'s instructions.']], 'gift'],
['The register has a Form A restriction. The husband has died and his widow is selling alone. What does the buyer need?', [['Just the death certificate.', 0, 'With a Form A restriction, his share may belong to someone else under his will.'], ['A second trustee to sign the transfer with her.', 1, 'Paying two trustees overreaches any hidden share. The money carries the claim, not the house.'], ['Her will.', 0, 'Her own will has nothing to do with it.']], 'forma'],
['A loft room has no building regulations certificate. The seller offers to ring the council to ask about it.', [['Good idea, find out for sure.', 0, 'Contacting the council will normally make indemnity insurance unavailable.'], ['Hold off until you have decided between insurance, regularisation and an inspection.', 1, 'Once the council knows, one of the options disappears. And remember that insurance does not make the loft safe.'], ['Ignore it, it is not a legal issue.', 0, 'It affects enforcement, safety, value and the mortgage.']], 'nobr'],
['You have done an OS1 search. Completion slips so the 30 working days will run out before you can apply. You search again. What have you got?', [['An extra 30 days added to the first search.', 0, 'A common mistake. Priority cannot be extended.'], ['A new priority period from today, behind anything lodged in between.', 1, 'Check the new result for entries that arrived after the first search.'], ['Nothing, only one search is allowed.', 0, 'You can search again as often as you like.']], 'priority'],
['Your client is selling and buying. The buyer at the bottom says "let\'s just exchange your sale now and sort the purchase next week".', [['Agree. A sale in the hand is worth it.', 0, 'Your client could be bound to move out with nowhere to go.'], ['Refuse, unless the client has knowingly chosen to have a gap.', 1, 'Exchange both at once, unless they have clear written plans for the time between.'], ['Exchange the purchase first instead.', 0, 'Then they could end up owning two homes with no money from the sale.']], 'dates'],
['A flat has 78 years left on its lease. The buyer loves it and asks if that matters.', [['No, 78 years is longer than they will live there.', 0, 'What matters is what the next buyer and their lender will say.'], ['Yes. It is under 80, so extending costs more, and the lender may refuse.', 1, 'Consider having the seller start the claim, or a price cut to pay for it.'], ['Only if there is ground rent.', 0, 'Ground rent matters too, but the years left are a separate problem.']], 'shortlease'],
['The house burns down two weeks after exchange. The buyer has no insurance. Who loses, under the standard conditions?', [['The seller. They still own it.', 0, 'Legally they do, but the contract passes the risk on exchange.'], ['The buyer, who must still complete.', 1, 'This is why cover starts the minute contracts are exchanged.'], ['Nobody. The contract ends.', 0, 'It does not end automatically.']], 'damage'],
['The buyer fails to complete at 2pm. The seller wants to keep the deposit and re-list tonight.', [['Yes, the contract is over.', 0, 'Time is not usually "of the essence" until you make it so.'], ['Serve notice to complete first, and wait 10 working days.', 1, 'Only once that runs out can the seller end the contract and keep the deposit.'], ['No, they can only claim interest.', 0, 'Interest is due, and more if the buyer never completes.']], 'nocomplete'],
['The TA13 asks you to "undertake to redeem the mortgage". There is a second charge you have only just seen.', [['Sign it. They only mean the main one.', 0, 'Your firm could be personally liable for everything.'], ['Undertake to redeem named charges only, once you have figures and enough money for both.', 1, 'Name the lender and date of each charge. Never promise what you have not checked you can pay for.'], ['Leave it blank and complete.', 0, 'The buyer cannot safely pay without an undertaking.']], 'charge2'],
['An unmarried couple are buying. One is putting in £80,000 and the other £5,000. They both say "just put us as joint tenants, it\'s fine".', [['Do it. Those are their instructions.', 0, 'They may not know that it means 50/50, whatever they put in.'], ['Explain in writing what it means for each of them, then take written instructions.', 1, 'They can still choose it. But the one with £80,000 has to understand what happens in a split.'], ['Refuse and make them tenants in common.', 0, 'It is their choice, once informed.']], 'shares'],
['Your client wants to buy an occupied rental and move in. The landlord says "the tenants will be gone by completion".', [['Exchange, with vacant possession in the contract.', 0, 'A contract does not remove tenants. Your client may be left suing while paying for somewhere else.'], ['Wait until they have left and it has been inspected.', 1, 'Since May 2026 there is no quick route, and the seller\'s claim does not pass to the buyer.'], ['Buy, then evict them yourself.', 0, 'You would be the landlord, starting again from the beginning, and in breach of a residential mortgage.']], 'tenant'],
['You suspect the deposit came from crime. You have told your reporting officer. The client rings to ask why it is taking so long.', [['Tell them you have made a report.', 0, 'Tipping off is a criminal offence.'], ['Give a neutral reply and take advice from your reporting officer.', 1, 'Agree with the officer what can be said. Do not move the money without consent.'], ['Return the money and close the file.', 0, 'Sending it back could itself be a money laundering offence.']], 'funds'],
['The seller\'s form says "no disputes". On moving in, the buyer learns there was a two-year row with next door. What might they have?', [['Nothing. Buyer beware.', 0, 'That covers physical faults you could find, not false answers.'], ['A claim for misrepresentation.', 1, 'A false written answer that they relied on. In one reported case, hiding a neighbour dispute cost the sellers £67,000.'], ['A right to cancel within 14 days.', 0, 'There is no cooling-off period for buying a home this way.']], 'misrep']
];
})();
