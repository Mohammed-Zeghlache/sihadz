/* Sihati ID — demo data (single source of truth). ALL IDENTITIES ARE FICTIONAL. */
const WILAYAS = ['Alger','Oran','Constantine','Annaba','Blida','Sétif','Batna','Tizi Ouzou','Tlemcen','Bordj Bou Arréridj','Béjaïa','Ghardaïa','Biskra','Médéa','Tipaza'];
const BLOODS = ['A+','A-','B+','B-','AB+','AB-','O+','O-'];

const mkP = (id,name,dob,gender,phone,wilaya,address,blood,height,weight,em,allergies,chronic,history,meds,registered) => ({
  id,name,dob,gender,phone,email:name.toLowerCase().replace(/[^a-z]+/g,'.')+'@example.dz',address,wilaya,blood,height,weight,
  emName:em[0],emRel:em[1],emPhone:em[2],allergies,chronic,history,meds,registered
});
const mkR = (id,pid,did,date,status,items,phId,disp) => ({
  id,pid,did,date,status,phId:phId||null,disp:disp||null,
  items:items.map(([name,dose,freq,duration,notes])=>({name,dose,freq,duration,notes}))
});

const DB = {
  patients: [
    mkP('SID-2025-10482','Amine Benali','1988-03-14','Male','0550100001','Bordj Bou Arréridj','12 Rue des Frères Bouchama','A+',178,82,['Sofiane Benali','Brother','0550200001'],['Penicillin'],['Hypertension'],['2019: Diagnosed with hypertension','2022: Appendectomy'],['Amlodipine 5 mg'],'2025-01-12'),
    mkP('SID-2025-10517','Samira Khelifi','1992-07-22','Female','0660100002','Sétif','45 Cité 8 Mai 1945','O+',165,58,['Karim Khelifi','Husband','0660200002'],[],['Asthma'],['2000: Asthma diagnosed in childhood','2021: Seasonal exacerbation, short hospital stay'],['Budesonide inhaler','Salbutamol inhaler'],'2025-02-03'),
    mkP('SID-2025-10633','Yacine Mansouri','1975-11-02','Male','0770100003','Alger','8 Boulevard Didouche Mourad','B+',172,91,['Amel Mansouri','Wife','0770200003'],['Aspirin'],['Type 2 Diabetes'],['2015: Type 2 diabetes diagnosed','2023: Diabetic retinopathy screening, stable'],['Metformin 850 mg','Gliclazide 60 mg'],'2025-02-18'),
    mkP('SID-2026-20114','Lina Boudiaf','2001-01-30','Female','0550100004','Constantine','27 Cité Ziadia','AB+',168,55,['Nadir Boudiaf','Father','0550200004'],['Pollen'],[],['2018: Allergic rhinitis'],[],'2026-01-09'),
    mkP('SID-2025-10771','Karim Zerrouki','1965-05-09','Male','0661100005','Oran','3 Rue Larbi Ben M\'Hidi','O-',175,96,['Salima Zerrouki','Wife','0661200005'],['Sulfa drugs'],['Hypertension','Type 2 Diabetes'],['2010: Hypertension','2014: Type 2 diabetes','2020: Mild kidney function decline'],['Ramipril 5 mg','Metformin 500 mg'],'2025-03-21'),
    mkP('SID-2025-10859','Nadia Hamidi','1983-09-18','Female','0771100006','Blida','19 Cité Ouled Yaïch','A-',162,64,['Reda Hamidi','Husband','0771200006'],['Latex'],['Hypothyroidism'],['2017: Hypothyroidism diagnosed'],['Levothyroxine 75 mcg'],'2025-04-05'),
    mkP('SID-2026-20305','Rachid Meziane','1999-12-05','Male','0551100007','Batna','61 Avenue de l\'Indépendance','B-',181,76,['Hayet Meziane','Mother','0551200007'],[],[],['2022: Fractured wrist (sports injury)'],[],'2026-02-14'),
    mkP('SID-2026-20418','Imane Cherif','1978-04-27','Female','0662100008','Tizi Ouzou','14 Rue Abane Ramdane','A+',166,67,['Lyes Cherif','Husband','0662200008'],['Ibuprofen'],['Migraine'],['2012: Chronic migraine diagnosed','2024: Neurology follow-up'],['Sumatriptan 50 mg (as needed)'],'2026-03-02'),
    mkP('SID-2026-20562','Walid Taleb','2010-06-11','Male','0772100009','Annaba','5 Rue du 1er Novembre','O+',152,44,['Rym Taleb','Mother','0772200009'],['Peanuts'],['Asthma'],['2016: Exercise-induced asthma'],['Montelukast 5 mg'],'2026-03-19'),
    mkP('SID-2025-10990','Fatima Zohra Bensalem','1955-02-19','Female','0552100010','Tlemcen','22 Rue de Mansourah','AB-',158,72,['Mourad Bensalem','Son','0552200010'],[],['Heart failure','Hypertension'],['2008: Hypertension','2019: Heart failure diagnosed','2024: Cardiology review, stable'],['Bisoprolol 2.5 mg','Furosemide 40 mg'],'2025-05-27')
  ],
  doctors: [
    {id:'D01',name:'Dr. Mourad Haddad',specialty:'Cardiology',phone:'0550102001',email:'m.haddad@example.dz'},
    {id:'D02',name:'Dr. Salima Ouali',specialty:'Pulmonology',phone:'0661102002',email:'s.ouali@example.dz'},
    {id:'D03',name:'Dr. Anis Belkacem',specialty:'Endocrinology',phone:'0770102003',email:'a.belkacem@example.dz'},
    {id:'D04',name:'Dr. Meriem Rahmani',specialty:'General Medicine',phone:'0551102004',email:'m.rahmani@example.dz'},
    {id:'D05',name:'Dr. Tarek Saadi',specialty:'Neurology',phone:'0662102005',email:'t.saadi@example.dz'}
  ],
  pharmacies: [
    {id:'PH01',name:'Pharmacie El Amel',pharmacist:'Karima Boucetta',address:'10 Rue de l\'Espoir, Bordj Bou Arréridj',phone:'0550103001'},
    {id:'PH02',name:'Pharmacie Ibn Sina',pharmacist:'Hakim Benyahia',address:'33 Avenue Ibn Sina, Sétif',phone:'0661103002'},
    {id:'PH03',name:'Pharmacie Ennour',pharmacist:'Lamia Ferhat',address:'7 Rue Hassiba Ben Bouali, Alger',phone:'0770103003'},
    {id:'PH04',name:'Pharmacie Chifa',pharmacist:'Omar Djebbar',address:'52 Boulevard de la Soummam, Oran',phone:'0551103004'},
    {id:'PH05',name:'Pharmacie Al Shifa',pharmacist:'Nesrine Tayeb',address:'18 Rue Belouizdad, Constantine',phone:'0662103005'}
  ],
  prescriptions: [
    mkR('RX-1001','SID-2025-10482','D01','2026-12-02','Pending',[['Amlodipine','5 mg','1 tablet once daily','30 days','Take in the morning']]),
    mkR('RX-1002','SID-2025-10517','D02','2026-12-05','Pending',[['Salbutamol inhaler','100 mcg','2 puffs when needed','30 days','Max 8 puffs per day'],['Budesonide inhaler','200 mcg','1 puff twice daily','60 days','Rinse mouth after use']]),
    mkR('RX-1003','SID-2025-10633','D03','2026-11-20','Dispensed',[['Metformin','850 mg','1 tablet twice daily','90 days','Take with meals'],['Gliclazide','60 mg','1 tablet daily','90 days','Take at breakfast']],'PH02','2026-11-21'),
    mkR('RX-1004','SID-2026-20114','D04','2026-11-28','Dispensed',[['Cetirizine','10 mg','1 tablet daily','14 days','Take in the evening']],'PH01','2026-11-28'),
    mkR('RX-1005','SID-2025-10771','D01','2026-10-05','Expired',[['Ramipril','5 mg','1 tablet daily','30 days','Monitor blood pressure']]),
    mkR('RX-1006','SID-2025-10859','D03','2026-12-07','Pending',[['Levothyroxine','75 mcg','1 tablet daily','90 days','Empty stomach, 30 min before breakfast']]),
    mkR('RX-1007','SID-2026-20305','D04','2026-12-01','Dispensed',[['Amoxicillin','500 mg','1 capsule 3 times daily','7 days','Finish the full course'],['Paracetamol','1 g','1 tablet if fever or pain','5 days','Max 3 g per day']],'PH03','2026-12-01'),
    mkR('RX-1008','SID-2026-20418','D05','2026-11-15','Dispensed',[['Sumatriptan','50 mg','1 tablet at migraine onset','30 days','Max 2 tablets per day']],'PH04','2026-11-16'),
    mkR('RX-1009','SID-2026-20562','D02','2026-12-08','Pending',[['Montelukast (chewable)','5 mg','1 tablet daily','30 days','Take in the evening']]),
    mkR('RX-1010','SID-2025-10990','D01','2026-09-10','Expired',[['Furosemide','40 mg','1 tablet every morning','30 days','Monitor weight daily']]),
    mkR('RX-1011','SID-2025-10482','D04','2026-11-10','Dispensed',[['Paracetamol','1 g','1 tablet if needed','5 days','No penicillin-class drugs (allergy)']],'PH05','2026-11-10'),
    mkR('RX-1012','SID-2025-10771','D03','2026-12-06','Pending',[['Metformin','500 mg','1 tablet twice daily','90 days','Take with meals'],['Atorvastatin','20 mg','1 tablet at bedtime','90 days','Report muscle pain']]),
    mkR('RX-1013','SID-2025-10990','D01','2026-12-04','Pending',[['Bisoprolol','2.5 mg','1 tablet daily','60 days','Do not stop suddenly'],['Furosemide','40 mg','1 tablet every morning','60 days','Monitor weight daily']])
  ],
  activity: [
    {t:'2026-12-08 16:20',m:'Dr. Salima Ouali issued RX-1009'},
    {t:'2026-12-07 11:05',m:'Dr. Anis Belkacem issued RX-1006'},
    {t:'2026-12-01 14:42',m:'Pharmacie Ennour dispensed RX-1007'},
    {t:'2026-11-28 09:30',m:'Pharmacie El Amel dispensed RX-1004'},
    {t:'2026-11-20 17:12',m:'Admin registered patient Karim Zerrouki'}
  ]
};

