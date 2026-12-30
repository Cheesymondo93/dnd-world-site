/* Offer to Keys: the course. Five made-up cases, each worked from offer to completion.
   Tasks: pick (a decision: [answer, right?, why, what it would have cost]), spot (find the lines that matter: [line, matters?, why]),
   sum (a figure to work out) and order (items listed in the right order). p = id of the matching "what if" page. */
(function () {
const O = window.OTK = window.OTK || {};
const pick = (q, a, p) => ({ k: 'pick', q, a, p }), spot = (q, h, l, p) => ({ k: 'spot', q, h, l, p }), sum = (q, ans, work, unit) => ({ k: 'sum', q, ans, work, unit: unit || '£' }), order = (q, l, why) => ({ k: 'order', q, l, why });

O.COURSE = [
{ id: 'first', t: 'Maya buys her first home', lvl: 'Start here', side: 'buy',
  learn: 'The whole journey of a simple freehold purchase, and why each stage exists.',
  brief: 'Maya Lindqvist is buying 27 Tanner Street, a freehold terrace in England, for £285,000. It is her first home. She has a mortgage of £242,250 and wants to be in before Easter. You act for Maya.',
  file: { role: 'buy', buy: { addr: '27 Tanner Street, Harrowby', price: '285000', client: 'Maya Lindqvist', other: 'Colin Frame', lender: 'Ridgeway Building Society', x: ['mortgage', 'ftb', 'gift', 'works'], money: { depPct: '10', loan: '242250', legal: '1200', searches: '310' }, dates: { ex: '2027-02-26', comp: '2027-03-19' } } },
  stages: [
    { teach: 'An accepted offer binds nobody. Either side can walk away until contracts are exchanged. So the first job is not the house, it is the client: who she is, where her money comes from, and what the work will cost.',
      tasks: [
        pick('Maya\'s aunt is putting in £15,000. "It\'s a gift," says Maya, "but I\'ll pay her back when I can. Can we just call it a gift for the mortgage people?" What do you do?', [
          ['Ask Maya and her aunt to decide which it really is, then tell the lender the truth', 1, 'A gift needs a signed letter saying there is no repayment and no share in the house. A loan has to be declared, because it affects what Maya can afford. You act for the lender as well, so you cannot keep it quiet.'],
          ['Use the gift letter. It is a family matter', 0, 'You would be passing on a statement you know is untrue. That is mortgage fraud, and you would be part of it.', 'The lender could withdraw the offer, and you could lose your licence.'],
          ['Say nothing to the lender and make a note on the file', 0, 'A note does not help. You owe the lender a duty to report anything that affects its decision.', 'The lender finds out later and claims against your firm.']], 'gift'),
        pick('The lender has valued the house and is happy. Maya asks if she can skip the survey and save £600.', [
          ['Explain that the valuation is for the lender, recommend a survey, and record what she decides', 1, 'A valuation asks whether the house is worth the loan. A survey asks what is wrong with it. The seller does not have to volunteer faults, so the buyer has to look. The choice is hers, but she must make it knowing that.'],
          ['Yes. If the lender is happy, the house is sound', 0, 'The lender\'s valuer may have spent ten minutes there, or never visited at all.', 'Maya finds the damp after moving in, with nobody to claim against.'],
          ['Tell her it looks fine to you from the photos', 0, 'Never comment on condition. It is not your job, you are not insured for it, and she will rely on it.', 'If you are wrong, the repair bill could be yours.']], 'survey')] },
    { teach: 'The seller\'s side now sends the contract pack: a draft contract, the title from the Land Registry, and forms where the seller answers questions about the home. Your job is to read them against each other. Problems hide in the gaps between documents.',
      tasks: [
        spot('Tap every line that needs following up.', 'The contract pack for 27 Tanner Street', [
          ['Contract. Seller: Colin Frame', 1, 'The register names two owners and only one is selling.'],
          ['Contract. Price: £285,000', 0, 'This matches the agent\'s memo.'],
          ['Contract. The seller sells with full title guarantee', 0, 'This is the normal, and best, promise from an ordinary owner.'],
          ['Register. Title absolute. Owners: Colin Frame and Janet Frame', 1, 'Where is Janet? Both owners must sell, unless one has died.'],
          ['Register. Mortgage dated 4 May 2011 to Ridgeway Building Society', 0, 'Most homes have one. It is paid off from the sale money. You will ask for a promise about it later.'],
          ['Property form. Rear extension built in 2019', 1, 'Building work needs paperwork: planning permission, or proof it was not needed, and a building regulations completion certificate.'],
          ['Property form. Boiler serviced last October', 0, 'Good to know. Nothing to chase.'],
          ['Property form. Who else lives there: Joe Frame, aged 19', 1, 'An adult living there could claim a right to stay. He should sign the contract to agree he is leaving.']]),
        pick('The seller\'s conveyancer replies: Janet was Colin\'s wife and died in 2023. The register has no restriction on it. What do you need?', [
          ['An official copy of the death certificate', 1, 'With no restriction on the register, you can treat Janet and Colin as joint tenants, so her share passed to him automatically. The certificate proves she has died and he can sell alone.'],
          ['Probate of Janet\'s will', 0, 'A joint tenant\'s share never goes into their will. It passes straight to the survivor.', 'Months of waiting for a document nobody needs.'],
          ['A second trustee to sign with Colin', 0, 'You would need that if the register carried a Form A restriction, which warns that the owners held separate shares. It does not.', 'A delay, and a puzzled seller.']], 'codied')] },
    { teach: 'Nobody is committed yet, so this is the time to find bad news. You order searches from the council, the water company and an environmental data firm. You also ask the seller questions, called enquiries.',
      tasks: [
        spot('The search results are back. Tap what Maya needs to hear about.', 'Search results', [
          ['Council. Tanner Street is maintained by the council', 0, 'Good. Maya will not be paying to mend the road.'],
          ['Council. No enforcement notices', 0, 'Good. The council is not chasing the owner about anything.'],
          ['Council. Building regulations: no record for a rear extension', 1, 'So the 2019 extension was probably never inspected.'],
          ['Water. The house is connected to mains water and sewers', 0, 'This is what you want to see.'],
          ['Water. A public sewer runs beneath the rear of the property', 1, 'The extension may sit on top of it. Ask for the water company\'s build-over agreement.'],
          ['Environmental. Flood risk: very low', 0, 'Nothing to do.'],
          ['Environmental. Contaminated land: passed', 0, 'Nothing to do.']], 'sewer'),
        pick('The seller\'s side says: "No certificate is held for the extension. Your client is welcome to ring the council." Maya picks up the phone. What do you say?', [
          ['Please don\'t ring yet. Get the extension looked at first, then we choose between sign-off, insurance or a lower price', 1, 'Once the council has been contacted, indemnity insurance is usually impossible to buy. And insurance only covers the council taking action. It does not tell Maya whether the extension is safe. An inspection does.'],
          ['Good idea. Ask them for a certificate', 0, 'That one call can close off the cheapest solution before you know which one she needs.', 'The insurer refuses cover, because the council now knows.'],
          ['Buy the insurance and move on', 0, 'It may end up being part of the answer, but on its own it leaves her with a structure that nobody has checked.', 'The extension leaks, and the policy does not cover repairs.']], 'nobr')] },
    { teach: 'You now write to Maya with everything you have found, in words she can use. Then she signs the contract and the mortgage deed. Signing does not commit her. The contract sits undated on your file until exchange.',
      tasks: [
        sum('Maya qualifies as a first-time buyer. How much Stamp Duty Land Tax will she pay on £285,000?', 0, 'First-time buyers pay nothing on the first £300,000, as long as the price is no more than £500,000. An ordinary buyer would pay £4,250.'),
        sum('Work out what Maya must send you for completion. Price £285,000. Land Registry fee £150. Legal fee £1,200 plus 20% VAT. Searches £310. Her mortgage is £242,250 and she will already have paid a deposit of £28,500.', 16150, 'Total cost: £285,000 + £150 + £1,200 + £240 + £310 = £286,900. Take off the mortgage of £242,250 and the deposit of £28,500, and £16,150 is left.')] },
    { teach: 'Exchange is a phone call. Two conveyancers agree that their contracts match, and from that moment both clients are bound. If Maya changes her mind afterwards she can lose her deposit and be sued for more. So you check everything first.',
      tasks: [
        spot('It is Friday 26 February 2027. You plan to exchange today and complete on 19 March. Tap everything that is not ready.', 'Ready to exchange?', [
          ['Contract signed by Maya', 0, 'Ready.'],
          ['Deposit: £28,500 paid in by cheque this morning', 1, 'It has not cleared. If it bounces, you have promised money you do not have.'],
          ['Mortgage offer expires 12 March 2027', 1, 'That is a week before completion. Get it extended before you exchange, not after.'],
          ['Searches dated 14 January 2027', 0, 'Under six months old at completion. Fine.'],
          ['Buildings insurance starts on completion day', 1, 'Under the standard conditions the risk passes to the buyer at exchange. Cover must start today.'],
          ['Extension inspected and a price reduction refused, and Maya is happy to go ahead', 0, 'She made an informed choice. Make sure it is in writing.'],
          ['Written authority from Maya to exchange', 0, 'Ready.']], 'offerexp'),
        pick('All fixed. Then the seller asks to complete a week later instead, on Friday 26 March 2027. Maya is easy either way.', [
          ['Say no. That is Good Friday', 1, 'Banks do not move this kind of money on bank holidays, so completion has to be a working day. Look at the calendar before you agree any date. The Dates page here warns you.'],
          ['Agree. Fridays are popular', 0, 'Check the year. In 2027 that Friday is Good Friday, and the payment system is closed.', 'Removals booked, no money, and everybody waits until Tuesday.'],
          ['Agree, but ask for the keys the day before', 0, 'Handing over keys before the money arrives causes trouble of its own, and the date still does not work.', 'Maya is living in a house she has not paid for.']], 'dates')] },
    { teach: 'Between exchange and completion you get the money and the papers ready. You draft the transfer deed, ask the lender for the mortgage money, and make one last check of the register. That last search also protects Maya: nobody can jump ahead of her for 30 working days.',
      tasks: [
        pick('Your final search comes back with something new: a "unilateral notice" was added to the register last week. What do you do?', [
          ['Ring the seller\'s side at once, and do not complete until it is dealt with', 1, 'Somebody is claiming a right over the house. It might be nothing, or it might be a creditor, a relative or another buyer. Get the application behind it, and a signed withdrawal, before any money moves.'],
          ['Complete anyway. The contract says there is nothing on the title', 0, 'Maya would take the house with the claim attached, and have to sue Colin to put it right.', 'Maya owns a house with somebody else\'s claim on it.'],
          ['Do another search in a few days and see if it goes', 0, 'It will not leave by itself, and you are losing days you could use to fix it.', 'Completion day arrives with nothing sorted.']], 'notice')] },
    { teach: 'On completion day the money goes one way and the keys go the other. The seller\'s conveyancer promises to pay off the old mortgage. Most of your day is on the phone.',
      tasks: [
        order('Put completion day in order.', ['Ring the seller\'s conveyancers on a number you already trust, and confirm their bank details', 'Send the money', 'They confirm it has arrived, and you agree the time of completion', 'The agent hands Maya the keys', 'File the tax return'], 'Check before you pay, because a payment to the wrong account may never come back. Keys come after the money lands, never before. The tax return comes after completion, because until then there is nothing to report.')] },
    { teach: 'Maya has the keys, but on paper Colin still owns the house. She becomes the legal owner only when the Land Registry registers her. Two deadlines are running.',
      tasks: [
        pick('Maya owes no stamp duty. Does anything still have to be filed?', [
          ['Yes. A return within 14 days, claiming the relief', 1, 'First-time buyer relief has to be claimed in a return. You also need the certificate that comes back, because the Land Registry asks for it.'],
          ['No. Nothing to pay means nothing to file', 0, 'The relief is what makes the bill nil, and it has to be claimed.', 'An automatic £100 penalty, and no certificate for the Land Registry.'],
          ['Yes, but there is no hurry', 0, 'The limit is 14 days from completion, even when no tax is due.', 'An automatic £100 penalty.']], 'sdlt'),
        pick('Your search protects Maya until 26 April. It is 20 April, and the seller\'s lender still has not confirmed that the old mortgage is cleared.', [
          ['Apply to register Maya now and chase the lender separately', 1, 'The date is what matters. The Land Registry can deal with the old mortgage when the proof arrives. The seller\'s conveyancer promised to clear it, and is bound by that promise.'],
          ['Wait for the lender, so the application is complete', 0, 'If the protection runs out, someone else\'s claim could get in ahead of Maya and her lender.', 'A creditor registers first, and Maya\'s house carries the debt.'],
          ['Do another search to extend the protection', 0, 'A second search does not extend the first. It starts a new period, behind anything registered in between.', 'A gap that you could have avoided by applying today.']], 'ds1')] }] },

{ id: 'sale', t: 'The Harts sell up', lvl: 'A little harder', side: 'sell',
  learn: 'The seller\'s side: honest answers, more than one debt, two owners who disagree, and the promises you give.',
  brief: 'Rob and Ellie Hart are separating. They are selling 8 Fallow Lane, a freehold house in England, for £410,000. There is a mortgage and a second loan secured on it. You act on the sale.',
  file: { role: 'sell', sell: { addr: '8 Fallow Lane, Netherby', price: '410000', client: 'Robert and Eleanor Hart', other: 'Dev Anand', lender: 'Calder Bank', x: ['mortgage', 'joint', 'separating', 'works', 'occupier'], money: { redeem: '236400', second: '38900', agentPct: '1.2', legal: '1000' }, dates: { ex: '2027-04-30', comp: '2027-05-21' } } },
  stages: [
    { teach: 'Before you sell a house for someone, check they can sell it. That means every owner agrees, and the price is enough to clear every debt secured on it. The buyer will not take the house with the seller\'s loans still attached.',
      tasks: [
        pick('Rob and Ellie both want you to handle the sale. They disagree about who gets what. Can you act?', [
          ['Yes, on the sale, if both agree that the money is held until the split is settled. Each takes separate advice on the split', 1, 'They want the same thing from the sale: the best price and a safe completion. They want opposite things from the split. You can do the first for both, and you can advise neither on the second.'],
          ['Yes, and I can help them agree a fair split', 0, 'Whatever helps one hurts the other. That is a conflict of interest.', 'One of them complains, and you have to stop acting for both.'],
          ['No. Separating couples always need two conveyancers', 0, 'Not always. It depends on whether their interests in the sale itself clash.', 'Double the cost for people who agree about selling.']], 'divorce'),
        sum('Will the sale cover the debts? Price £410,000. Mortgage £236,400. Second loan £38,900. The agent charges 1.2% plus 20% VAT. Your fee is £1,000 plus 20% VAT. What is left?', 127596, 'Agent: £4,920 plus £984 VAT is £5,904. Your bill: £1,200. So £410,000 - £236,400 - £38,900 - £5,904 - £1,200 = £127,596.')] },
    { teach: 'The seller fills in forms about the house. The buyer relies on them. A wrong answer can bring a claim years later, so your job is to make the client stop and think before they sign.',
      tasks: [
        spot('Rob has filled in the property form alone. You also have Ellie\'s emails, the register and the agent\'s details. Tap the answers you would send back.', 'Property form, Rob\'s draft', [
          ['Disputes with neighbours: none. (Ellie\'s email: "two years of letters about the fence with number 10")', 1, 'This is the answer buyers sue over. It has to be told.'],
          ['Flooding: never. (Nothing in the file says otherwise)', 0, 'Fine.'],
          ['Loft room, 2016. Building regulations: "not known"', 1, 'Rob had it built. "Not known" is not honest if he knows. Ask who built it and what papers he has.'],
          ['Windows replaced in 2009. FENSA certificate attached', 0, 'Exactly what a buyer wants to see.'],
          ['Everyone will have moved out by completion: yes. (Agent\'s details: "annexe, home to Ellie\'s mother")', 1, 'She is an adult living there. She needs to agree in the contract to leave, after taking her own advice.'],
          ['Parking: on the driveway', 0, 'Fine, and it matches the plan.'],
          ['Services: mains gas, water, electricity and drainage', 0, 'Fine.']], 'misrep'),
        pick('The hot tub was in the agent\'s photos. Rob is taking it. "Leave it off the form," he says. "If they ask, I\'ll tell them."', [
          ['List it on the fittings form as not included', 1, 'The fittings form becomes part of the contract. Clear lists prevent the angriest arguments in conveyancing, and it costs one line.'],
          ['Leave it off, as he asks', 0, 'The buyer saw it in the photos and will expect to find it there.', 'A claim on completion day, over a hot tub.'],
          ['Leave it off and mention it to the agent', 0, 'Agents forget, and what they say is not part of the contract.', 'Rob says one thing, the buyer says another, and nothing is written down.']], 'chattels')] },
    { teach: 'The buyer\'s conveyancer now sends questions. You answer from the papers where you can and ask the client the rest. Your name goes on the replies, so be sure of them.',
      tasks: [
        pick('The buyer asks about the fence dispute. Rob says: "Just put \'not so far as the seller is aware\'."', [
          ['Tell the truth: what the dispute was, how it ended, and copies of the letters', 1, 'That phrase tells the buyer that you have asked and the seller knows of nothing. Neither is true here. A dispute that is finished and explained seldom kills a sale. A hidden one can end up in court.'],
          ['Use the phrase. It is standard wording', 0, 'It is a statement of fact, and it would be a false one.', 'A misrepresentation claim against the Harts, and a complaint about you.'],
          ['Reply "buyer to rely on own inspection"', 0, 'Nobody can see a dispute by looking at a fence. The buyer\'s side will know what that answer means.', 'The buyer gets suspicious and asks ten more questions.']], 'misrep')] },
    { teach: 'You explain the contract to your clients, and they sign it. Every owner has to sign.',
      tasks: [
        pick('Rob brings the contract in, already signed twice. "Ellie\'s in Spain. I signed for her. She\'s fine with it."', [
          ['Send a fresh copy to Ellie to sign herself, and speak to her directly', 1, 'You act for Ellie too. You need her own signature and her own instructions, and with a separation you should be extra careful. Rob signing her name is forgery, however well he meant it.'],
          ['Accept it. They are married', 0, 'Marriage gives nobody the right to sign for the other.', 'The contract does not bind Ellie, and the sale collapses at exchange.'],
          ['Accept it if Ellie sends a text', 0, 'You cannot tell who sent the text, and it does not mend a false signature.', 'You have relied on a document you know was not signed by her.']], 'divorce')] },
    { teach: 'At exchange the buyer hands over a deposit, usually 10%. If the buyer lets the seller down, the seller can normally keep it. That is what makes people turn up.',
      tasks: [
        pick('The buyer can only put down 5%, which is £20,500. What do you do?', [
          ['Explain the risk to both the Harts, get their agreement, and make sure the contract still makes the buyer liable for the full 10%', 1, 'A smaller deposit is common and often fine. But it is the Harts\' protection you are giving away, so it is their choice. The contract should say that the other 5% is due if the buyer defaults.'],
          ['Accept it. It happens all the time', 0, 'It does, but with the client\'s consent.', 'The buyer pulls out, and the Harts ask why you took half their protection away.'],
          ['Refuse. 10% is the law', 0, 'It is only the usual contract term. The parties can agree another figure.', 'A good buyer is lost over something the Harts might have accepted.']], 'lowdep'),
        order('Put the exchange call in order.', ['Check you have each client\'s authority for today', 'Compare the two contracts aloud, line by line', 'Agree the completion date and who holds the deposit', 'Say that contracts are exchanged, under Formula B, and note the time', 'Write the memorandum and send the signed contract out the same day'], 'Everything that could stop you comes before the words that bind you. The formula is a professional promise to send the contract out that day.')] },
    { teach: 'The buyer\'s conveyancer now asks you to promise, in writing, that the debts on the house will be paid off. This is an undertaking. If you break one, you are personally answerable to your regulator, so word it with care.',
      tasks: [
        pick('Which promise do you give?', [
          ['"We undertake to redeem the charge dated 3 June 2014 to Calder Bank and the charge dated 11 October 2021 to Swift Loans, and to send evidence of discharge as soon as we receive it"', 1, 'It names each debt and promises only what you control. You can pay the lender. You cannot make the lender send its proof by a certain day.'],
          ['"We undertake to clear all mortgages on the property"', 0, 'All of them, including any you have never heard of. A third charge could turn up, and you would have promised to pay it.', 'Your firm pays a debt that was never your client\'s to hide.'],
          ['"Our clients will pay off their mortgages in due course"', 0, 'That is a statement about somebody else, not a promise from you. The buyer\'s side cannot accept it.', 'The buyer\'s conveyancer refuses to complete.']], 'charge2')] },
    { teach: 'Completion time is normally 2pm. If money arrives later, the standard conditions treat it as arriving on the next working day, and the late side pays compensation for the wait.',
      tasks: [
        sum('It is Friday 21 May 2027. The buyer\'s money lands at 4.10pm. The contract rate is 8% a year. Compensation runs on the price less the deposit: £410,000 less £20,500. How much is due? Give it to the nearest pound.', 256, 'After 2pm on a Friday counts as Monday, so that is 3 days. £389,500 × 8% ÷ 365 × 3 = £256.11.')] },
    { teach: 'The money is in your account and none of it is yours. It goes out in a careful order: the lenders, the agent, your bill, then the clients.',
      tasks: [
        pick('Rob emails. "Send my half to my new account today. Details below. Ellie knows."', [
          ['Hold the balance. Pay it only on instructions signed by both, to accounts you have checked by phone', 1, 'Both owners are entitled to the money until they agree otherwise, and the plan from day one was to hold it. A new account by email is also exactly how fraudsters write.'],
          ['Pay Rob half and keep half for Ellie', 0, 'They have not agreed that it is half each.', 'Ellie was due 60%. Your firm makes up the difference.'],
          ['Pay it all to their old joint account', 0, 'Reasonable for a happy couple. Here, either of them could empty it.', 'The money has gone by Monday.']], 'fraud'),
        pick('It is a month later, and the buyer\'s conveyancer has still not had proof that the second loan is cleared. You paid it on the day.', [
          ['Chase the lender, send the proof when it comes, and ask in writing to be released from your undertaking', 1, 'The promise is yours until it is performed. Keep the file open until the other side confirms in writing that you are released.'],
          ['Close the file. You sent the money', 0, 'You promised to send evidence as well.', 'A complaint to your regulator for breaking an undertaking.'],
          ['Tell the buyer to contact the lender', 0, 'The lender will not talk to them, and the promise was yours.', 'A complaint to your regulator for breaking an undertaking.']], 'ds1')] }] },

{ id: 'flat', t: 'The flat by the river', lvl: 'Harder', side: 'buy',
  learn: 'Leasehold: what a lease really gives you, what a building can cost you, and how two people own unequal shares.',
  brief: 'Tom Adeyemi and Sasha Reid are buying Flat 12, Calder Wharf, a leasehold flat in a tall block in England, for £240,000 with a mortgage. They are not married. Both have owned homes before and have sold them. You act for both.',
  file: { role: 'buy', buy: { addr: 'Flat 12, Calder Wharf, Netherby', price: '240000', ten: 'L', client: 'Tom Adeyemi and Sasha Reid', other: 'Lena Fisk', lender: 'Calder Bank', x: ['mortgage', 'joint', 'highrise'], money: { depPct: '10', loan: '150000', legal: '1400', searches: '330' }, dates: { ex: '2027-04-09', comp: '2027-04-30' } } },
  stages: [
    { teach: 'Two people can own a home in two ways. As joint tenants they own all of it together, and if one dies the other has everything. As tenants in common each has a share, which goes to whoever they leave it to in a will.',
      tasks: [
        pick('Tom is putting in £70,000 and Sasha £6,000. They will share the mortgage equally. "Just put us down as joint owners," they say.', [
          ['Explain both ways, recommend tenants in common with a declaration of trust, and get each one\'s decision in writing', 1, 'If they split up as joint tenants, the starting point is half each, and Tom\'s £64,000 extra is gone. A declaration of trust costs little and settles it now, while they still like each other. If they cannot agree, they need separate advice.'],
          ['Do as they ask', 0, 'They used an ordinary phrase, not a legal choice. They cannot choose until they know what it means.', 'They part in four years, and Tom asks why nobody told him.'],
          ['Put the flat in Tom\'s name only', 0, 'That leaves Sasha paying half a mortgage on a home she does not own. You act for her as well.', 'Sasha has to go to court to prove she has a share.']], 'shares')] },
    { teach: 'Buying a leasehold flat means buying a lease: the right to live there for a number of years, on terms somebody else wrote. The number of years left, the ground rent and the rules matter as much as the kitchen.',
      tasks: [
        spot('Tap every term that Tom and Sasha must be told about, or that a lender could object to. Sasha has a cat.', 'From the lease of Flat 12', [
          ['Term: 99 years from 25 March 2006', 1, 'It sounds long, but a good part of it has already gone.'],
          ['Ground rent: £250 a year, doubling every 10 years', 1, 'Write out every future figure. Many lenders refuse doubling rents.'],
          ['The landlord shall insure the building and repair the structure and roof', 0, 'This is what you want. The flats share the cost through the service charge.'],
          ['The landlord may end the lease if the tenant becomes bankrupt', 1, 'Lenders will not accept this. If the lease ended, their security would vanish.'],
          ['The tenant shall not keep any animal without written consent', 1, 'Get consent for the cat before exchange, not after.'],
          ['The tenant shall give the landlord notice of any transfer within one month', 0, 'Routine. Put it in the diary for after completion.'],
          ['The tenant may use the flat as a private home only', 0, 'Normal, and it is what they want it for.']], 'deflease'),
        sum('The lease runs for 99 years from 25 March 2006. How many whole years are left on 1 February 2027?', 78, '2006 plus 99 is 2105, so it ends in March 2105. From February 2027 that is 78 years and a few weeks.', 'years')] },
    { teach: 'Below about 80 years, a lease gets much more expensive to extend, because the landlord can claim part of the value the extension adds. Lenders have their own minimum too. So 78 years is not a detail. It affects the price.',
      tasks: [
        pick('Tom and Sasha still want the flat. What do you suggest?', [
          ['Check the lender\'s minimum, get the cost of extending from a valuer, then ask the seller to start the claim and pass it on, or lower the price', 1, 'The seller can serve the notice before completion and assign the benefit to the buyers. Or they can buy at a lower price and claim themselves straight away. Either way, somebody works out the cost before exchange.'],
          ['Buy now. They can only claim after two years anyway', 0, 'That rule went on 31 January 2025. A new owner can claim from the first day.', 'Two more years off the lease, and a higher bill.'],
          ['Buy now and wait for the new 990-year right', 0, 'It has been passed but is not in force. It is being challenged in court, and nobody knows the start date.', 'They bet £240,000 on a law that has not started.']], 'shortlease'),
        spot('The management pack has arrived. Tap what worries you.', 'Management pack for Calder Wharf', [
          ['Service charge: £2,150 a year, paid half-yearly', 0, 'They need to budget for it, but it is an ordinary figure for a block like this.'],
          ['Arrears on Flat 12: £640', 1, 'The seller must clear it by completion, or the landlord will look to the new owners.'],
          ['Section 20 notice, November 2026: roof renewal, about £9,000 a flat', 1, 'A section 20 notice warns leaseholders about big works. Whoever owns the flat when the bill comes will be asked to pay.'],
          ['Reserve fund: £3,100 for 48 flats', 1, 'That is about £65 a flat. There are no savings to pay for the roof.'],
          ['Buildings insurance: full rebuilding cost, renewed January 2027', 0, 'This is what the lender needs.'],
          ['Height 22 metres. External wall survey: work needed. Funding applied for, no decision', 1, 'Nobody has yet said who will pay to make the walls safe. The lender will want to know.'],
          ['Fee for registering a transfer: £120', 0, 'Routine. Add it to the bill.']], 'pack')] },
    { teach: 'The report on a flat has to turn all this into money. What is owed now, what is coming, and who should pay for it?',
      tasks: [
        pick('The £9,000 roof bill is expected this summer, after completion. The seller says: "That\'s the new owner\'s problem."', [
          ['Ask for the price to come down or for a sum to be held back, and write down how much, until when, and who releases it', 1, 'The works were planned while the seller owned the flat. A price cut is simplest. A retention works if the exact bill is not known, but only if the rules for releasing it are clear. Tell the lender about either one.'],
          ['Accept it. The lease says the owner at the time pays', 0, 'That is right between owner and landlord. It does not stop the buyers bargaining with the seller.', '£9,000, within months of moving in.'],
          ['Agree that the seller will "sort it out" after completion', 0, 'Once the seller has the money, a vague promise is worth nothing.', 'A seller who stops answering the phone.']], 'major'),
        sum('How much Stamp Duty Land Tax is due on £240,000 for buyers with no reliefs or surcharges?', 2300, 'Nothing on the first £125,000. Then 2% on the next £115,000, which is £2,300.')] },
    { teach: 'Some leaseholders are protected by law from paying for unsafe walls. To prove it for a flat, you need a signed form from the leaseholder, called a deed of certificate, and an answering certificate from the landlord.',
      tasks: [
        pick('The seller wants to exchange on Friday. The deed of certificate has been signed. The landlord\'s certificate has not come. "It\'s only a formality."', [
          ['Wait. See both certificates, and get the lender\'s approval in writing, before you exchange', 1, 'After exchange they must buy, even if the answer is bad or the lender pulls out. A document that decides who pays for the walls is not a formality.'],
          ['Exchange, and chase the certificate afterwards', 0, 'You would have given away the only power they have, which is to say no.', 'The lender withdraws, and they lose a £24,000 deposit.'],
          ['Exchange, but put a note in your report', 0, 'A warning does not help if they cannot act on it.', 'The lender withdraws, and they lose a £24,000 deposit.']], 'cladding')] },
    { teach: 'The transfer deed moves the flat into the buyers\' names. One small panel records how joint buyers hold it. It is the panel people most often leave blank.',
      tasks: [
        pick('Tom and Sasha have signed a declaration of trust giving Tom a larger share. What goes in the joint owners\' panel of the transfer?', [
          ['That they hold the flat on the terms of their declaration of trust, with its date', 1, 'Now the two documents agree. The Land Registry will add a restriction, so that nobody can later sell the flat as a sole survivor without a second trustee.'],
          ['Leave it blank. The declaration covers it', 0, 'The register would give no hint that there are shares.', 'Years later a buyer, a court or an executor has to guess.'],
          ['Tick "joint tenants". It is simpler', 0, 'It would contradict the deed they have just signed.', 'Two documents saying opposite things, and an argument over which one counts.']], 'shares')] },
    { teach: 'The buyers paid for an empty flat. That is called vacant possession: no people, and no piles of belongings.',
      tasks: [
        pick('It is 11am on completion day and you have not sent the money. The agent rings: the seller\'s lodger is still in the flat and says he is not leaving.', [
          ['Do not send the money. Tell the seller\'s side they are in breach, record the time, and keep your clients ready to complete', 1, 'The money is all the pressure you have. If the seller cannot give vacant possession today, she owes compensation. If it goes on, serve notice to complete, which gives 10 working days.'],
          ['Send the money and let the agent deal with him', 0, 'Your clients would own a flat with somebody living in it.', 'Tom and Sasha pay a mortgage and a hotel, and go to court to get him out.'],
          ['Cancel the purchase and ask for the deposit back today', 0, 'A late seller does not end the contract by itself. Notice has to be served and run out first.', 'Now your clients are the ones in breach.']], 'notout')] },
    { teach: 'A flat has an extra job after completion. The landlord has to be told, and the register may carry a restriction that blocks the change of owner until the managing company certifies that the lease rules were followed.',
      tasks: [
        order('The register says that no transfer can be registered without a certificate from the managing company. Put the last jobs in order.', ['File the tax return and pay the tax', 'Serve notice of the transfer and mortgage on the landlord, with the fee', 'Collect the receipted notice and the certificate of compliance', 'Apply to the Land Registry to register the new owners', 'Check the finished register, including the restriction for their shares'], 'The tax certificate and the compliance certificate both have to go in with the application. The managing company gives its certificate only once notice has been served and the fees are paid.')] }] },

{ id: 'cottage', t: 'The cottage nobody registered', lvl: 'Hard', side: 'buy',
  learn: 'Old paper deeds, a seller who has died, and how Wales differs.',
  brief: 'Bethan Rees is buying Tŷ Uchaf, a cottage in Carmarthenshire, for £240,000 with a mortgage. It has never been on the Land Registry. The owner, Idris Vaughan, has died, and his two executors are selling. Bethan has never owned a home. You act for Bethan.',
  file: { role: 'buy', buy: { addr: 'Tŷ Uchaf, Cwm Hesg, Carmarthenshire', price: '240000', reg: false, wales: true, client: 'Bethan Rees', other: 'The executors of Idris Vaughan', lender: 'Calder Bank', x: ['mortgage', 'ftb', 'deadseller', 'septic', 'mining'], money: { depPct: '10', loan: '190000', legal: '1500', searches: '420' }, dates: { ex: '2027-05-28', comp: '2027-06-18' } } },
  stages: [
    { teach: 'When an owner dies, the people named in the will take over as executors. They need a court document, the grant of probate, to prove it. They can accept an offer without it, but they cannot complete a sale.',
      tasks: [
        pick('The executors applied for probate three weeks ago. Bethan\'s landlord wants to know her moving date so he can re-let. What do you tell her?', [
          ['Do not give notice yet. There is no safe date until the grant has been issued and contracts are exchanged', 1, 'You can do all the checking while you wait, so no time is wasted. But nobody can promise when the grant will come, and until exchange nobody has to sell her anything.'],
          ['Eight weeks is typical, so give two months\' notice', 0, 'An average is not a promise.', 'Bethan has no home and no cottage.'],
          ['Exchange now with a fixed date, to be safe', 0, 'If the grant is late, the executors cannot complete and everybody is in trouble. A conditional contract with a long-stop date is possible, but a fixed date is not safe.', 'A breach of contract that nobody can cure.']], 'died')] },
    { teach: 'There is no register to look at, so ownership is proved by a chain of paper. It starts with one good deed at least 15 years old, called the root of title. From there every link must follow: A to B, B to C, up to the person selling.',
      tasks: [
        pick('Which document makes the best root of title?', [
          ['Conveyance on sale, 1989', 1, 'It is over 15 years old. It was a sale for money, so a buyer\'s lawyer would have checked the title before it. And it describes the whole property.'],
          ['Deed of gift of part of the garden, 2014', 0, 'It is less than 15 years old, and it covers only part of the land.', 'The Land Registry asks for everything again.'],
          ['Death certificate, 2001', 0, 'It proves that someone died. It does not deal with the land.', 'The Land Registry asks for everything again.'],
          ['Council tax bills since 1990', 0, 'They show who paid the bill, not who owned the cottage.', 'The Land Registry asks for everything again.']], 'unreg'),
        spot('Now follow the chain. Tap every weak link.', 'Epitome of title for Tŷ Uchaf', [
          ['1974. Conveyance: A. Price to Dilwyn Morgan', 0, 'Older than your root, but useful background.'],
          ['1989. Conveyance on sale: Dylan Morgan to Idris and Mair Vaughan', 1, 'Dilwyn bought it. Dylan sold it. Are they the same person? You need proof.'],
          ['1989. Plan: "for identification only, not to scale"', 1, 'The Land Registry must be able to draw the boundary. You will probably need a new plan that the executors agree.'],
          ['1998. Mortgage: Idris and Mair Vaughan to Tywi Bank. No receipt', 1, 'Was it ever paid off? Without the bank\'s receipt on the deed, it looks as if it is still owed.'],
          ['2001. Death certificate: Mair Vaughan', 0, 'That explains why Idris was the only owner by the end.'],
          ['Land charges search against Idris Vaughan only', 1, 'You need a clear search against everyone who has owned it, for the years they did. Mair and Mr Morgan are missing.'],
          ['Index map search: no registered title', 0, 'Good. Nobody else has registered any of the land.']], 'unreg')] },
    { teach: 'A cottage in the country brings its own questions. How do you get to it, where does the drain go, and what is underneath it?',
      tasks: [
        spot('Tap what needs action.', 'Searches and replies', [
          ['Coal: a recorded mine shaft lies within 20 metres of the boundary', 1, 'Get the interpretive report. It says whether the cottage is inside the area the shaft could affect. Tell the surveyor and the lender.'],
          ['Council: the lane from the main road is not maintained at public expense', 1, 'Then who owns it, does the cottage have a legal right to use it, and who mends it? The lender will ask too.'],
          ['Council: no planning enforcement', 0, 'Good.'],
          ['Environmental: flood risk very low', 0, 'Good.'],
          ['Water: not connected to the public sewer', 1, 'So it drains to a tank. Find out what kind, where it empties, and whether it is legal.'],
          ['Water: connected to the mains water supply', 0, 'Good. There is no well or borehole to test.']], 'access'),
        pick('The cottage has a septic tank with a drainage field. The executors say: "It meets the general binding rules." Is that enough?', [
          ['No. Those are the English rules. In Wales, ask for its registration with Natural Resources Wales', 1, 'Wales has its own system. A small private system like this has to be registered with Natural Resources Wales, or have a permit if it does not qualify. Registration is free, and the seller must give the next occupier written details of it.'],
          ['Yes. The rules cover England and Wales', 0, 'Much of conveyancing does cover both. This does not.', 'Bethan takes on an unregistered system, and has to put it right.'],
          ['It does not matter, because the tank already exists', 0, 'Existing tanks have to be registered too.', 'Bethan takes on an unregistered system, and has to put it right.']], 'septic')] },
    { teach: 'Tax is different in Wales as well. It is Land Transaction Tax, it goes to the Welsh Revenue Authority, and the bands are not the same.',
      tasks: [
        sum('Bethan has read that first-time buyers pay nothing up to £300,000. How much Land Transaction Tax will she pay on £240,000?', 900, 'Wales has no first-time buyer relief. Instead, everyone buying a main home pays nothing on the first £225,000. Then it is 6% on the last £15,000, which is £900.')] },
    { teach: 'The grant of probate has arrived. Read it before you exchange, because it tells you exactly who has the power to sell.',
      tasks: [
        pick('The grant names two executors, Gwen and Huw Vaughan. The contract comes back signed only by Gwen. "I\'m dealing with everything," she says.', [
          ['Send it back for Huw to sign as well', 1, 'When it comes to land, all the executors named in the grant must act together. One alone cannot sell it.'],
          ['Accept it. An executor speaks for the estate', 0, 'That works for closing a bank account. Land is different.', 'Bethan exchanges a contract that does not bind the estate.'],
          ['Accept it if Huw does not object', 0, 'Silence is not a signature.', 'Bethan exchanges a contract that does not bind the estate.']], 'died')] },
    { teach: 'For unregistered land, the last check is a land charges search. It protects Bethan for 15 working days, which is only half as long as a Land Registry search.',
      tasks: [
        pick('You searched on 1 June 2027. The protection ends on 22 June. The executors now ask to move completion from 18 June to 25 June.', [
          ['Search again shortly before the new date, and complete inside the new window', 1, 'A clear result protects you only until it runs out. A new search costs a few pounds a name, and covers anything that has been added since.'],
          ['Carry on. The result was clear', 0, 'It was clear on 1 June. Something could be registered on 23 June and bind Bethan.', 'Bethan takes the cottage with somebody else\'s charge on it.'],
          ['Refuse the new date', 0, 'You could, but a small cheap search solves it.', 'An argument, over a few pounds.']], 'priority')] },
    { teach: 'With registered land, the register is the proof of ownership and old papers hardly matter. Here the papers are the proof.',
      tasks: [
        pick('You are about to send the money. The executors\' conveyancer says: "We will post you copies of the deeds."', [
          ['Insist on the originals, listed one by one, before you complete', 1, 'The Land Registry needs the original deeds for a first registration. After completion they belong to Bethan, and you should agree exactly which ones are coming.'],
          ['Copies are fine. Everything is digital now', 0, 'Not for unregistered land. Without originals the Land Registry may give a weaker class of title, or refuse.', 'A title that the next buyer\'s lender will not accept.'],
          ['Complete, then ask for the originals', 0, 'Ask while you still have the money.', 'The originals turn out to be missing, and it is now Bethan\'s problem.']], 'lost')] },
    { teach: 'Buying unregistered land means it has to be registered for the first time. There is a hard deadline, and missing it does real damage.',
      tasks: [
        pick('Bethan completes on 18 June 2027. What are her two deadlines?', [
          ['Tax return by 18 July, first registration by 18 August', 1, 'Wales allows 30 days for the tax return. First registration must be applied for within two months. If it is missed, legal ownership goes back to the sellers, who hold it on trust for Bethan until it is sorted out.'],
          ['Tax return by 2 July, first registration by 18 August', 0, 'That is the 14-day limit, which is for England. Wales allows 30 days.', 'No harm done here, but use the wrong country\'s rules the other way round and there is a penalty.'],
          ['Tax return by 18 July, and register whenever the deeds are in order', 0, 'The two months run whether or not the papers are perfect. Apply, and explain what is missing.', 'Legal ownership slips back to the executors.']], 'frlate')] }] },

{ id: 'chain', t: 'The long Friday', lvl: 'Hardest', side: 'both',
  learn: 'Selling and buying on the same day, with people above and below you who can stop it all.',
  brief: 'Amir and Jo Castellan are selling 3 Orchard Row for £300,000 and buying The Old Forge for £460,000. Both are freehold houses in England, and both have to happen on the same day. You act for the Castellans.',
  file: { role: 'both', sell: { addr: '3 Orchard Row, Harrowby', price: '295000', client: 'Amir and Jo Castellan', other: 'Kit Moran', x: ['mortgage', 'joint'], money: { redeem: '160000', agentPct: '1', legal: '1000' }, dates: { ex: '2027-04-16', comp: '2027-04-30' } }, buy: { addr: 'The Old Forge, Westmoor', price: '460000', client: 'Amir and Jo Castellan', other: 'Ruth Dunn', x: ['mortgage', 'joint'], money: { depAmt: '29500', loan: '340000', legal: '1250', searches: '350' }, dates: { ex: '2027-04-16', comp: '2027-04-30' } } },
  stages: [
    { teach: 'A chain moves at the speed of its slowest link. On the first day, find out who is in it and what each of them is waiting for.',
      tasks: [
        spot('It is 1 March 2027. Everyone hopes to complete on 30 April. Tap each fact that could stop the chain.', 'The chain, from the bottom up', [
          ['Kit Moran is buying your clients\' house with cash. No searches ordered', 1, 'A cash buyer can skip searches, but Kit has to decide, and results can take weeks.'],
          ['Kit has nothing to sell', 0, 'Good. That is the bottom of the chain.'],
          ['The Castellans\' mortgage offer runs out on 23 April', 1, 'That is a week before the target date. Ask about an extension now.'],
          ['Ruth Dunn owns The Old Forge and has no mortgage', 0, 'Nothing for her to pay off. Just be sure to check her identity evidence, because mortgage-free homes attract fraud.'],
          ['Ruth is buying a bungalow from an estate. The grant of probate has not been issued', 1, 'The bungalow cannot be sold until the grant comes. This may decide the date for everyone.'],
          ['The bungalow is empty', 0, 'Good. That is the top of the chain, and there is nobody to move out.']], 'chain'),
        sum('How much Stamp Duty Land Tax is due on The Old Forge at £460,000? The Castellans sell their only home on the same day.', 13000, 'Nothing on the first £125,000. 2% on the next £125,000 is £2,500. 5% on the last £210,000 is £10,500. Together that is £13,000. There is no surcharge, because they are replacing their only home.')] },
    { teach: 'You now run two files at once. You send out a contract pack on the sale and read one on the purchase. A problem on either one is a problem on both.',
      tasks: [
        pick('Kit\'s surveyor finds damp at Orchard Row. Kit offers £295,000 rather than £300,000 and has sent the damp report. What do you tell the Castellans?', [
          ['It is their choice. A reduction with a report behind it is fair to consider, but first check that they can still afford the purchase', 1, 'A sale price is never only a sale price in a chain. £5,000 less from Kit is £5,000 more they must find for The Old Forge.'],
          ['Refuse. A deal is a deal', 0, 'Not before exchange. Kit can walk away, and the chain goes too.', 'A lost buyer, and a lost forge, for the sake of £5,000.'],
          ['Accept at once, to keep the chain moving', 0, 'You advise. They decide. And nobody has checked the sums.', 'They are £5,000 short, and find out in the week of exchange.']], 'gazunder')] },
    { teach: 'While the searches run, look at the other side\'s promises as carefully as your own clients\' money.',
      tasks: [
        pick('Ruth\'s form says a structural wall was removed downstairs in 2012, with "no paperwork". The Castellans\' survey did not look at it. What comes first?', [
          ['Have a structural engineer look at it, and tell the lender', 1, 'Paper solutions come second. The first question is whether the upstairs is properly held up, and only an inspection answers that.'],
          ['Take out indemnity insurance. It was over 10 years ago', 0, 'The council is very unlikely to act now. But the policy pays for council action, not for a sagging ceiling.', 'A steel beam that was never there, and no cover for it.'],
          ['Ignore it. It has stood for 15 years', 0, 'It may be fine. But the clients should decide with facts, and the lender must be told.', 'The next buyer\'s surveyor finds it instead.']], 'nobr')] },
    { teach: 'Before anyone signs, prove that the money works from end to end. The sale feeds the purchase, so work it out in that order.',
      tasks: [
        sum('First the sale. Price now £295,000. Mortgage £160,000. The agent charges 1% plus 20% VAT. Your sale fee is £1,000 plus 20% VAT. How much is left for the purchase?', 130260, 'Agent: £2,950 plus £590 VAT is £3,540. Your bill: £1,200. So £295,000 - £160,000 - £3,540 - £1,200 = £130,260.'),
        sum('Now the purchase. £460,000 plus £13,000 tax, a £150 Land Registry fee, £1,500 for your fee with VAT, and £350 for searches. The new mortgage is £340,000. How much must the Castellans add on top of the £130,260?', 4740, 'Total cost: £475,000. Less the mortgage of £340,000, that is £135,000. Less £130,260 from the sale, that is £4,740.')] },
    { teach: 'Ruth\'s seller has the grant, the mortgage offer has been extended and every search is back. This is the day that needs the most care. If you exchange the sale alone, your clients may be homeless. If you exchange the purchase alone, they may have to buy with no money. You have to close both together.',
      tasks: [
        pick('A 10% deposit on The Old Forge would be £46,000. All the Castellans have is Kit\'s £29,500. What now?', [
          ['Agree with Ruth\'s side, before exchange day, that they will take £29,500 passed up the chain', 1, 'This is normal in a chain. The contract for the sale must allow you to use the deposit for the purchase, and Ruth must know and agree. Tell the Castellans they could still owe the full 10% if they default.'],
          ['Tell them to borrow £16,500 for a few weeks', 0, 'It is expensive, the mortgage lender would have to be told, and it is seldom needed.', 'Another debt, and new questions from the lender.'],
          ['Say nothing, and mention it during the exchange call', 0, 'Ruth\'s conveyancer will need her instructions, and the whole chain is waiting on the line.', 'Exchange fails for the day.']], 'lowdep'),
        order('You are in the middle. Put exchange in order, so that the Castellans are never exposed.', ['Get Kit\'s side to release Kit\'s contract to you until 2pm', 'Release the purchase to Ruth\'s side until 1.30pm', 'Ruth\'s side exchanges on the bungalow and rings you back', 'Exchange the purchase of The Old Forge', 'Ring Kit\'s side straight away and exchange the sale'], 'You bind your own buyer to stand ready first. You pass the release up with less time than you were given. Then you come back down without a pause. The half hour in hand is what saves you if a phone is engaged.')] },
    { teach: 'The final figures often move by a little. In a chain, a little is enough to stop everybody.',
      tasks: [
        sum('You planned for the Castellans to add £4,740. Now the lender says it will take its £1,995 fee out of the mortgage before sending it. How much must they add?', 6735, 'The mortgage money that arrives is £338,005, not £340,000. £4,740 + £1,995 = £6,735. Read the offer for deductions before you send the final bill.')] },
    { teach: 'It is Friday 30 April 2027. The money starts with Kit at the bottom and climbs one link at a time. Each conveyancer waits for it to land before sending it on.',
      tasks: [
        pick('1.40pm. Kit\'s money has not come. Your client account holds £900,000 belonging to other clients. Ruth\'s side is shouting. A colleague says: "Just send it. Kit\'s will be here by three."', [
          ['No. Trace Kit\'s payment, and tell everyone above and below what is happening', 1, 'That money belongs to other people. Using it for the Castellans, even for an hour, is one of the most serious things a conveyancer can do. Ask for the payment reference, and keep the phones warm.'],
          ['Send it. It is only for an hour', 0, 'It is other clients\' money. If Kit\'s never comes, theirs is gone.', 'Your firm is shut down, and you are struck off.'],
          ['Send what the Castellans have now, and the rest later', 0, 'Part of the money does not complete a purchase, and you will have lost control of it.', 'The Castellans have paid most of the price and have no keys.']], 'late'),
        pick('4.30pm. Kit\'s bank has frozen the payment for a security check. The bank window has shut. Ruth\'s conveyancer says: "Then we are keeping your deposit and selling to somebody else."', [
          ['They cannot do that tonight. The contract still stands, and they would have to serve notice to complete and let 10 working days pass', 1, 'Being late is a breach, and compensation is running. But it does not end the contract. Agree to complete on the next working day, which is Tuesday 4 May because of the bank holiday, and get it confirmed in writing.'],
          ['They can. The money was due at 2pm', 0, 'Missing the time does not end the contract by itself. First comes the notice.', 'The Castellans give up a house they still have the right to buy.'],
          ['Tell Kit the sale is off', 0, 'You have no right to do that either, for the same reason. And you still need Kit\'s money.', 'You break the chain that was about to mend itself.']], 'nocomplete')] },
    { teach: 'Everybody is in by Tuesday lunchtime. Now finish both files: pay off the old mortgage, settle the late costs, file the tax and register the new owners.',
      tasks: [
        pick('Compensation for lateness runs up the chain. Ruth claims from the Castellans. What about Kit?', [
          ['The Castellans pay Ruth, and claim their own compensation from Kit', 1, 'Each contract stands alone. The Castellans were late to Ruth, whoever caused it. Kit was late to the Castellans. The two sums are different, because each is worked out on its own price.'],
          ['Kit pays Ruth directly', 0, 'Kit has no contract with Ruth.', 'Ruth\'s conveyancer keeps sending the bill to you.'],
          ['Nobody pays, because it was the bank\'s fault', 0, 'The contract asks who was late, not whose fault it was.', 'Ruth takes the Castellans to the small claims court, and wins.']], 'late'),
        pick('Months later the new register for The Old Forge arrives. Jo\'s surname is spelt "Castelan".', [
          ['Ask the Land Registry to correct it now, then send copies to the clients', 1, 'It takes one letter today. This is why you read the finished register line by line: names, price, mortgage, rights and plan.'],
          ['Leave it. Everyone knows who it is', 0, 'A buyer\'s conveyancer in 10 years\' time will not.', 'A delay on their next sale, and a search for old marriage certificates.'],
          ['Tell the clients to fix it when they sell', 0, 'Checking the register is the last part of the job you were paid for.', 'A delay on their next sale, and an awkward phone call to you.']], 'name')] }] }
];
})();
