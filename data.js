const profile={
 name:"Daniel Ochieng Otieno",headline:"Senior Systems & Network Administrator", location:"Kisumu, Kenya",
 summary:"I build, secure and support technology that makes institutions work better. My journey spans enterprise infrastructure, humanitarian ICT, cybersecurity, business applications, digital transformation and technical training.",
 email:"danoty1989@gmail.com",phone:"+254 717 678 055",linkedin:"linkedin.com/in/daniel-otieno-5ab05846",
 education:[
 ["MSc • ICT Security and Audit","Jaramogi Oginga Odinga University of Science and Technology"],
 ["BSc • Computer Security and Forensics","Bachelor of Science"],
 ["Diploma • Linux Engineering for IT Applications","Linux & systems engineering"],
 ["Diploma • Information Communication Technology","Information technology"]
 ],
 roles:[
 {year:"Oct 2024—Present",title:"Senior Systems & Network Administrator",org:"JOOUST",mode:"Full time",desc:"Enterprise infrastructure, system and network administration, cybersecurity, business applications and service delivery for 300+ staff and users. Implemented ICT service management and ticketing; supporting digital transformation and business continuity."},
 {year:"May 2023—Present",title:"Information Technology Specialist",org:"Stawisha Africa Initiative",mode:"Part-time consultancy",desc:"ICT advisory, technical assistance, digital adoption, cybersecurity and governance for community programmes."},
 {"year": "Aug 2023–Aug 2024", "title": "Research Assistant – JOOUST Gender Digital Divide Research", "org": "VLIR-UOS", "mode": "Contract", "desc": "Contributed to the JOOUST Gender Digital Divide research engagement in Kenya. Research support and digital inclusion experience, alongside ICT and asset management."},
 {year:"May 2021—Sep 2024",title:"Information Technology Officer",org:"USAID Boresha Jamii",mode:"Full time",desc:"Delivered ICT services across more than 10 project locations in western Kenya. Supported Microsoft 365, Dynamics 365, networks, data centre services, health information systems and user capacity building."},
 {"year": "Feb 2021–Dec 2022", "title": "Member, Board of Trustees", "org": "Internet Society (Kenya)", "mode": "Full time", "desc": "Board of Trustees service with Internet Society Kenya in Nairobi, contributing professional governance, contract negotiation and problem-solving experience."},
 {year:"2014—2020",title:"ICT Support & Security Specialist",org:"Sumo Enterprise Solutions Ltd",mode:"Consultancy",desc:"Supported client Windows/Linux environments, servers, network security, VPNs, firewalls and performance investigations."},
 {"year": "Feb 2014–May 2014", "title": "Intern – Associate Maintenance Engineer (ICT and Data)", "org": "IGAD Climate Prediction and Applications Centre (ICPAC)", "mode": "Internship", "desc": "ICT and data maintenance engineering internship in Nairobi, with exposure to customer support and enterprise systems."},
 {year:"Feb 2011—Apr 2021",title:"ICT Technician & Systems Support",org:"JOOUST",mode:"Full time",desc:"Supported institutional systems, networks, Windows environments, technology upgrades, end users and ICT training."}
 ],
 impact:[["15+","Years in ICT"],["5,000+","Users supported across my career"],["10+","Project locations"],["35%+","Service efficiency improvement"],["99%+","Reported WAN uptime"],["60%+","Cyber incident reduction"]],
 skills:[
 ["Cloud & Digital Workplace","Microsoft 365 administration, Microsoft Azure IaaS, Entra ID, Active Directory, Teams, SharePoint, OneDrive, Intune","Cloud administration • user access • collaboration"],
 ["Infrastructure & Networks","Windows Server, Linux, LAN/WAN, data centre services, firewalls, VPNs, routing and connectivity","Reliability • monitoring • troubleshooting"],
 ["Cybersecurity & Governance","Access controls, incident response, security awareness, ICT risk, data protection, business continuity, disaster recovery, audit","Secure access • resilience • governance"],
 ["Enterprise Systems & ERP","Microsoft Dynamics 365, Business Central, ERPNext, Frappe, HRMS, Fedena, uniCenta, systems integration","Business processes • configuration • user adoption"],
 ["Software & Data","Web applications, Android apps, GitHub Pages, Supabase, Firebase, SQL, dashboards, reporting, QR/geofencing","Prototyping • integrations • analytics"],
 ["Technical Training & Delivery","User training, capacity building, service desk, ITSM, technical documentation, procurement and vendor coordination","Practical learning • stakeholder support"]
 ],
 training:["CCNA","Microsoft Azure","Microsoft 365","Microsoft Dynamics 365","Fortinet NSE 1","GDPR","ICDL","CISSP foundational modules","Cyber Defence Strategies","Detecting and Defending against Cyber Threats"],
 engagements:["Kisii University","JOOUST","Kenya Utalii College","Kenya Medical Training College (KMTC)","Catholic University","Uzima University — ERP deployment and user training"],
 memberships:["Internet Society – Kenya Chapter","Computer Society of Kenya"],
 services:[
 ["ICT advisory & governance","Infrastructure assessment, ICT risk, service improvement and technology planning."],
 ["Enterprise systems & ERP","Business process digitisation, ERP configuration, integration and user adoption."],
 ["Cloud, networks & cybersecurity","Microsoft 365, Azure, network administration, security controls and continuity."],
 ["Custom software & dashboards","Websites, Android apps, data capture, analytics and report automation."],
 ["Technical training","Practical ICT, cybersecurity, digital workplace and enterprise systems training."]
 ]
};
const projects=[
 {id:"attendance",title:"JOOUST Smart Attendance System",category:"Education",status:"Pilot / prototype",year:"2026",org:"JOOUST",mark:"AT",summary:"Digital attendance with geofencing, QR codes and signature capture.",details:"Designed an attendance solution for administrators, lecturers and students, with 30–50 metre geofencing, QR code validation and signatures. Includes charts and exports to PDF, Word, Excel and CSV. Piloting and institutional adoption are separate from production confirmation.",stack:["Supabase","GitHub Pages","QR","Geolocation"]},
 {id:"itsm",title:"ICT Service Desk & Ticketing",category:"Infrastructure",status:"Implemented",year:"2024–present",org:"JOOUST",mark:"SD",summary:"Structured incident reporting and service management.",details:"Implemented an ICT service-management platform to improve response, documentation and incident handling. CV-reported response efficiency improvement exceeded 35%.",stack:["ITSM","Incident management","Support"]},
 {id:"wan",title:"Multi-site ICT Infrastructure",category:"Infrastructure",status:"Implemented",year:"2021–2024",org:"USAID Boresha Jamii",mark:"NW",summary:"Reliable connectivity and technical operations across 10+ locations.",details:"Supported WAN expansion, distributed ICT operations, infrastructure and end users across western Kenya. Reported uptime exceeded 99% in the CV.",stack:["WAN","Data centre","Networking","M365"]},
 {id:"kemr",title:"KenyaEMR Technical Support",category:"Health & Development",status:"Delivered / supported",year:"2021–2024",org:"USAID Boresha Jamii",mark:"EM",summary:"Health information system technical support in multiple counties.",details:"Supported KenyaEMR and ICT operations across Kakamega, Vihiga, Kisumu and Nyamira, assisting technical teams and enabling reliable service delivery.",stack:["KenyaEMR","ICT support","Health information"]},
 {id:"bjamii",title:"Boresha Information System",category:"Health & Development",status:"Delivered / supported",year:"2021–2024",org:"USAID Boresha Jamii",mark:"BI",summary:"Project M&E information systems and reporting support.",details:"Supported project information management, monitoring and evaluation workflows, field data and reporting.",stack:["M&E","Data management","Reporting"]},
 {id:"staff",title:"Field Data & Staff Clocking",category:"Health & Development",status:"Delivered / supported",year:"2021–2024",org:"USAID Boresha Jamii",mark:"FD",summary:"Support for field data and workforce tracking processes.",details:"Supported GIS field-data activities and staff clocking technology alongside multi-site ICT responsibilities.",stack:["GIS","Data capture","Workforce systems"]},
 {id:"security",title:"Cybersecurity Controls & Awareness",category:"Infrastructure",status:"Implemented",year:"2021–2024",org:"USAID Boresha Jamii",mark:"CS",summary:"Incident monitoring, stronger controls and awareness.",details:"Supported investigations, access controls, risk monitoring and user awareness. CV reports contribution to a reduction of over 60% in cybersecurity incidents.",stack:["Access control","Incident response","Awareness"]},
 {id:"erp",title:"JOOUST ERP Governance & Risk",category:"Governance",status:"Ongoing",year:"2026",org:"JOOUST",mark:"ER",summary:"ERP control review, governance and institutional digital service improvements.",details:"Contributing to risk identification and governance recommendations covering access controls, reliability, testing environments, reporting, user training and separation of ICT responsibilities. Internal security details are intentionally excluded.",stack:["ERP governance","Risk management","Business continuity"]},
 {id:"appraisal",title:"Digital Staff Appraisal",category:"Business Systems",status:"In development",year:"2026",org:"JOOUST",mark:"HR",summary:"Digital staff performance appraisal and HR consolidation.",details:"Working on appraisal digitisation using four templates, multiple evaluators and confidential HR consolidation, with potential Business Central integration. ERPNext/Frappe/HRMS v16 local environment and custom appraisal app were set up for development.",stack:["ERPNext","Frappe v16","HRMS","Business Central"]},
 {id:"analytics",title:"HR Analytics Dashboard",category:"Business Systems",status:"Pilot / prototype",year:"2026",org:"Workforce analytics",mark:"HA",summary:"Data capture and dashboard for workforce career progression.",details:"Designed a form and dashboard for promotions, stagnation, placement and qualification recognition, with consent and year filters. A prototype for responsible workforce analytics.",stack:["Forms","Dashboards","HR data"]},
 {id:"smartstudent",title:"Smart Student Management System",category:"Education",status:"Pilot / prototype",year:"2024–present",org:"JOOUST",mark:"SS",summary:"Support for online student management and digital services.",details:"Supported the online Smart Student Management System pilot and institutional adoption, alongside enterprise systems and user support.",stack:["Student systems","Portal","User training"]},
 {id:"fedena",title:"Fedena ERP Deployment",category:"Education",status:"Delivered / supported",year:"Prior engagement",org:"Uzima University",mark:"FE",summary:"Education ERP implementation and user training.",details:"Reported Fedena deployment engagement and technical facilitation, helping users adopt the education management system.",stack:["Fedena","ERP","Training"]},
 {id:"recovery",title:"Institutional Data Recovery",category:"Infrastructure",status:"Delivered / supported",year:"Prior engagement",org:"Tom Mboya University College",mark:"DR",summary:"Technical data recovery support.",details:"Provided data recovery assistance as part of institutional ICT support work. No confidential client records are included.",stack:["Recovery","Storage","Troubleshooting"]},
 {id:"newdawn",title:"NewDawn School Website",category:"Education",status:"Delivered / supported",year:"2026",org:"NewDawn School, Bondo",mark:"ND",summary:"School website and digital communication support.",details:"Developed or supported the school website and digital materials. Live URL and publication status are not asserted here.",stack:["Web design","School communications"]},
 {id:"schoolerp",title:"School Fees & ERP Prototype",category:"Education",status:"Pilot / prototype",year:"2026",org:"School management",mark:"SF",summary:"School finance, academic and administration workflows.",details:"Built an evolving prototype with invoicing, receipts, refunds, reversals, ledgers, bank records, attendance, subjects, marks, promotions and PDF/Excel exports.",stack:["Web app","ERP","Reports","Finance"]},
 {id:"xoretail",title:"XO Retail POS",category:"Business Systems",status:"In development",year:"Dec 2026",org:"XO Retail",mark:"XO",summary:"Hybrid retail POS, waiter profiles and standalone Android app.",details:"Set up ERPNext v16 with Docker/WSL2 and developed a customised POS workflow, waiter access profiles, transaction histories and admin controls. Standalone offline Android prototypes were also built. Final production rollout is not confirmed.",stack:["ERPNext v16","Docker","WSL2","Android"]},
 {id:"unicenta",title:"uniCenta POS Configuration",category:"Business Systems",status:"Delivered / supported",year:"2026",org:"Retail systems",mark:"UP",summary:"POS database, suppliers, Kenya VAT and stock settings.",details:"Resolved database locking and supported supplier configuration, stock importing and Kenya VAT configuration.",stack:["uniCenta","SQL","Retail POS"]},
 {id:"cba",title:"CBA Salary Estimator",category:"Governance",status:"Pilot / prototype",year:"2026",org:"KUSU",mark:"CB",summary:"Interactive salary estimation tool for the 2025–2029 CBA.",details:"Built a GitHub Pages estimator and explored Android delivery. Estimates are indicative and require official verification.",stack:["Web app","GitHub Pages","Android"]},
 {id:"shirts",title:"Sports Day T-Shirt Dashboard",category:"Business Systems",status:"Pilot / prototype",year:"2026",org:"Event administration",mark:"TS",summary:"Order capture, size and colour allocation dashboard.",details:"Designed a collection dashboard to manage up to 400 T-shirt requests, including colours and sizes.",stack:["Dashboard","Forms","Inventory"]},
 {id:"bondo",title:"Bondo Watch",category:"Community",status:"Concept / prototype",year:"Nov 2026",org:"Community safety",mark:"BW",summary:"A community reporting platform concept.",details:"Explored a local safety reporting app/site for sharing insecurity concerns and community updates. No live emergency service or public deployment is claimed.",stack:["Web app","Community reporting"]},
 {id:"bikers",title:"BIKERS 254",category:"Community",status:"In development",year:"Dec 2026",org:"Rider community",mark:"BK",summary:"Non-commercial rider community Android app.",details:"Built an Android prototype with regional rider updates, chat and issue reporting concepts. A Supabase setup script exists; live backend connectivity and deployment require configuration.",stack:["Android","Supabase","Community"]},
 {id:"thiongo",title:"Eng. Thiong’o Report Generator",category:"Business Systems",status:"Pilot / prototype",year:"Dec 2026",org:"Construction reporting",mark:"ET",summary:"Data-entry and automated contractor progress reports.",details:"Built an Android report-generator prototype for entering project data and producing contractor reports, including weather information.",stack:["Android","Report automation"]},
 {id:"research",title:"MSc in ICT Security & Audit",category:"Research",status:"Academic qualification",year:"Postgraduate qualification",org:"JOOUST",mark:"MS",summary:"Postgraduate studies in ICT Security and Audit.",details:"Academic foundation in ICT security, audit, governance and research methods. Specific thesis findings are not claimed.",stack:["ICT audit","Cybersecurity","Research"]},
 {id:"forensics",title:"AI-Assisted Forensics Learning Project",category:"Research",status:"Concept / prototype",year:"2026",org:"Student project support",mark:"AI",summary:"Forensics-focused sorting and automated report workflow.",details:"Explored an educational web simulation with AI-assisted sorting and PDF reporting. This is a project concept/prototype, not a validated forensic investigation product.",stack:["AI","Web simulation","PDF"]},
 {id:"stipa",title:"ICT Advisory & Vendor Support",category:"Health & Development",status:"Delivered / supported",year:"Consultancy",org:"STIPA Kenya",mark:"IT",summary:"Technical and vendor-related ICT support.",details:"Provided ICT-related vendor support and technical assistance for organisational operations.",stack:["ICT support","Vendor coordination"]},
 {id:"stawisha",title:"Digital Adoption & ICT Advisory",category:"Health & Development",status:"Ongoing",year:"2023–present",org:"Stawisha Africa Initiative",mark:"SA",summary:"ICT capacity building, governance and technical assistance.",details:"Part-time ICT consultancy supporting digital technologies, cybersecurity improvements, governance and programme users.",stack:["ICT governance","Training","Advisory"]}
];