/* ---- Medication catalog (20 items): [name, form, dose, frequency, duration, instructions] ---- */
const MEDS = [
  ['Paracetamol','Tablet','1 g','1 tablet up to 3 times daily','5 days','Max 3 g per day'],
  ['Ibuprofen','Tablet','400 mg','1 tablet 3 times daily','5 days','Take with food'],
  ['Amoxicillin','Capsule','500 mg','1 capsule 3 times daily','7 days','Finish the full course'],
  ['Azithromycin','Tablet','500 mg','1 tablet daily','3 days','Take 1 hour before meals'],
  ['Metformin','Tablet','850 mg','1 tablet twice daily','90 days','Take with meals'],
  ['Gliclazide','Tablet','60 mg','1 tablet daily','90 days','Take at breakfast'],
  ['Amlodipine','Tablet','5 mg','1 tablet daily','30 days','Take in the morning'],
  ['Ramipril','Tablet','5 mg','1 tablet daily','30 days','Monitor blood pressure'],
  ['Bisoprolol','Tablet','2.5 mg','1 tablet daily','60 days','Do not stop suddenly'],
  ['Furosemide','Tablet','40 mg','1 tablet every morning','30 days','Monitor weight daily'],
  ['Atorvastatin','Tablet','20 mg','1 tablet at bedtime','90 days','Report muscle pain'],
  ['Omeprazole','Capsule','20 mg','1 capsule daily','28 days','Take before breakfast'],
  ['Salbutamol inhaler','Inhaler','100 mcg','2 puffs when needed','30 days','Max 8 puffs per day'],
  ['Budesonide inhaler','Inhaler','200 mcg','1 puff twice daily','60 days','Rinse mouth after use'],
  ['Montelukast','Tablet','10 mg','1 tablet daily','30 days','Take in the evening'],
  ['Cetirizine','Tablet','10 mg','1 tablet daily','14 days','Take in the evening'],
  ['Levothyroxine','Tablet','75 mcg','1 tablet daily','90 days','Empty stomach, 30 min before breakfast'],
  ['Sumatriptan','Tablet','50 mg','1 tablet at migraine onset','30 days','Max 2 tablets per day'],
  ['Aspirin','Tablet','100 mg','1 tablet daily','90 days','Take after a meal'],
  ['Prednisolone','Tablet','20 mg','1 tablet daily','5 days','Take with food']
];

