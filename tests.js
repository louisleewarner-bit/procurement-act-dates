// Run with: node tests.js   (checks the date engine inside index.html)
const fs=require('fs'),path=require('path'),os=require('os');
const html=fs.readFileSync(path.join(__dirname,'index.html'),'utf8');
const src=/<script id="engine">([\s\S]*?)<\/script>/.exec(html)[1];
const tmp=path.join(os.tmpdir(),'pd-engine-test.js');fs.writeFileSync(tmp,src);
const PD=require(tmp),p=PD.parse,i=PD.iso;let fail=0,n=0;
function eq(name,got,want){n++;const ok=String(got)===String(want);if(!ok)fail++;console.log((ok?'ok   ':'FAIL ')+name+': '+got+(ok?'':' (want '+want+')'));}
let s;
// Official: standstill guidance para 46, Monday start with no holidays: day 8 is Wednesday, sign Thursday
s=PD.standstill(p('2027-02-01'),8);eq('official pattern, day 8',i(s.end),'2027-02-10');eq('official pattern, sign',i(s.enter),'2027-02-11');
// Official: pipeline guidance para 12 and contract payment information guidance para 16
eq('official pipeline 2025',i(PD.notice(p('2025-04-01'),56).date),'2025-05-26');
eq('official payment information',i(PD.notice(p('2026-06-30'),30).date),'2026-07-29');
// Derived from the Act's rules and the gov.uk holiday list
s=PD.standstill(p('2026-11-23'),8);eq('St Andrew\'s Day skipped, day 8',i(s.end),'2026-12-03');eq('sign',i(s.enter),'2026-12-04');
s=PD.standstill(p('2026-07-06'),8);eq('Boyne holiday skipped, day 8',i(s.end),'2026-07-16');eq('sign',i(s.enter),'2026-07-17');
s=PD.standstill(p('2026-12-18'),8);eq('Christmas 2026, day 8',i(s.end),'2026-12-31');eq('sign',i(s.enter),'2027-01-05');eq('Act and guidance differ',s.differs,true);
s=PD.standstill(p('2029-12-19'),8);eq('past the holiday data is flagged',s.beyond,true);
s=PD.standstill(p('2027-02-06'),8);eq('Saturday publication flagged',s.startNonWorking,true);
eq('tender 1 Dec 2026, 25 days',i(PD.deadline(p('2026-12-01'),25).date),'2026-12-26');
eq('tender 11 Jan 2027, 25 days',i(PD.deadline(p('2027-01-11'),25).date),'2027-02-05');
eq('electronic, documents together',PD.minimum({kind:'tender',elec:true,together:true}).n,25);
eq('electronic only',PD.minimum({kind:'tender',elec:true,together:false}).n,30);
eq('together only',PD.minimum({kind:'tender',elec:false,together:true}).n,30);
eq('neither',PD.minimum({kind:'tender',elec:false,together:false}).n,35);
eq('planned procurement notice',PD.minimum({kind:'tender',elec:true,together:true,ppn:true}).n,10);
eq('light touch wins',PD.minimum({kind:'tender',elec:true,together:true,light:true,urgent:true}).n,null);
eq('pre-selected needs the non-central tick',PD.minimum({kind:'tender',elec:true,together:true,pre:'pre'}).n,25);
eq('non-central, pre-selected',PD.minimum({kind:'tender',elec:true,together:true,noncentral:true,pre:'pre'}).n,10);
eq('non-central, negotiated',PD.minimum({kind:'tender',elec:true,together:true,noncentral:true,pre:'neg'}).n,null);
eq('participation',PD.minimum({kind:'participation'}).n,25);
eq('participation, urgent',PD.minimum({kind:'participation',urgent:true}).n,10);
eq('contract details notice',i(PD.notice(p('2026-12-01'),30).date),'2026-12-30');
eq('contract copy',i(PD.notice(p('2026-12-01'),90).date),'2027-02-28');
eq('impossible date refused',PD.parse('2026-02-30'),null);
console.log(fail?fail+' of '+n+' FAILED':'all '+n+' passed');process.exit(fail?1:0);
