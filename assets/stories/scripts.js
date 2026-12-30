// Editorial scripts. Each beat includes a short navigation label, kicker,
// headline, narrative, photograph, visual cue and optional structured rows.
const shot=(nav,tag,title,body,pic,cue,rows=[],seconds=8)=>({nav,tag,title,body,pic,cue,rows,seconds});
const issue=(name,ink,accent,mode,beats)=>({name,ink,accent,mode,beats});
const service=(isDirector)=>[
 shot('Service','DoPT  /  24 December 2026','Two dates|to remember','Approved service counts from 1 July 2026. Appointment takes effect on assuming charge, no earlier than 1 January 2027.','sign','01 JAN 2027',[],10),
 shot('Terms','Appointment conditions','Before taking|charge',isDirector?'Current postings continue until further orders. Seniority follows the select list. Level F training or exemption and vigilance clearance are required.':'Departments must relieve officers promptly and report joining to CS.I. Seniority follows the list. Level E training or exemption and vigilance clearance are required.','file',isDirector?'LEVEL F':'LEVEL E',[],11),
 shot('Return','On deputation  /  From date of issue','Returning|to cadre?','For a return, submit willingness within 7 working days and report to CS.I Division within 30 working days.','ministry','7  /  30 DAYS',[],9),
 shot('Continue','On deputation  /  From date of issue','Staying on|deputation?', 'The borrowing authority must forward its proposal within 20 working days. '+(isDirector?'Regular promotion notification follows pro forma promotion. ': '')+'Any current penalty must end before appointment is notified.','sign','20 WORKING DAYS',[],11)
];
function tour(sikkim){
 const fee=sikkim?19600:19400,fmt=n=>'₹'+n.toLocaleString('en-IN'),credit=p=>fee*p/100;
 const name=sikkim?'Sikkim & Gangtok':'Uttarkashi & Harsil';
 const scenes=sikkim?[
  ['gangtok','Gangtok','Drive to Gangtok from NJP railway station, Bagdogra Airport or Siliguri. Check in and stroll along MG Marg.'],
  ['tsomgo','Tsomgo Lake','Visit the lake at 12,400 feet and Baba Harbhajan Singh Mandir.'],
  ['rumtek','Rumtek & Ranka','Explore the two monasteries, Banjhakri Falls and the flower show.'],
  ['ropeway','Above Gangtok','Take in Tashi Viewpoint, Ganesh Tok, the ropeway and Do-Drul Chorten.'],
  ['road','Return journey','Check out and transfer to NJP railway station or Bagdogra Airport.']
 ]:[
  ['fort','Delhi departure','Report at Delhi / UP ISBT, Kaushambi Border, at 9:30 PM for the overnight journey.'],
  ['uttarkashi','Uttarkashi','Travel via Chamba and Tehri Lake. Visit Kashi Vishwanath Temple and attend Ganga Aarti.'],
  ['lake','Nachiketa Tal','Trek 3 km and learn about the local plants and wildlife.'],
  ['bridge','Gartang Gali','Follow the 2.5 km wooden bridge trek, then visit Harsil Valley and Mukhwa Village.'],
  ['gate','Back to Delhi','Check out in the morning. The group is expected in Delhi around 11 PM.']
 ];
 const start=sikkim?15:8,mon=sikkim?'Mar':'Feb',intro=sikkim?'tsomgo':'harsil';
 return issue(name,sikkim?'#062e29':'#092b40',sikkim?'#ffcf66':'#73e3dc',sikkim?'cable':'bus',[
  shot('Tour','YHAI Delhi State Branch  /  2027',sikkim?'Sikkim &|Gangtok':'Uttarkashi|& Harsil',(sikkim?'15–19 March':'8–12 February')+' 2027 · 5 days, 4 nights. Up to 30 places for Central Government civil employees only, first come, first served.',intro,'05 DAYS',[],9),
  ...scenes.map(([pic,place,body],i)=>shot(i?'':'Journey','Day 0'+(i+1)+'  /  '+(start+i)+' '+mon+' 2027',place,body,pic,(start+i)+' '+mon.toUpperCase(),[],7)),
  shot('Fees','Upfront fee  /  '+fmt(fee)+' per person','Your share|after approval','Estimated fee remaining after eligible reimbursement.',sikkim?'temple':'harsil','FEE BREAKDOWN',[75,80,90].map((p,i)=>['Group '+'ABC'[i]+' · '+p+'%',fmt(credit(p))+' back',fmt(fee-credit(p))]),12),
  shot('Extras','₹20,000 total cap per person per camp','Additional|claims','Maxima after fee reimbursement. Travel follows LTC rules up to ₹4,000. Necessary gear hire from a government agency needs proof and is capped at ₹2,000.',sikkim?'tsomgo':'lake','INCLUDES FEES',[75,80,90].map((p,i)=>['Group '+'ABC'[i],'Extra limit',fmt(20000-credit(p))]),13),
  shot('Book','Confirm availability before payment','Book with|YHAI Delhi',sikkim?'Jyoti Kumar Srivastava · 9818097600. Email photo ID, office ID, medical certificate and two photographs.':'Rakesh Tiwari · 8745036589. Email the form, medical certificate, office ID and payment receipt.',sikkim?'gangtok':'uttarkashi','YHAI DELHI',[['Email','delhi.yhaistate@gmail.com']],11),
  shot('Claim','DoPT  /  CCSCSB · 16 October 2026','Claim within|15 days','Submit your claim to CCSCSB within 15 days of completing the tour. Special Casual Leave is available to eligible participants. See All details for the checklist.',sikkim?'prayer':'valley','15 DAYS',[],10)
 ])
}
const deputy=[
 ['8778','Soumyajit Ghosh','Deputation → Decision on return'],
 ['8780','Kundan Nath','Personnel & Training → Power'],
 ['8782','Avinash Chander','Commerce → Public Enterprises'],
 ['8784','Pulok Sen Gupta','NATGRID → Science & Technology'],
 ['8786','Deepak Dan Barnwal','Deputation → Decision on return'],
 ['8788','Arvind Kumar Jha','Posts → Sports'],
 ['8790','Balram Singh','Health & Family Welfare → Land Resources'],
 ['8792','Anuj Kumar','Posts → Rural Development'],
 ['8794','Surajit Indu','Information & Broadcasting · Retained'],
 ['8796','Nishat Kumar','Health & Family Welfare · Retained']
];
const directors=[
 ['7050','Biplab Kumar Roy','Prime Minister’s Office'],
 ['7054','Sanjay Kumar Sharma','Defence'],
 ['7055','Sushil Bhushan','Expenditure'],
 ['7058','Pushpender Kumar','On deputation'],
 ['7062','Sunil Kumar','Food Processing Industries']
];
export function story(id){
 switch(id){
 case 'uttarkashi-harsil':return tour(false);
 case 'sikkim-gangtok':return tour(true);
 case 'emergency':return issue('CGHS emergency care','#052c36','#71f1ce','pulse',[
  shot('Treat','','Treat first','In a genuine emergency, a CGHS-empanelled hospital must not delay or deny treatment while waiting for a Head of Office letter.','','',[],4.9),
  shot('No delay','','No advance, no prior approval','No eligible beneficiary may be denied admission or asked for an advance contrary to existing instructions. Tests and procedures needed in the emergency do not require prior authorisation.','','',[],5.5),
  shot('Who?','','Who gets this credit procedure','Serving Central Government employees with a Blue Stripe CGHS card in Ministries other than Health, and their dependants.','','',[],5.8),
  shot('Letter','','The Head of Office letter','The hospital obtains the letter as early as possible and allows reasonable time for it. It confirms eligibility and reimbursement, where to send the bills, who pays and when.','','',[],6.25),
  shot('Bill','','The bill goes direct','After treatment, the hospital sends the bill for an eligible credit case directly to the Ministry or Department.','','',[],2.95),
  shot('Limits','','What does not change','This does not extend credit to everyone. Pay-and-reimbursement and non-emergency rules continue. Hospitals that do not comply may face action under the CGHS agreement, including penalties where applicable.','','',[],7.6)
 ]);
 case 'portal':return issue('One Pensioner, One Portal','#272047','#ffcc78','orbit',[
 shot('Plan','DoPPW  /  25 December 2026','One pensioner,|one portal','A five-year plan aims to bring Central Government pension services together under one sign-in.','reader','ROADMAP'),
 shot('Services','Proposed single sign-in','One place for|your records','PPO details, life certificates, pension revisions, bank records, grievances and family pension services.','couple','ONE ID'),
 shot('Access','2026–27 to 2030–31','₹83 crore','The approved outlay supports the digital roadmap. Plans include AI and Bhashini voice assistance in 22 languages.','typing','22 LANGUAGES'),
 shot('2027','Planned rollout  /  2027','First milestones','These are planned integration dates.', 'file','2027',[['March','Next-generation Bhavishya'],['September','CPENGRAMS integration'],['December','All 19 pension banks']],10),
 shot('Later','Planned rollout  /  2028–31','What follows?','', 'desk','2031',[['2028','PFMS and PARAS'],['June 2029','AI-based Anubhav portal'],['March 2031','SPARSH, IPAS, SAMPANN and Sankalp']],10),
 shot('Action','For pensioners and future retirees','No application|announced','The rollout is phased. These dates are milestones, not deadlines for pensioners. The announcement creates no new pension entitlement.','couple','PLANNED',[],9)
 ]);
 case 'ehrms':return issue('e-HRMS 2.0','#081f41','#75deff','scan',[
  shot('e-HRMS','','A paperless route to a new CGHS card','The CGHS portal is now linked with e-HRMS 2.0, which also has a new e-Service Book module launched on 25 December 2026. e-HRMS 2.0 covers more than 21 lakh employees in 98 Ministries and Departments.','','',[],6.2),
  shot('Apply','','Your details are pre-filled','This is for serving Central Government employees. Start the CGHS serving card application on e-HRMS 2.0. Service and dependant details already verified by the Head of Office or e-HRMS nodal officer are filled in automatically.','','',[],5.5),
  shot('PAN','','PAN links the two systems','The employee’s PAN is the unique identifier. It is used to check and exchange records between CGHS and e-HRMS 2.0 in real time.','','',[],5.8),
  shot('Verify','','The office verifies','The Head of Office or e-HRMS nodal officer verifies the filled application on e-HRMS 2.0. Cards are generated after this.','','',[],5.55),
  shot('Cards','','Cards valid for 5 years','Cards are generated for the employee and verified dependants. The 5-year validity is subject to existing guidelines and contributions being deducted from salary. Download approved cards from the CGHS portal, the myCGHS 2.0 app or the e-HRMS 2.0 portal.','','',[],7.55),
  shot('2 routes','','The existing CGHS portal stays open','This is an additional route. You can use either one, but the e-HRMS route works only if your department has been brought onto e-HRMS 2.0. Detailed procedures and user manuals will be published on the CGHS and e-HRMS 2.0 websites.','','',[],8.4)
 ]);
 case 'chess':return issue('Civil Services Chess','#271b20','#ffd080','chess',[
 shot('Match','All India Civil Services  /  2026–27','Chess|tournament','17–25 February 2027 · Men and women compete at Thyagaraj Stadium, INA, New Delhi.','knight','17–25 FEB'),
 shot('Entry','Entry deadline  /  2027','12 February','Enter via your State, UT or Regional Sports Board. Late entries are at the host’s discretion.','stadium','ARCHIVE PHOTO'),
 shot('Team','A full team','14 members','Six men, six women, one coach and one manager.','chess','6 + 6 + 2'),
 shot('Rules','Check eligibility first','Who can play?','Eligible Central Government civilians, regular State staff, specified Regional Sports Board staff and sports instructors. See the notice for exclusions.','knight','ELIGIBILITY',[],10),
 shot('Rating','Men’s team and individual events','FIDE rating|possible','AICF registration and rating disclosure are advised. An ineligible player can disqualify the whole team.','chess','FIDE'),
 shot('Forms','Before submission','Entry checklist','Send Annexure I, the verified team list and ID copies to the listed Delhi sports office or official email addresses. Check the notice for deputation rules.','file','12 FEB 2027',[],10)
 ]);
 case 'women':return issue('Women’s Sports Meet','#351640','#ffd467','sprint',[
 shot('New date','Revised date  /  Wednesday','13 January|2027','Women’s Sports Meet · 9 AM at Vinay Marg Sports Ground, Chanakyapuri, New Delhi.','track','09:00 AM'),
 shot('Entries','Delhi and New Delhi','5 January|entry deadline','For eligible Central Government civilian women employees. On-the-spot entries are also allowed.','race','05 JAN 2027'),
 shot('Individual','Choose two individual events','Ready, set, go','100 m race, cricket ball throw, sack race or head cone balance. For the 100 m race, age is counted on 8 January 2027.','track','PICK TWO',[],10),
 shot('Team','Choose two team events','Team up','Tug of war, hit the stump, basketball throw in basket or hockey penalty shootout.','hoop','PICK TWO'),
 shot('Form','CCSCSB  /  Annexure I','Send your|entry','Attach your official ID copy. Include your declaration and the reporting officer’s signature and office stamp.','sign','ANNEXURE I'),
 shot('Meet','Corrigendum  /  28 December 2026','On the day','Carry your official ID. Check eligibility and Special Casual Leave conditions in the notice, and submit the participation certificate to your department.','race','13 JAN 2027',[],10)
 ]);
 case 'training':return issue('NPC training calendar','#082d39','#ffcd66','plane',[
 shot('Calendar','National Productivity Council  /  2027','32 programmes|10 destinations','January–March training calendar. The original poster has every course title and date. Confirm the latest schedule with NPC before travelling.','flight','JAN–MAR'),
 shot('Goa','Goa  /  13 programmes','13 in Goa','Procurement, finance, leadership, digital skills and AI.','goa','GOA',[['January','11–15 and 18–22'],['February','1–5, 15–19 and 22–26'],['March','8–12 and 15–19']],10),
 shot('Islands','Sri Vijaya Puram  /  9 programmes','Andaman &|Nicobar','ESG, service rules, procurement and team building.','islands','09 COURSES',[['January','11–15 and 18–22'],['February','1–5, 8–12 and 22–26'],['March','1–5 and 8–12']],10),
 shot('Sikkim','Gangtok  /  3 programmes','Gangtok','Two programmes run 15–19 March on leadership and vigilance. Project management runs 29 March–2 April.','gangtok','03 COURSES'),
 shot('Jan–Feb','Four more destinations','January &|February','', 'gate','04 STOPS',[['Puri','4–8 Jan · Operations'],['New Delhi','28–29 Jan · Productivity'],['Mussoorie','15–19 Feb · Leadership'],['Srinagar','15–19 Feb · Executive skills']],11),
 shot('March','Final three destinations','March courses','See the original poster for all 32 programmes.', 'flight','03 STOPS',[['Chennai','1–5 Mar · Analytics and AI'],['Munnar','8–12 Mar · Responsible AI'],['Kovalam','8–12 Mar · Leadership and finance']],10)
 ]);
 case 'transfers':return issue('CSS rotational transfers','#0a2945','#7bf3d8','network',[
  shot('Listed?','','RTP 2026 · CSS Section Officers','This phase of the Rotational Transfer Policy covers 450 Section Officers of CSS.','','',[],3.4),
  shot('Deadline','','Notice and last date','DoPT OM No. 6/6/2026-CS-I(S), dated 23 December 2026, asks listed officers to submit preferences by 1 January 2027.','','',[],6.3),
  shot('Check','','Check the annexure','Check for your name against serial numbers 1 to 450 on pages 2–16 of the official memorandum.','','',[],5.6),
  shot('Choose','','Choose up to three cadre units','If listed, go to Employee Services > Rotational Transfer in the e-HRMS 2.0 RTP module to submit up to three cadre unit preferences.','','',[],9),
  shot('Next','','Preferences only','Commerce, Power and Education are examples, not vacancies or recommendations, and the notice does not assign postings.','','',[],4),
  shot('Help','','e-HRMS help','For help with e-hrms.gov.in, call 011-43025373 or email support.ehrms-dopt@gov.in.','','',[],5)
 ]);
 case 'deputy':return issue('Deputy Secretary','#13283b','#8de3ff','lift',[
 shot('List','CSS  /  Select List 2026','Deputy|Secretary','Ten Under Secretaries are on the 2026 Deputy Secretary Select List. See each current and proposed posting next.','lift','10 OFFICERS'),
 ...Array.from({length:5},(_,i)=>shot(i?'':'Officers','CSL number  /  Current → new','Officers '+(i*2+1)+'–'+(i*2+2),'',i%2?'delhi':'lift','0'+(i+1),deputy.slice(i*2,i*2+2),8)),
 ...service(false)
 ]);
 case 'director':return issue('Director','#241b30','#ffda82','honours',[
 shot('List','CSS  /  Senior Selection Grade','Director|Select List 2026','Five Deputy Secretaries are listed. Current postings continue until further orders.','india','05 OFFICERS'),
 ...directors.map(([id,name,place],i)=>shot(i?'':'Officers','CSL '+id+'  /  Officer 0'+(i+1)+' of 05',name,'Present status · '+place,i%2?'flag':'secretariat','CSL '+id,[],6)),
 ...service(true)
 ]);
 default:throw Error('Unknown story');
 }
}