/* ---- Consultation history (visits). Prescriptions are merged into the timeline automatically. ---- */
const V = (pid,date,did,reason,dx,notes) => ({pid,date,did,reason,dx,notes});
DB.visits = [
  V('SID-2025-10482','2026-12-02','D01','Blood pressure check','Hypertension, controlled','BP 128/82. Continue amlodipine.'),
  V('SID-2025-10482','2026-11-10','D04','Headache and fever','Viral infection','Rest and fluids. Avoid penicillin (allergy).'),
  V('SID-2025-10517','2026-12-05','D02','Night-time breathing difficulty','Asthma, mild exacerbation','Inhaler technique reviewed.'),
  V('SID-2025-10633','2026-11-20','D03','Diabetes follow-up','Type 2 diabetes','HbA1c 7.4%. Continue treatment.'),
  V('SID-2026-20114','2026-11-28','D04','Itchy eyes and sneezing','Allergic rhinitis','Avoid pollen exposure.'),
  V('SID-2025-10771','2026-12-06','D03','Diabetes and cholesterol review','Type 2 diabetes, dyslipidemia','Statin added to treatment.'),
  V('SID-2025-10771','2026-10-05','D01','Hypertension follow-up','Hypertension','BP 142/90. Ramipril continued.'),
  V('SID-2025-10859','2026-12-07','D03','Thyroid check','Hypothyroidism','TSH slightly high.'),
  V('SID-2026-20305','2026-12-01','D04','Sore throat','Tonsillitis','Antibiotic course prescribed.'),
  V('SID-2026-20418','2026-11-15','D05','Recurrent migraine','Migraine without aura','Avoid NSAIDs (ibuprofen allergy).'),
  V('SID-2026-20562','2026-12-08','D02','Cough during exercise','Exercise-induced asthma','Montelukast started.'),
  V('SID-2025-10990','2026-12-04','D01','Cardiology review','Heart failure, stable','Mild edema. Continue therapy.'),
  V('SID-2025-10990','2026-09-10','D01','Routine review','Heart failure','Stable condition.')
];