// Certificates reported by Daniel via his professional profile; no credential identifiers supplied.
profile.certificates=[
  {
    "issuer": "Computer Pride",
    "title": "Microsoft Dynamics 365 Business Central Functional Consultant",
    "grade": "Excellent",
    "topics": [
      "Configure Microsoft Dynamics 365 Business Central",
      "Core functionality and modules",
      "Role centres, insights, cues, action tiles, reports and charts",
      "Power Platform extensions",
      "Financial management",
      "Support management",
      "Asset management"
    ]
  },
  {
    "issuer": "Charles Sturt University",
    "title": "CISSP Security",
    "grade": "",
    "topics": [
      "Access control",
      "Application security",
      "Business continuity and disaster recovery",
      "Cryptography",
      "Information security and risk management",
      "Legal, regulations, compliance and investigations",
      "Operations security",
      "Physical security",
      "Security architecture and design",
      "Telecommunications and network security"
    ],
    "note": "Training certificate; not an assertion of ISC2 CISSP certification."
  },
  {
    "issuer": "Charles Sturt University",
    "title": "IT Basic Fundamentals",
    "grade": "",
    "topics": [
      "IT concepts",
      "Networking and cybersecurity",
      "Computer network operations",
      "Asset management"
    ]
  },
  {
    "issuer": "Charles Sturt University",
    "title": "Detecting and Defending against Cyber Threats",
    "grade": "100",
    "topics": [
      "Detecting and defending against cyber threats",
      "Defence strategies",
      "Asset management"
    ]
  }
];
