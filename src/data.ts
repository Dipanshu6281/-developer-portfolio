export type Project={name:string;type:string;description:string;features:string[];stack:string[];url?:string;visual:string;category:'Full stack'|'3D & mobile';status:string};
const github='https://github.com/Dipanshu6281';
export const profile={handle:'Dipanshu6281',github,initials:'DP',headline:'Full-stack developer',bio:'I enjoy turning ideas into usable applications, combining responsive interfaces with practical backend systems. My portfolio focuses on learning through end-to-end projects.'};
export const projects:Project[]=[
{name:'TaskFlow Pro',type:'PRODUCTIVITY / SaaS',description:'A task management studio with a Kanban board, calendar and workspace analytics.',features:['Drag-and-drop board','Task editing & priorities','Account-scoped API'],stack:['React','Express','MongoDB'],url:github+'/taskflow-pro',visual:'board',category:'Full stack',status:'Public source'},
{name:'PulseChat',type:'REAL-TIME / MESSAGING',description:'An invite-only messaging demo with private rooms, presence and typing indicators.',features:['Socket.IO messaging','Invite-only rooms','JWT authentication'],stack:['React','Socket.IO','MongoDB'],url:github+'/pulsechat',visual:'chat',category:'Full stack',status:'Public source'},
{name:'MediCare Pro',type:'HEALTHCARE / DEMO',description:'A fictional hospital workflow demo for appointments, staff roles and billing.',features:['Role-based access','Appointment scheduling','Demo invoices'],stack:['React','Node.js','MongoDB'],url:github+'/medicare-pro',visual:'medical',category:'Full stack',status:'Public source'},
{name:'ResumeCraft AI',type:'CAREER / EDITOR',description:'A resume studio with five templates, live preview and optional AI-assisted rewriting.',features:['Live A4 preview','PDF printing','Keyword overlap'],stack:['React','Express','MongoDB'],url:github+'/-resumecraft-ai',visual:'resume',category:'Full stack',status:'Public source'},
{name:'StockFlow Pro',type:'RETAIL / POS',description:'An inventory and point-of-sale demo with stock deductions, invoices and reports.',features:['Barcode / SKU entry','Stock alerts','Sales analytics'],stack:['React','Node.js','MongoDB'],url:github+'/-stockflow-pro',visual:'stock',category:'Full stack',status:'Public source'},
{name:'3D Anatomy Learning',type:'EDUCATION / 3D',description:'A 3D skeleton learning project exploring interactive anatomy and Android packaging.',features:['3D visualization','Bone selection','Learning interface'],stack:['TypeScript','Three.js','Capacitor'],visual:'anatomy',category:'3D & mobile',status:'Private source'},
{name:'Fernwood E-commerce',type:'COMMERCE / DEMO',description:'A shop prototype exploring product browsing, cart and order workflows.',features:['Product browsing','Cart workflow','Order demo'],stack:['JavaScript','Node.js','Express'],visual:'shop',category:'Full stack',status:'Private source'}
];
export const skills=[
{title:'Frontend',items:['HTML','CSS','JavaScript','React.js']},
{title:'Backend',items:['Node.js','Express.js','REST APIs']},
{title:'Database & languages',items:['MongoDB','Java']},
{title:'Project tools',items:['Git','GitHub','Vite','TypeScript','Three.js']}
];
export const learning=[{title:'Bachelor of Computer Applications',desc:'Computer applications and programming foundations.'},{title:'Full-stack development training',desc:'React, Node.js, Express, MongoDB and frontend/backend integration.'}];