/* ---- Patient portal access codes (5 digits, generated by the admin; demo values) ---- */
['48213','90517','33482','71650','26094','58837','14729','69305','82146','37561'].forEach((c,i)=>DB.patients[i].code=c);

/* ---- Staff accounts (demo credentials; managed by the admin). Doctors & admins sign in with full name + password,
   pharmacies with the pharmacist's full name + password. Plain text passwords are for this prototype only. ---- */
DB.admins = [{id:'A00', name:'Admin Demo', password:'Admin@2026'}];
['Haddad@01','Ouali@02','Belkacem@03','Rahmani@04','Saadi@05'].forEach((p,i)=>DB.doctors[i].password=p);
['Boucetta@01','Benyahia@02','Ferhat@03','Djebbar@04','Tayeb@05'].forEach((p,i)=>DB.pharmacies[i].password=p);

/* ---- Account creation dates ---- */
['2025-01-05','2025-01-05','2025-02-10','2025-03-01','2025-04-12'].forEach((d,i)=>DB.doctors[i].created=d);
['2025-01-20','2025-02-02','2025-02-25','2025-03-15','2025-05-08'].forEach((d,i)=>DB.pharmacies[i].created=d);

/* ---- Wilaya of each doctor / pharmacy (used for national filtering) ---- */
['Alger','Sétif','Alger','Bordj Bou Arréridj','Constantine'].forEach((w,i)=>DB.doctors[i].wilaya=w);
['Bordj Bou Arréridj','Sétif','Alger','Oran','Constantine'].forEach((w,i)=>DB.pharmacies[i].wilaya=w);

