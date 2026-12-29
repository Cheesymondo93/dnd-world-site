/* Offer to Keys: what can go wrong, and every sensible way out.
   P(id, category, severity 1-3, title, what it means, first move, [[option, when it fits, the catch]], extra search words) */
(function () {
const list = [];
let cat = '';
const P = (id, sev, t, w, first, o, kw) => list.push({ id, cat, sev, t, w, first, o, kw: kw || '' });

cat = 'Title';
P('unreg', 2, 'The land has never been registered',
  'Ownership has to be proved from the paper deeds. It is slower, not worse. Buying it triggers compulsory first registration within two months of completion.',
  'Find a good root of title at least 15 years old and check every link since.',
  [['Buy on the deeds', 'The chain is complete and the originals exist.', 'The buyer pays the full first registration fee and waits months.'],
   ['Ask the seller to register first', 'There are gaps, or the plan is poor.', 'Could add many months unless the Land Registry agrees to expedite.'],
   ['Conditional contract', 'Everyone wants to commit now.', 'Neither side has a fixed date until the title is registered.']], 'deeds epitome root');
P('lost', 3, 'The original deeds are missing',
  'For registered land it rarely matters, because the register is the proof. For unregistered land the deeds are the proof, and without them the buyer may get only a possessory title.',
  'Write to every past lender, solicitor and bank before assuming they are gone.',
  [['Rebuild the title', 'Copies exist and someone can swear how the originals were lost.', 'Needs a statement (form ST3) and good evidence. The Land Registry decides what class of title to give.'],
   ['Seller applies for registration first', 'The buyer or lender will not take the risk.', 'Slow. The buyer may not wait.'],
   ['Indemnity insurance', 'The class of title will be less than absolute.', 'Pays out for a loss. Does not improve the title.']], 'lost destroyed deeds');
P('access', 3, 'There is no legal right to reach the property',
  'Using a track for years is not the same as having a right to use it. Without one the owner could, in theory, be shut out, and no lender will lend.',
  'Find out who owns the access with an index map search, then how long it has been used and how.',
  [['Get a deed of easement', 'The owner is known and willing.', 'They may want money. Their lender may have to agree.'],
   ['Claim by long use', 'It has been used openly, without permission, for 20 years or more.', 'Needs sworn evidence (form ST4). The Land Registry notifies the owner.'],
   ['Indemnity insurance', 'The owner cannot be traced and use is unchallenged.', 'Usually void if anyone has already contacted the owner.'],
   ['Walk away or renegotiate', 'The owner is hostile.', 'Costs so far are lost.']], 'easement right of way landlocked track drive ransom strip');
P('missingcov', 2, 'The register mentions covenants nobody can find',
  'Some old deeds created restrictions, but no copy was produced when the land was first registered. The land is still bound by rules nobody can read.',
  'Ask the seller\'s side for their old papers and any past insurance policy.',
  [['Unknown covenant insurance', 'The house has stood unchallenged for years.', 'Does not cover new building works unless you say so when buying it.'],
   ['Search neighbouring titles', 'The estate was sold off in plots by one owner.', 'A copy may surface with a neighbour. Costs a few pounds per title.']], 'restrictive covenants neither original deed nor certified copy produced');
P('covenant', 2, 'A covenant stops what the buyer wants to do',
  'Restrictive covenants pass with the land. A rule from 1932 banning a second house, a business or a caravan may still be enforceable by neighbours.',
  'Work out who has the benefit of it today, and whether anyone could realistically enforce it.',
  [['Get a release or consent', 'The person with the benefit can be identified.', 'They can ask for a payment.'],
   ['Insure', 'The covenant is old and there has been no contact.', 'Insurers will want to know the plans.'],
   ['Apply to the Upper Tribunal', 'The covenant is obsolete or blocks reasonable use.', 'Slow and costly.'],
   ['Do not buy', 'The plan is the reason for buying.', 'Costs so far are lost.']], 'restrictive covenant business extension caravan');
P('covbreach', 2, 'The seller has already broken a covenant',
  'A common example is an extension built without the consent of the original developer. The new owner takes on the risk of a claim.',
  'Find out what was done, when, and whether anyone has complained.',
  [['Retrospective consent', 'The developer or its successor still exists.', 'Fees, delay, and it can wake a sleeping dog.'],
   ['Breach of covenant insurance', 'The breach has gone unchallenged for a year or more.', 'Void if the beneficiary has been contacted.'],
   ['Accept it', 'The breach is over 20 years old and the lender\'s rules allow it.', 'Get the client\'s decision in writing.']], 'breach covenant indemnity');
P('boundary', 2, 'The plan does not match what is on the ground',
  'Title plans show general boundaries, not exact ones. A few inches is normal. A missing garden, garage or strip of land is not.',
  'Get the client to mark up the plan and send photos. Then check the neighbouring titles.',
  [['Seller proves and transfers it', 'The land is theirs but was left off, or sits in another title.', 'Needs correcting before exchange.'],
   ['Claim by long occupation', 'It has been fenced in for at least 10 years (registered) or 12 (unregistered).', 'The registered owner is told, and usually has a chance to object.'],
   ['Statutory declaration and insurance', 'The strip is small and unclaimed.', 'The buyer gets evidence, not ownership.'],
   ['Boundary agreement', 'The neighbours are friendly.', 'Get lender consent if a title is affected.'],
   ['Cut the price', 'The land cannot be included.', 'Tell the lender. The valuation may have assumed it.']], 'fence garden garage adverse possession squatter');
P('possess', 2, 'The title is possessory, qualified or good leasehold',
  'The Land Registry guarantees less than normal. Possessory usually means the deeds were lost or it was claimed by occupation. Good leasehold means the landlord\'s title was not checked.',
  'Check whether it can now be upgraded. Possessory freehold can often be upgraded after 12 years.',
  [['Upgrade the class (form UT1)', 'Enough time has passed, or the missing title can be shown.', 'Adds time if done before the sale.'],
   ['Insurance', 'The lender accepts it.', 'Check cover equals the full price and passes to later owners.'],
   ['Seek the freehold title', 'It is good leasehold and the freeholder is registered.', 'May solve it for the price of a few official copies.']], 'class of title possessory absolute');
P('forma', 2, 'A Form A restriction, and only one person is selling',
  'The register says that money from a sale must not be paid to a single owner. It protects someone whose name may not be on the title. Paying one person alone could leave the buyer bound by that hidden share.',
  'Ask who the beneficiaries are and why there is only one legal owner.',
  [['Appoint a second trustee', 'There is any doubt, or any other beneficiary.', 'Simple. The second trustee signs the transfer and gives a receipt.'],
   ['Cancel the restriction', 'The seller can prove they now own the whole beneficial interest.', 'Needs form RX3 with ST5 or a statutory declaration.']], 'restriction sole proprietor capital money tenants in common trustee');
P('charge2', 3, 'There is a second mortgage or charging order',
  'Everything secured on the property must be cleared for the buyer to get a clean title. Creditors who win in court can also secure their debt on a home. Beneficial interest charging orders show up as a restriction.',
  'Get a redemption figure for each one today, and add them up against the price.',
  [['Pay it on completion', 'There is enough money.', 'Get a named undertaking for each charge.'],
   ['Negotiate a release', 'The money falls short.', 'Creditor must agree in writing before exchange.'],
   ['Give notice only', 'It is a Form K restriction over one co-owner\'s share.', 'Two trustees\' receipt normally overreaches it, but notice has to be given.']], 'second charge charging order ccj form k restriction');
P('notice', 2, 'A unilateral notice, agreed notice or old caution',
  'Somebody has told the Land Registry they have a claim: an option, an unfinished sale, a dispute, home rights. It stays until it is removed, and the buyer takes subject to it.',
  'Get a copy of the application or deed behind it, and ask the seller to explain it.',
  [['Beneficiary withdraws it', 'The matter is over.', 'Get the signed form (UN2 or CN1) before exchange.'],
   ['Seller applies to cancel', 'The claim has no basis (form UN4).', 'The claimant gets time to object, and a dispute could end up at tribunal.'],
   ['Accept it', 'It is harmless, such as a substation lease.', 'Report it to buyer and lender.']], 'unilateral notice caution option estate contract');
P('restrict', 2, 'A restriction needs a consent or certificate',
  'A restriction is a lock on the register. The Land Registry will refuse the buyer\'s application until the exact person named in it signs the exact thing it asks for.',
  'Read the wording and find out now who signs, what it costs and how long it takes.',
  [['Get the certificate for completion', 'It is a management company or estate restriction.', 'Often needs arrears cleared and a deed of covenant first.'],
   ['Lender\'s consent', 'It protects a mortgage that is being paid off.', 'Falls away with the discharge.'],
   ['Apply to cancel or modify', 'The company has been dissolved or cannot be found.', 'Needs evidence. Allow months.']], 'restriction certificate management company rx1');
P('rentcharge', 2, 'Estate charges on a freehold house',
  'Private estates charge for roads and green space. Freeholders cannot yet challenge these as easily as leaseholders can. On estate rentcharges, an old rule (section 121 of the Law of Property Act 1925) can allow drastic action over small arrears.',
  'Read the deed for how the charge is worked out and what happens on non-payment.',
  [['Deed of variation', 'The lender objects to the remedies clause.', 'The estate company charges for it.'],
   ['Insurance', 'The company will not vary.', 'Check the lender accepts it.'],
   ['Proceed and budget', 'The charge is modest, fair and capped.', 'Better rights for freeholders are planned but not yet in force.']], 'fleecehold estate rentcharge management fee section 121');
P('flying', 2, 'Part of the property sits over or under someone else\'s',
  'A "flying freehold" is a room over a shared passage, or a balcony above a neighbour. The law makes it hard to force the other owner to repair their part.',
  'Work out what share of the floor area flies, and check the lender\'s limit.',
  [['Rely on existing rights', 'The deeds give rights of support and access for repair.', 'Check they cover both sides.'],
   ['Deed of mutual covenant', 'The neighbour will cooperate.', 'Takes time.'],
   ['Flying freehold insurance', 'The rights are missing.', 'Not every lender accepts it.']], 'flying freehold passage overhang');
P('chancel', 1, 'Chancel repair liability',
  'Some homes were once liable for repairs to the parish church. Since 13 October 2013 a buyer who pays for registered land is generally only bound if it is already noted on the title.',
  'Check the register for a notice first. If there is none, the risk is usually low.',
  [['Do nothing', 'The land is registered, has been sold for value since October 2013 and has no notice.', 'Record the reasoning on file.'],
   ['Insurance', 'The land is unregistered, was inherited, or the client wants certainty.', 'Cheap. Do not contact the church first.']], 'church chancel parish');
P('sixmonths', 2, 'The seller has owned it for less than six months',
  'Quick resales are a warning sign for mortgage fraud and price inflation. Most lenders want to be told.',
  'Ask why it is being resold and what they paid, then report it to the lender.',
  [['Report and wait', 'There is a mortgage.', 'The lender may decline or ask questions.'],
   ['Proceed with care', 'There is an ordinary reason, such as an executor, repossession or part-exchange sale.', 'These are often excepted. Check the handbook.']], 'back to back resale flip');
P('overage', 3, 'An overage, option or right of first refusal',
  'Someone may be owed money if the land is developed, or may have the right to buy it before anyone else.',
  'Get the deed. Check whether it is triggered by this sale and when it ends.',
  [['Comply and move on', 'The buyer signs a deed of covenant to continue the overage.', 'Future development will cost more.'],
   ['Get a release', 'The time is nearly up or the holder will sell the right.', 'Price is a negotiation.'],
   ['Offer it to the holder first', 'It is a right of pre-emption.', 'Follow the timetable exactly.']], 'overage clawback option pre-emption uplift');
P('name', 1, 'A name does not match the title',
  'Marriage, divorce, deed poll or a typing error. The Land Registry will query any mismatch, so prove the link now.',
  'Ask for the certificate or deed poll.',
  [['Send the evidence with the application', 'There is a certificate or deed poll.', 'Keep a certified copy.'],
   ['Statement of truth', 'The person is known by two versions of a name.', 'The conveyancer may be able to certify identity.']], 'maiden name marriage certificate deed poll');

cat = 'Building and works';
P('nobr', 2, 'No building regulations sign-off',
  'Building regulations are about safety, not appearance. A completion certificate shows an inspector was happy. The council can require work to be put right for up to 10 years after it was finished. After that the safety question remains.',
  'Find out what was done and when. Do not let anyone call the council yet.',
  [['Find or request the certificate', 'An application was made but never signed off.', 'A final inspection may be possible even years later.'],
   ['Regularisation certificate', 'The seller has time and the work is sound.', 'The council may want it opened up, or changed.'],
   ['Indemnity insurance', 'The work is over a year old and nobody has contacted the council.', 'Covers enforcement only. It does not mean the work is safe.'],
   ['Structural inspection', 'A wall has gone or a loft is being used as a bedroom.', 'The only option that answers "will it fall down?"']], 'completion certificate loft extension wall building control regularisation');
P('nopp', 2, 'No planning permission for the works',
  'Some works need no application because they are "permitted development". If they did need one, the council can act for 10 years in England. For ordinary building work finished before 25 April 2024 the old four-year limit can still apply. Wales has kept the four-year limit for building work.',
  'Check whether it was permitted development, and when it was finished.',
  [['Lawful development certificate', 'It was permitted, or the time limit has passed.', 'Costs a fee and takes about eight weeks.'],
   ['Retrospective application', 'The limit has not passed and it is likely to be approved.', 'Alerts the council. Could be refused.'],
   ['Indemnity insurance', 'It has been there over a year with no complaints.', 'Void once the council is contacted.']], 'planning permission permitted development enforcement four year ten year');
P('fensa', 1, 'Missing window, electrical or boiler certificates',
  'Replacement windows since 1 April 2002, notifiable electrical work since 1 January 2005 and gas boilers since 1 April 2005 should have been certified or signed off by the council.',
  'Search the installer schemes online (FENSA, CERTASS, Gas Safe, NICEIC). Copies are cheap.',
  [['Order a duplicate', 'It was registered.', 'A few days and a small fee.'],
   ['Inspect instead', 'It is electrics or gas. A safety check tells you more than an old certificate.', 'The buyer usually pays.'],
   ['Insurance', 'The lender insists.', 'Often not worth it for windows, where the enforcement risk is tiny.']], 'fensa windows boiler gas electric certass');
P('listed', 3, 'Unauthorised work to a listed building',
  'Altering a listed building without consent is a crime, there is no time limit for enforcement, and a new owner can be ordered to put back what a past owner removed.',
  'List every change since the listing date and match it to a consent.',
  [['Retrospective consent', 'The work is sympathetic.', 'Not guaranteed, and does not wipe out the past offence.'],
   ['Insurance', 'The work is old and minor.', 'Harder to get and more limited than for ordinary homes.'],
   ['Price reduction to fund reversal', 'The work clearly harmed the building.', 'Get a specialist to cost it.']], 'listed building consent conservation area article 4');
P('knotweed', 2, 'Japanese knotweed',
  'It spreads, can affect value, and must be disclosed on the TA6. Lenders look for a professional treatment plan with an insurance-backed guarantee.',
  'Get a specialist survey, and tell the lender.',
  [['Treatment plan and guarantee', 'The seller will pay for it, or a retention is agreed.', 'Treatment takes years. The guarantee should pass to the buyer.'],
   ['Price reduction', 'The buyer is paying cash and knows the risk.', 'It can come back, and affect resale.'],
   ['Withdraw', 'The lender refuses.', '']], 'japanese knotweed invasive plant');
P('septic', 2, 'A septic tank that breaks the rules',
  'A tank may not discharge straight into a ditch, stream or river. The owner has to replace or upgrade it, and the cost can run to five figures.',
  'Get a drainage engineer to say what it is and where it empties.',
  [['Seller upgrades before completion', 'There is time.', 'Get the installation and building control papers.'],
   ['Price reduction or retention', 'The buyer will do the work.', 'The lender must be told about a retention.'],
   ['Connect to the mains', 'There is a sewer nearby.', 'Needs rights over any land in between.']], 'septic tank cesspit treatment plant binding rules drainage');
P('solar', 2, 'Leased solar panels',
  '"Free" panels normally come with a 25-year lease of the roof. Some lenders refuse, and an extension or loft conversion may be blocked.',
  'Read the roof lease against the lender\'s requirements.',
  [['Accept the lease', 'It meets the lender\'s minimum terms.', 'Buyer inherits it, usually without the best income.'],
   ['Buy the panels out', 'The provider offers a price.', 'Seller normally pays.'],
   ['Lender-specific variation', 'One clause is the problem.', 'Slow.']], 'solar panels roof lease feed in tariff');
P('survey', 2, 'The survey found something serious',
  'Damp, movement, roof, wiring. The buyer is not committed yet, so this is the time to use what they know. After exchange it is too late.',
  'Get a specialist quote for the repair, so the conversation is about a number.',
  [['Renegotiate', 'The fault was not obvious or disclosed.', 'Expect to meet in the middle. Tell the lender the new price.'],
   ['Seller repairs first', 'The fix is quick and has a guarantee.', 'You are relying on the seller\'s choice of builder.'],
   ['Retention', 'The work must follow completion.', 'Agree exactly who releases the money and when.'],
   ['Withdraw', 'The cost or the unknowns are too big.', 'Survey and legal costs are lost.']], 'damp subsidence roof renegotiate structural');
P('sewer', 2, 'Built over a public sewer',
  'The water company has a right to reach its pipes. If an extension was built over or within 3 metres of one without agreement, it could cause trouble when repairs are needed.',
  'Ask for the build-over agreement or building control file.',
  [['Find the agreement', 'The work went through building control, which usually consulted the water company.', ''],
   ['CCTV survey', 'The pipe\'s condition is unknown.', 'Some water companies will then give comfort.'],
   ['Insurance', 'There is no agreement and no contact has been made.', 'Will not fix a blocked drain.']], 'build over sewer drain con29dw extension');
P('defects', 2, 'Something is wrong after moving in',
  'Old houses come as they are. There is a claim only if the seller, surveyor or conveyancer got something wrong: a false answer, a missed defect, a missed document.',
  'Photograph it, get a professional opinion, and find the exact answer in the TA6 that was untrue.',
  [['Claim for misrepresentation', 'A written answer was false and you relied on it.', 'You must show the seller knew, or had no good reason to believe it.'],
   ['Claim against the surveyor', 'A competent survey at that level would have found it.', 'Complain to the firm first, then the ombudsman.'],
   ['Use the warranty', 'It is a new build in its first 10 years.', 'First 2 years: go to the builder.'],
   ['Fix it yourself', 'The cost is less than the fight.', '']], 'hidden defect after completion claim leak');

cat = 'Searches';
P('flood', 2, 'The search shows flood risk',
  'It is a computer model, not a history. What matters is whether it has flooded, whether it can be insured at a fair price, and whether it will resell.',
  'Get real insurance quotes now, and ask the seller for claims history.',
  [['Proceed with insurance', 'Quotes are affordable.', 'Flood Re helps most homes built before 2009. It is due to end in 2039.'],
   ['Specialist flood report', 'The model and the ground do not agree.', 'A few hundred pounds.'],
   ['Budget for protection', 'There is a real but manageable risk.', 'Flood doors and valves cost money, and may cut premiums.'],
   ['Withdraw', 'It has flooded more than once or cannot be insured.', 'No insurance means no mortgage.']], 'flood risk environmental insurance flood re');
P('contam', 2, 'The environmental search says "further action"',
  'The site or a neighbour once had an industrial use. If land has to be cleaned up and the polluter cannot be found, the bill can fall on the current owner.',
  'Send the search company any planning documents. Many fails turn into passes.',
  [['Request a reassessment', 'The estate was built under a permission with a clean-up condition.', 'Often free and quick.'],
   ['Ask the council', 'You need to know if it is on an inspection list.', 'Rules out some insurance.'],
   ['Contaminated land insurance', 'The risk is low but cannot be closed.', 'Check the lender accepts it.']], 'contaminated land environmental fail part 2a');
P('mining', 2, 'Mining, brine or quarrying nearby',
  'Most homes in coalfields are fine. A mine entry within about 20 metres, or a past damage claim, needs a closer look.',
  'Pass the report to the surveyor and the insurer.',
  [['Interpretive report', 'There is a recorded shaft nearby.', 'Tells you if the house is in its zone of influence.'],
   ['Rely on statutory repair', 'The damage is from coal mining.', 'The Mining Remediation Authority deals with it. Other minerals have no such scheme.'],
   ['Withdraw', 'The shaft is untreated and under the house.', '']], 'coal mine shaft subsidence brine tin con29m');
P('road', 2, 'A road scheme, development or unadopted road',
  'The local search covers the property and not always the field next door. If the road outside is not adopted, the people living on it may have to pay for it.',
  'Check the council\'s planning map and the road\'s status.',
  [['Planning search of the area', 'The view or quiet matters to the buyer.', 'Cheap, and often skipped.'],
   ['Check for a road agreement and bond', 'It is a new estate.', 'Without a bond, a failed developer leaves residents with the bill.'],
   ['Confirm a right of way', 'The road is private.', 'And ask who mends it.']], 'highway adopted private road planning neighbour hs2');
P('stale', 1, 'The searches are getting old',
  'Searches are a snapshot. Lenders usually want them under six months old at completion, and careful firms like them under three months at exchange.',
  'Check the dates today, on the Dates page.',
  [['Order again', 'Exchange is still some way off.', 'Pay twice.'],
   ['Search update insurance', 'They will be slightly out of date.', 'Covers new entries, but only if the lender accepts it.']], 'search expiry six months');

cat = 'Money';
P('funds', 3, 'The money cannot be explained',
  'The conveyancer has to understand how the buyer came by the money. A gap might be innocent: cash savings, crypto, money from relatives abroad. It might also be a crime, and the conveyancer can be prosecuted for ignoring it.',
  'Ask for documents, not explanations. Do not accept any money yet.',
  [['Get better evidence', 'There is an ordinary story with papers to be found.', 'Sale statements, probate, payslips, exchange records.'],
   ['Report internally', 'You suspect something.', 'Never tell the client. Tipping off is an offence.'],
   ['Stop acting', 'Checks cannot be completed.', 'You may need consent from the National Crime Agency before returning money.']], 'source of funds aml suspicious sar crypto cash overseas');
P('gift', 2, 'The deposit is a gift',
  'Lenders accept gifts from close family, usually with conditions. If it is really a loan, or the giver wants a share, that changes the mortgage.',
  'Get the gift letter, ID and bank evidence from the giver, and tell the lender.',
  [['Clean gift', 'No repayment and no share.', 'Giver may need independent advice.'],
   ['Declared loan or share', 'They want their money back one day.', 'The lender must agree. Use a declaration of trust.'],
   ['Insolvency cover', 'The giver has debts.', 'Protects against a gift being clawed back.']], 'gifted deposit parents bank of mum and dad');
P('downval', 2, 'The lender\'s valuer says it is worth less',
  'The lender lends against its own figure, so the buyer has a bigger gap to fill.',
  'Find out the figure and the reason. A defect is a different conversation from a cautious valuer.',
  [['Renegotiate the price', 'The evidence supports the valuer.', 'Seller may test the market instead.'],
   ['Challenge it', 'There are three or more better recent sales nearby.', 'Rarely succeeds without strong evidence.'],
   ['Try another lender', 'There is time.', 'New application, new fees, new valuation.'],
   ['Put in more cash', 'The buyer wants it anyway.', 'New source of funds checks.']], 'down valuation mortgage');
P('offerexp', 2, 'The mortgage offer is about to run out',
  'Offers normally last three to six months. A slow chain can outlast one, and the replacement rate may be worse.',
  'Ask the broker now about an extension. Lenders want notice.',
  [['Extend', 'Nothing has changed.', 'May need a new credit check or payslips.'],
   ['Complete earlier', 'The chain can move.', 'Everyone has to agree.'],
   ['Reapply', 'No extension is offered.', 'Do not exchange until the new offer is in hand.']], 'mortgage offer expiry extension');
P('shortfall', 3, 'The sale will not cover what is owed',
  'Mortgage, second charges, agent and legal costs exceed the price. The seller cannot give a clear title unless the gap is filled.',
  'Get exact figures from every lender before exchange.',
  [['Seller pays the gap', 'They have savings or family help.', 'Hold it in client account before exchange.'],
   ['Lender agrees a shortfall sale', 'There is no other way.', 'Written consent needed. The seller still owes the rest.'],
   ['Do not sell yet', 'It is a small gap and there is no urgency.', '']], 'negative equity redemption shortfall');
P('lowdep', 2, 'A deposit of less than 10%',
  'Common with 95% mortgages. The contract still treats 10% as the standard, so a defaulting buyer can be asked for the rest.',
  'Agree the figure with the seller before exchange day.',
  [['Agree a reduced deposit', 'The seller is content.', 'Make sure the buyer understands the top-up risk.'],
   ['Use the sale deposit', 'The buyer is also selling.', 'Pass it up the chain. It is normal to agree a lower figure.']], 'deposit 5% reduced exchange');
P('lisa', 2, 'Lifetime ISA problems',
  'It takes up to 30 days to arrive, only works through the conveyancer, and has a £450,000 price cap.',
  'Check price, mortgage and account age against the rules today.',
  [['Use it at completion', 'The deposit can come from elsewhere.', 'Complete within 90 days of receiving it.'],
   ['Use it for the deposit', 'There is no other money.', 'Send it back if the purchase falls through.'],
   ['Withdraw and take the charge', 'The price is over the cap.', '20% charge if the purchase otherwise qualifies (from 29 October 2026), or 25% for other withdrawals.']], 'lifetime isa help to buy bonus withdrawal');
P('fraud', 3, 'Bank details have changed, or an email looks wrong',
  'Criminals watch property emails and send convincing new bank details just before a big payment. The money is often gone within minutes.',
  'Stop. Ring the firm on a number from its official website or an old letter. Never use the number in the email.',
  [['Verify by phone', 'Before every payment, every time.', 'Costs two minutes.'],
   ['Report at once', 'Money has already gone.', 'Ring your bank (159 works for most), then Report Fraud. Speed is everything.']], 'fraud scam email bank details hacked');
P('chattels', 2, 'Part of the price is for contents',
  'Carpets and curtains are not land, so no stamp duty is due on them. The figure has to be a fair second-hand value. Fitted kitchens do not count.',
  'Ask for an itemised list and sensible values.',
  [['Fair apportionment', 'It is genuine and evidenced.', 'Tell the lender. It may lend less.'],
   ['Refuse', 'It is a trick to duck under a tax band.', 'That is tax fraud, and the conveyancer would be part of it.']], 'fixtures fittings apportionment stamp duty');

cat = 'People';
P('died', 2, 'The owner has died',
  'Executors (or administrators) step into the owner\'s shoes. They can agree a sale, but need the grant to complete it.',
  'Ask where the grant application is up to.',
  [['Wait for the grant, then exchange', 'The usual, safest route.', 'Add weeks or months.'],
   ['Exchange conditionally', 'Everyone wants certainty.', 'The completion date floats until the grant arrives. Agree a long-stop date.']], 'probate executor grant letters of administration deceased estate');
P('codied', 2, 'One of two owners has died',
  'If they were joint tenants, the survivor owns it all. A death certificate is enough. If tenants in common, the share passes under the will, and a second trustee has to sign.',
  'Look for a Form A restriction on the register.',
  [['Sell with the death certificate', 'There is no restriction and nothing to suggest the joint tenancy was split.', ''],
   ['Appoint a second trustee', 'There is a restriction.', 'Any adult the survivor chooses can do it, often the conveyancer or a relative.']], 'survivor death certificate joint tenants');
P('divorce', 2, 'Separation, home rights or one owner refusing to sign',
  'Both legal owners have to sign. A spouse who is not on the title can register home rights and hold up a sale. Neither can simply be ignored.',
  'Check the register for a home rights notice, and find out whether each person has a lawyer.',
  [['Agree and hold the money', 'They will sell but not agree the split.', 'Keep the proceeds in a joint-instruction account.'],
   ['Release of home rights', 'The spouse consents (form HR4).', 'They need independent advice.'],
   ['Transfer of equity', 'One is keeping the home.', 'The lender must approve the one who stays.'],
   ['Court order for sale', 'One refuses.', 'Months, and costly.']], 'divorce separation home rights matrimonial refuse sign tolata');
P('occupier', 2, 'Another adult lives there',
  'Someone who lives in a home and has put money into it can have rights that bind a buyer or lender, even with nothing on the register.',
  'Name them, ask what they have contributed and get their signature before exchange.',
  [['Sign the contract as occupier', 'They are leaving with the seller.', 'They need their own advice if they may have a share.'],
   ['Sign the lender\'s consent form', 'They will live with the buyer.', 'Must be signed before completion.'],
   ['Stop', 'They refuse to sign or leave.', 'Do not exchange with someone still claiming to stay.']], 'overriding interest boland adult children partner consent');
P('poa', 2, 'Someone is signing under a power of attorney',
  'The power has to be the right kind, still alive on the day, and big enough to cover a sale of land.',
  'Get a certified copy of every page and check type, date, scope and registration.',
  [['Lasting power', 'Registered, for property and financial affairs.', 'Works even if the person has lost capacity.'],
   ['General power', 'Sole owner who still has capacity.', 'Ends if they lose capacity.'],
   ['Add another trustee', 'The attorney is also the only other owner.', 'Needed for a valid receipt.'],
   ['Court of Protection', 'There is no power and capacity has gone.', 'Allow many months.']], 'lpa epa attorney power dementia abroad');
P('capacity', 3, 'Doubt about understanding or pressure',
  'A person may be selling because a relative wants them to. A deal signed without capacity, or under pressure, can be undone.',
  'See them alone, in person if possible, and write down what they say in their own words.',
  [['Medical or professional assessment', 'You are not sure they understand.', 'Capacity is judged for this decision, on this day.'],
   ['Separate advice', 'A relative stands to gain.', 'Do not act for both.'],
   ['Stop and safeguard', 'You suspect abuse.', 'Follow your firm\'s policy.']], 'mental capacity undue influence vulnerable elderly');
P('bankrupt', 3, 'The bankruptcy search shows an entry',
  'If it is really the buyer, there is no mortgage. If it is the seller, the property may already belong to a trustee in bankruptcy, and the seller cannot sell it.',
  'Compare full name, address, date of birth and occupation. Common names throw up strangers.',
  [['Certify it is not them', 'You have solid evidence.', 'Do not rely on the client\'s word alone.'],
   ['Get the full entry', 'It might be them.', 'Order the official copy and ask the Official Receiver.'],
   ['Report to the lender', 'It is them.', 'You need the client\'s permission. Without it you must stop acting for the lender.'],
   ['Deal with the trustee', 'The seller is bankrupt.', 'The trustee must be the one to sell.']], 'k16 bankrupt insolvency');
P('tenant', 3, 'Tenants are living there',
  'A buyer expecting an empty home cannot get one just because the contract says so. In England the selling ground needs four months\' notice, then court if they stay. The case does not carry over to a buyer.',
  'Decide now: sold empty, or sold with the tenants.',
  [['Wait until they leave', 'The buyer wants to live there.', 'Do not exchange until it is empty and inspected.'],
   ['Sell as an investment', 'The buyer is a landlord.', 'Smaller pool of buyers and a lower price.'],
   ['Agreed surrender', 'The tenant will go for a payment or help.', 'Get it in writing, as a deed.']], 'sitting tenant renters rights section 21 section 8 ground 1a vacant possession');
P('shares', 2, 'Joint buyers putting in different amounts',
  'If they say nothing, they will be treated as owning equally. That can be a shock years later.',
  'Ask each of them, separately if needed, what they think is fair.',
  [['Joint tenants', 'Equal, and each wants the other to inherit.', 'Can be split later by notice.'],
   ['Fixed shares', 'They agree a percentage now.', 'Simple. Ignores later contributions.'],
   ['Declaration of trust', 'Deposits back first, or shares that change.', 'Costs extra and is worth it. Update it if things change.']], 'tenants in common declaration of trust unmarried unequal');
P('company', 2, 'The seller is a company or a lender',
  'Companies may have hidden charges, be about to fold, or be foreign. Lenders selling repossessed homes give few answers and keep marketing until exchange.',
  'Search Companies House today, and again on the day of completion.',
  [['Get the charge released', 'There is a fixed or floating charge.', 'Letter of non-crystallisation dated at completion.'],
   ['Overseas entity check', 'It was formed abroad.', 'It must be on the Register of Overseas Entities to transfer.'],
   ['Repossession', 'A lender sells with a TR2.', 'Clears that mortgage and any later ones. Rely on your survey.']], 'companies house mortgagee in possession repossession overseas entity');

cat = 'Leasehold';
P('shortlease', 3, 'The lease is getting short',
  'Below about 80 years, extending costs more because the landlord shares the extra value created ("marriage value"). Many lenders refuse leases under 70 to 85 years.',
  'Work out the exact years left and check the lender\'s minimum.',
  [['Seller starts the claim and assigns it', 'The buyer wants to continue it after completion.', 'The notice and assignment have to be done precisely.'],
   ['Extend before completion', 'The landlord is cooperative.', 'Often three to twelve months.'],
   ['Buy and extend later', 'Cash buyer, or a lender who accepts it.', 'The two-year wait was scrapped on 31 January 2025, so you can start straight away.'],
   ['Wait for reform', 'There is no rush.', 'A 990-year right and the end of marriage value are in the 2024 Act but not in force. The Court of Appeal hears a challenge in April 2027.']], 'lease extension marriage value 80 years section 42');
P('groundrent', 2, 'High or rising ground rent',
  'Ground rents that double, or exceed about 0.1% of the value, put off lenders and buyers. New long leases since 30 June 2022 can only charge a peppercorn.',
  'Write out what the rent will be at every review for the next 50 years.',
  [['Deed of variation', 'The freeholder will change it.', 'Seller should pay.'],
   ['Extend under the statute', 'The lease needs extending anyway.', 'Reduces the rent to nothing.'],
   ['Wait for the cap', 'The rent is tolerable today.', 'A £250 cap is in the Bill introduced in November 2026. It is not law yet and is expected in 2028.']], 'ground rent doubling peppercorn £250 cap');
P('cladding', 3, 'Cladding and building safety',
  'In England, blocks of 11 metres or five storeys have special rules. A qualifying lease is protected from most historic safety costs, but the paperwork proves it. Lenders have their own rules on top.',
  'Get both certificates, and ask the lender what it wants before going further.',
  [['Proceed with protections', 'Certificates are in order and work is funded.', 'Resale may still be slow.'],
   ['Seller completes the deed of certificate', 'It was never done.', 'Needs evidence from 14 February 2022.'],
   ['Withdraw', 'Nobody will confirm who pays.', 'The lender may decide for you.']], 'cladding ews1 fire safety building safety act certificate');
P('pack', 1, 'The management pack is taking forever',
  'Managing agents control the pace. There is a law to cap fees and response times, but it has not been switched on.',
  'Check it was paid for. Unpaid requests sit in a queue.',
  [['Chase by phone, and get a name', 'It is over 10 working days.', ''],
   ['Pay for the express service', 'There is one.', ''],
   ['Use last year\'s papers for now', 'The seller has accounts and insurance to hand.', 'Lets the legal review start.'],
   ['Agree a retention', 'Accounts are not finalised.', 'Covers a balancing bill after completion.']], 'lpe1 managing agent slow pack');
P('major', 2, 'Big works, arrears or a dispute in the block',
  'A new roof can mean a five-figure bill to whoever owns the flat when it is demanded.',
  'Ask for every section 20 notice and the reserve fund balance.',
  [['Seller pays or retention', 'The works were planned before the sale.', 'Agree a sum, an end date and who decides.'],
   ['Price reduction', 'The amount is known.', 'Simple and final.'],
   ['Walk away', 'There is no reserve fund and a long list.', '']], 'section 20 major works service charge arrears reserve fund');
P('consent', 1, 'The freeholder has to approve the sale',
  'Some leases need a licence to assign, a deed of covenant or a certificate before the buyer can be registered.',
  'Ask for the requirements and fees in week one.',
  [['Apply early', 'Always.', 'References and undertakings for costs.'],
   ['Use the contract right to end it', 'Consent is refused after exchange.', 'The standard conditions let either side rescind if consent is not given in time.'],
   ['Ask a court', 'Refusal is unreasonable.', 'Too slow for most sales.']], 'licence to assign deed of covenant certificate of compliance');
P('deflease', 2, 'The lease is defective, or the freeholder has vanished',
  'Perhaps nobody is obliged to repair the roof, the plan is wrong, or there has been no landlord for decades.',
  'List the gaps against the lender\'s handbook.',
  [['Deed of variation', 'The landlord exists and agrees.', 'Any lender on the title must agree.'],
   ['Insurance', 'The gap is minor, or the landlord is missing.', 'Does not repair a roof.'],
   ['Buy the freehold with neighbours', 'Everyone is fed up.', 'There is a court route for missing landlords.']], 'absent landlord defective lease variation');
P('leasealt', 2, 'The flat was altered without consent',
  'Moving a wall or laying a wood floor may break the lease. In theory a landlord can start forfeiture.',
  'Compare the lease plan with the flat today.',
  [['Retrospective licence', 'The landlord is reasonable.', 'Surveyor and legal fees, normally paid by the seller.'],
   ['Insurance', 'The change is old.', 'Void if the landlord has been told.']], 'alterations licence lease wall floor');
P('shared', 2, 'Shared ownership sticking points',
  'A housing association is a third party to everything, and has its own forms, fees and timetable.',
  'Get the association\'s sales pack and its list of documents.',
  [['Resale nomination', 'You are selling.', 'The association may have a set number of weeks to find a buyer first.'],
   ['Staircase at the same time', 'You are selling the whole.', 'Two transactions, one day.'],
   ['Choose the tax election', 'You are buying.', 'Paying on the full value now can save later. It cannot be undone.']], 'housing association staircasing nomination');

cat = 'Contract and chain';
P('misrep', 3, 'An answer turned out to be wrong',
  'If a seller gives a false answer that persuades someone to buy, the buyer may claim damages, or in serious cases undo the sale.',
  'Before exchange: correct it in writing today. After: preserve every email and stop talking to the other side directly.',
  [['Correct it', 'Nobody has exchanged.', 'The buyer can rethink.'],
   ['Agree compensation', 'It is a real but modest loss.', 'Write it down as full and final.'],
   ['Claim', 'The loss is large and the answer was careless or dishonest.', 'A licensed conveyancer cannot run it. A litigation solicitor is needed.']], 'misrepresentation ta6 lied neighbour dispute');
P('chain', 2, 'The chain has broken',
  'One buyer has dropped out. Before exchange, nobody owes anybody anything.',
  'Ring every agent in the chain and find out how long the gap might last.',
  [['Find a new buyer fast', 'The home was popular.', 'Reuse the pack. It is mostly done.'],
   ['Break the chain yourself', 'You can rent or stay with family.', 'Two moves, but a strong position.'],
   ['Bridge', 'You must not lose the new home.', 'Expensive, and you need a way out.'],
   ['Part-exchange or quick sale', 'Time matters more than price.', 'Expect less than market value.']], 'chain collapse fall through buyer withdrawn');
P('gazunder', 1, 'Someone is changing the price at the last minute',
  'Until exchange, the price is not binding. A higher offer accepted from someone else is gazumping. A buyer cutting their offer just before exchange is gazundering.',
  'Ask for the reason in writing. A new survey finding is fair. "Because I can" is a gamble.',
  [['Hold firm', 'You can afford to lose them.', ''],
   ['Split the difference with a deadline', 'You want it over.', 'Tie it to exchanging this week.'],
   ['Lock-out agreement', 'You are the buyer and it is early.', 'Stops the seller negotiating with others for a set time.']], 'gazump price drop reduce offer');
P('dates', 2, 'Nobody can agree a completion date',
  'Everyone in a chain has to move on the same day unless someone is willing to have a gap.',
  'Collect dates to avoid from every link, then propose two.',
  [['Longer gap after exchange', 'You want certainty first.', 'Four to eight weeks is easy to agree. Watch the offer expiry.'],
   ['Split the dates', 'Someone can store things and stay elsewhere.', 'The buyer needs the money before their sale.'],
   ['Complete with notice', 'There is a new build at the top.', 'Everyone lives with uncertainty.']], 'completion date simultaneous exchange');
P('early', 2, 'The buyer wants keys before completion',
  'To measure up is easy. To move in or start work is risky: if the sale fails, the seller has a stranger in the house.',
  'Find out exactly what they want to do.',
  [['Supervised visits', 'Measuring and quotes.', 'No keys handed over.'],
   ['Key undertaking or licence', 'Light works in an empty house after exchange.', 'Written terms, insurance, lender\'s consent, bigger deposit.'],
   ['Complete sooner', 'They really want to move in.', 'The cleanest answer.']], 'early access keys undertaking licence occupation');
P('auction', 2, 'Auction traps',
  'The fall of the hammer is exchange. Whatever is in the legal pack is what you have bought, read or not.',
  'Read the special conditions for extra fees and the completion date.',
  [['Offer before the auction', 'You need certainty.', 'You will still have to exchange fast.'],
   ['Bridging finance', 'A mortgage will not be ready in 28 days.', 'Know how you will repay it.'],
   ['Modern method', 'You need a mortgage.', 'The reservation fee, often thousands, is not returned if you pull out.']], 'auction hammer 28 days legal pack reservation fee');
P('newbuild', 2, 'New-build problems',
  'The developer\'s contract favours the developer. Completion is "on notice", so nobody can tell you a date.',
  'Check the long-stop date, incentives and offer expiry together.',
  [['Negotiate a long-stop', 'Before exchange.', 'Your only exit if the site stalls.'],
   ['Extend the offer', 'The build is late.', 'New-build offers can be longer. Ask first.'],
   ['Snagging retention', 'Rarely agreed.', 'Get a list signed instead.'],
   ['Use the warranty or ombudsman', 'The builder will not fix it.', 'Check which code the builder is signed up to.']], 'developer nhbc long stop snagging incentives');

cat = 'Completion and after';
P('late', 2, 'The money has not arrived',
  'Payments crawl through a chain one link at a time. Under the standard conditions, money arriving after 2pm counts as the next working day for compensation.',
  'Ask for the payment reference and trace it. Tell everyone below you in the chain.',
  [['Wait', 'It is before the cut-off and has been sent.', ''],
   ['Release keys on an undertaking', 'The money has demonstrably gone but not landed.', 'Client\'s written consent only.'],
   ['Complete tomorrow', 'The bank window has shut.', 'The late side owes daily compensation at the contract rate.']], 'chaps late completion day 2pm interest');
P('nocomplete', 3, 'The other side will not complete',
  'The contract does not end by itself. The innocent side serves notice to complete, giving 10 working days, not counting the day it is given.',
  'Make sure your own client is ready, willing and able. Then serve notice.',
  [['Notice to complete', 'The completion time has passed.', 'It binds both sides, and cannot be withdrawn.'],
   ['Agree a new date', 'The problem is short-lived.', 'Reserve all rights in writing.'],
   ['Keep the deposit and resell', 'The buyer misses the notice deadline.', 'Can claim further loss, with credit for the deposit.'],
   ['Recover the deposit and claim', 'The seller misses it.', 'Loss of bargain and costs.'],
   ['Ask for specific performance', 'You want this house, not money.', 'A court order to complete. Needs a litigation solicitor.']], 'notice to complete default breach rescind forfeit');
P('notout', 2, 'The seller has not moved out, or has left a mess',
  'Vacant possession means empty of people and of belongings that get in the way. A few paint tins is annoying. A full garage may be a breach.',
  'Do not release the money until the seller confirms they are out. If it has gone, take photos and ring your conveyancer.',
  [['Delay completion', 'They are still there and the money has not gone.', 'They owe compensation.'],
   ['Clear it and claim the cost', 'Rubbish was left behind.', 'Give the seller a short deadline first.'],
   ['Return their things', 'Something valuable was left.', 'You cannot just throw it away.']], 'vacant possession rubbish left furniture');
P('damage', 3, 'The house is damaged between exchange and completion',
  'Under the standard conditions the buyer carries the risk from exchange, and must still complete and claim on their own insurance.',
  'Tell both insurers and the lender the same day.',
  [['Buyer\'s insurance', 'It is an ordinary sale.', 'This is why cover starts at exchange.'],
   ['Seller pays', 'Their neglect caused it, or the contract kept the risk with them.', ''],
   ['Lender review', 'The damage is serious.', 'It may refuse to release the money.']], 'fire flood exchange insurance risk');
P('deathafter', 3, 'Someone dies after exchange',
  'The contract survives. The estate has to complete it, but cannot until there is a grant of probate. A joint owner who survives can usually carry on.',
  'Tell the other side promptly and agree how to handle the delay.',
  [['Agree to wait', 'Everyone is human.', 'Put the new timetable in writing.'],
   ['Survivor completes', 'There is a joint owner on the same side.', 'The mortgage offer may lapse if a borrower dies.'],
   ['Notice to complete', 'The delay is unbearable.', 'Serve it on the estate, and on the Public Trustee if there is no grant.']], 'death dies between exchange completion');
P('sdlt', 2, 'The stamp duty is wrong, late or refundable',
  'Late returns bring an automatic £100 penalty, £200 after three months, plus interest. Many buyers also overpay or miss a refund.',
  'Rerun the figures on the Money page, and check the buyer\'s other properties.',
  [['Amend the return', 'You are within 12 months of the filing date.', ''],
   ['Claim back the higher rate', 'The old main home sold within three years.', 'Apply within 12 months of that sale, or of the filing date if later.'],
   ['Take tax advice', 'Mixed use, trusts, annexes or several homes.', 'Be wary of firms offering "guaranteed" refunds.']], 'sdlt penalty refund surcharge additional');
P('priority', 3, 'The priority period is about to run out',
  'If the application is not in by the 30th working day, someone else\'s charge or claim could jump ahead.',
  'Submit now, even if something is missing. A requisition is better than lost priority.',
  [['Apply today', 'The transfer is signed and tax filed.', ''],
   ['Search again', 'You cannot submit in time.', 'A fresh priority period starts, behind anyone who got in between.'],
   ['Fix what is wrong at once', 'A new entry has appeared.', 'Tell your insurer.']], 'os1 priority requisition rejected application');
P('ds1', 2, 'The old mortgage is still on the register',
  'The lender has been paid but has not told the Land Registry. The seller\'s firm promised to sort it out.',
  'Ask for proof of payment and the date it was sent.',
  [['Chase under the undertaking', 'Always.', 'A broken undertaking is a professional conduct matter.'],
   ['Register anyway', 'Priority is short.', 'The Land Registry registers the buyer and leaves the old charge until it is cleared.']], 'discharge ds1 undertaking redemption');
P('frlate', 3, 'First registration was missed',
  'After two months, legal ownership slips back to the seller, who holds it on trust.',
  'Apply now with a letter explaining why.',
  [['Late application', 'There is a good reason.', 'The registrar can extend the period.'],
   ['New transfer', 'The extension is refused.', 'You pay all the costs, and have to find the seller.']], 'first registration two months fr1 void');

window.OTK.PROBLEMS = list;
})();