/* ---- Extra generated demo population (deterministic, fictional) so national analytics are meaningful ---- */
(function(){
 let seed=20261209;const rnd=()=>(seed=seed*16807%2147483647)/2147483647,pick=a=>a[Math.floor(rnd()*a.length)],int=(a,b)=>a+Math.floor(rnd()*(b-a+1)),z=n=>String(n).padStart(2,'0');
 const WL=['Alger','Alger','Oran','Oran','Sétif','Constantine','Annaba','Blida','Batna','Tizi Ouzou','Tlemcen','Bordj Bou Arréridj','Béjaïa','Biskra','Ghardaïa','Médéa','Tipaza','Djelfa','Skikda','Mostaganem'];
 const FM=['Ahmed','Mohamed','Youcef','Sofiane','Bilal','Hamza','Ilyes','Zakaria','Amir','Nassim'],FF=['Meriem','Khadidja','Asma','Sara','Yasmine','Hadjer','Amel','Rania','Soumia','Chaima'],
 LN=['Belkacem','Ouali','Bouzid','Hadjadj','Merabet','Zidane','Kaci','Larbi','Slimani','Boukhari','Djeddi','Ferhat','Aissani','Bensaid','Rezig'],ALG=['Penicillin','Aspirin','Pollen','Latex','Peanuts','Ibuprofen'];
 const CH=[['Hypertension','D01',[6,7]],['Type 2 Diabetes','D03',[4,5]],['Asthma','D02',[12,13,14]],['Hypothyroidism','D03',[16]],['Migraine','D05',[17]],['Heart failure','D01',[8,9]],[null,'D04',[0,1,2,11,15,19]]];
 const CHW=[0,0,0,1,1,1,2,2,3,4,5,6,6,6,6],used=new Set(DB.patients.map(p=>p.name));let n=0,rx=1014;
 while(n<50){
  const g=rnd()<.5?'Male':'Female',name=pick(g==='Male'?FM:FF)+' '+pick(LN);if(used.has(name))continue;used.add(name);n++;
  const w=pick(WL),ch=CH[pick(CHW)],al=rnd()<.25?[pick(ALG)]:[],yr=rnd()<.6?2025:2026;let id;do{id='SID-'+yr+'-'+int(10000,99999)}while(DB.patients.some(p=>p.id===id));
  const p=mkP(id,name,`${int(1950,2012)}-${z(int(1,12))}-${z(int(1,28))}`,g,'0'+pick([5,6,7])+int(10000000,99999999),w,`Cité ${int(10,400)} Logements, ${w}`,pick(BLOODS),int(150,190),int(50,105),
   [pick(FM)+' '+name.split(' ')[1],pick(['Brother','Spouse','Parent','Child']),'05'+int(10000000,99999999)],al,ch[0]?[ch[0]]:[],ch[0]?['Diagnosed with '+ch[0]]:[],ch[0]?[MEDS[ch[2][0]][0]+' '+MEDS[ch[2][0]][2]]:[],`${yr}-${z(int(1,yr===2026?5:12))}-${z(int(1,28))}`);
  p.code=String(int(10000,99999));DB.patients.push(p);
  for(let k=int(1,3);k>0;k--){
   const dt=new Date(Date.UTC(2026,5,15)+int(0,176)*864e5),date=dt.toISOString().slice(0,10),days=(Date.UTC(2026,11,9)-dt)/864e5;
   const st=days>45?(rnd()<.8?'Dispensed':'Expired'):days>10?(rnd()<.7?'Dispensed':'Pending'):(rnd()<.6?'Pending':'Dispensed');
   const bad=m=>al.some(a=>m[0].toLowerCase().includes(a.toLowerCase())||(a==='Penicillin'&&m[0]==='Amoxicillin'));
   const idx=[...new Set([pick(ch[2]),pick(ch[2])].slice(0,int(1,2)))],items=idx.map(i=>MEDS[i]).map(m=>bad(m)?MEDS[0]:m).map(m=>[m[0],m[2],m[3],m[4],m[5]]);
   const phs=DB.pharmacies.filter(x=>x.wilaya===w),ph=(phs.length?pick(phs):pick(DB.pharmacies)).id;
   const disp=new Date(Math.min(dt.getTime()+int(0,2)*864e5,Date.UTC(2026,11,9))).toISOString().slice(0,10)+' '+z(int(8,19))+':'+z(int(0,59));
   const r=mkR('RX-'+(rx++),p.id,ch[1],date,st,items,st==='Dispensed'?ph:null,st==='Dispensed'?disp:null);r.time=z(int(8,17))+':'+z(int(0,59));r.dx=ch[0]||'Acute consultation';DB.prescriptions.push(r);
  }
 }
})();

/* ---- Medication classes (used by the doctor's medication search and the pharmacy stock page) ---- */
const MEDCAT = {Paracetamol:'Analgesic / antipyretic',Ibuprofen:'NSAID',Amoxicillin:'Antibiotic',Azithromycin:'Antibiotic',Metformin:'Antidiabetic',Gliclazide:'Antidiabetic',
  Amlodipine:'Antihypertensive',Ramipril:'Antihypertensive',Bisoprolol:'Beta-blocker',Furosemide:'Diuretic',Atorvastatin:'Statin (lipid-lowering)',Omeprazole:'Proton pump inhibitor',
  'Salbutamol inhaler':'Bronchodilator','Budesonide inhaler':'Inhaled corticosteroid',Montelukast:'Antiasthmatic',Cetirizine:'Antihistamine',Levothyroxine:'Thyroid hormone',
  Sumatriptan:'Antimigraine',Aspirin:'Antiplatelet',Prednisolone:'Corticosteroid'};

/* ---- Appointments ---- */
DB.appointments = [
  {id:'AP-1',pid:'SID-2025-10990',did:'D01',date:'2026-12-10',time:'08:30',reason:'Cardiology review',status:'Confirmed'},
  {id:'AP-2',pid:'SID-2025-10482',did:'D01',date:'2026-12-14',time:'09:30',reason:'Blood pressure follow-up',status:'Confirmed'},
  {id:'AP-3',pid:'SID-2026-20114',did:'D04',date:'2026-12-14',time:'14:00',reason:'Allergy consultation',status:'Requested'},
  {id:'AP-4',pid:'SID-2025-10517',did:'D02',date:'2026-12-15',time:'10:00',reason:'Asthma control',status:'Requested'},
  {id:'AP-5',pid:'SID-2025-10633',did:'D03',date:'2026-12-16',time:'11:30',reason:'Diabetes review',status:'Confirmed'},
  {id:'AP-6',pid:'SID-2025-10771',did:'D03',date:'2026-12-17',time:'09:00',reason:'Lab results',status:'Confirmed'},
  {id:'AP-7',pid:'SID-2026-20418',did:'D05',date:'2026-12-18',time:'15:00',reason:'Migraine follow-up',status:'Requested'},
  {id:'AP-8',pid:'SID-2025-10482',did:'D04',date:'2026-11-10',time:'10:00',reason:'Fever and headache',status:'Completed'}
];

/* ---- Pharmacy stock (packs per medication) ---- */
DB.stock = {};
DB.pharmacies.forEach((ph,i)=>{DB.stock[ph.id]={};MEDS.forEach((m,j)=>DB.stock[ph.id][m[0]]=15+((i*7+j*13)%9)*15)});

/* ---- Medication classes (index 6 of each MEDS entry) ---- */
['Analgesic','Anti-inflammatory','Antibiotic','Antibiotic','Antidiabetic','Antidiabetic','Antihypertensive','Antihypertensive','Beta-blocker','Diuretic','Statin','Gastric protector','Bronchodilator','Inhaled corticosteroid','Anti-asthmatic','Antihistamine','Thyroid hormone','Antimigraine','Antiplatelet','Corticosteroid'].forEach((c,i)=>MEDS[i].push(c));