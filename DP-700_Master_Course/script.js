const lessons = [
  {
    day:"DAY 1", title:"Microsoft Fabric: Complete Architecture", short:"Architecture & OneLake", video:"KUVvgW5d1K0",
    youtube:"https://www.youtube.com/watch?v=KUVvgW5d1K0&list=PLTr46yDLrQSk&index=1&pp=iAQB",
    github:"https://github.com/amitchandakpbi/powerbi",
    overview:"Build a clear mental model of the Microsoft Fabric ecosystem. Learn how workspaces, OneLake, data engineering, data science, real-time intelligence, and Power BI work together as one SaaS analytics platform.",
    keys:["Fabric unified SaaS platform","Workspace design and governance","OneLake as the data foundation","Dataflow, lakehouse and warehouse roles"],
    content:[
      {title:"Microsoft Fabric architecture",text:"Explore Microsoft Fabric as an integrated analytics platform and understand how its data engineering, analytics, and business intelligence experiences fit together."},
      {title:"Workspaces",text:"Learn how workspaces organize Fabric items and provide a place to collaborate on course projects."},
      {title:"OneLake",text:"Understand OneLake as Fabric's unified data lake and how it provides a shared data foundation across Fabric workloads."}
    ],
    gallery:"Day1"
  },
  {
    day:"DAY 2", title:"Lakehouse vs Warehouse", short:"T-SQL & SQL Analytics", video:"kjRTqrZr3Mc",
    youtube:"https://www.youtube.com/watch?v=kjRTqrZr3Mc&list=PLTr46yDLrQSk&index=2",
    github:"https://github.com/amitchandakpbi/powerbi/tree/main/Data%20Day%202026",
    overview:"Compare Fabric Lakehouses and Warehouses through architecture and practical usage. Understand Spark-managed lake data, T-SQL-managed warehouse workloads, notebooks, and SQL analytics endpoints.",
    keys:["Warehouse: structured T-SQL workloads","Lakehouse: Spark-managed data lake","SQL analytics endpoint: read-only access","Performance and transactional consistency"],
    content:[
      {title:"Performance and workload fit",text:"Warehouses handle complex SQL operations natively. Lakehouses rely on Spark engines to process data and make data changes available quickly."},
      {title:"Warehouse",text:"A T-SQL-managed storage environment optimized for traditional warehouse workloads that need structured management, transactional consistency, and high-performance querying."},
      {title:"Lakehouse",text:"A data lake format primarily managed by Spark engines such as PySpark or Spark SQL. Its SQL analytics endpoint provides read-only T-SQL access to the data."},
      {title:"Notebooks and T-SQL",text:"A notebook is an interactive environment for code such as Python, PySpark, or T-SQL, with instructions, code, and output organized in cells. T-SQL is Microsoft's SQL extension and is the primary management language for a Warehouse."}
    ],
    gallery:null
  },
  {
    day:"DAY 3", title:"Master Spark SQL in the Lakehouse", short:"Hands-on Data Engineering", video:"pV3YZjorXhg",
    youtube:"https://www.youtube.com/watch?v=pV3YZjorXhg&list=PLTr46yDLrQSk&index=3",
    github:"https://github.com/amitchandakpbi/powerbi/tree/main/Data%20Day%202026",
    overview:"Use Spark SQL to engineer data inside a Fabric Lakehouse. Build star schemas, transform datasets, inspect tables, travel through versions, and apply set operations and MERGE patterns.",
    keys:["%%sql notebook cells","SELECT, GROUP BY and HAVING","Window functions and joins","Time travel, DML and MERGE"],
    content:[
      {title:"Spark SQL in notebooks",text:"Run Spark SQL in Fabric notebooks by setting a cell's language to %%sql. This offers a SQL-based alternative for data professionals familiar with T-SQL or PL/SQL."},
      {title:"Query and model data",text:"Use Spark SQL for common data engineering work, including building star schemas and performing joins.",points:["Inspect schemas with DESCRIBE.","Query and page through results with SELECT, LIMIT, and OFFSET.","Aggregate with GROUP BY and HAVING; use window functions."]},
      {title:"Versioning and data changes",text:"Time travel can query data as it existed at a particular version or point in time, supporting audit and recovery. Spark SQL also supports INSERT, UPDATE, and DELETE; use MERGE for multi-table updates that require joins."},
      {title:"Set operations",text:"Combine or compare query results using UNION, UNION ALL, INTERSECT, and EXCEPT."}
    ],
    gallery:null
  },
  {
    day:"DAY 4", title:"Dataflow Gen2 from Scratch", short:"Complete ETL Pipeline", video:"oRVEdhFuecg",
    youtube:"https://www.youtube.com/watch?v=oRVEdhFuecg&list=PLTr46yDLrQSk&index=4",
    github:"https://github.com/amitchandakpbi/powerbi",
    resources:[
      ["PivotData.xlsx","https://github.com/amitchandakpbi/powerbi/raw/refs/heads/main/PivotData.xlsx"],
      ["Sales Data.xlsx","https://github.com/amitchandakpbi/powerbi/raw/refs/heads/main/Data%20for%20Learn%20Power%20BI%20Full%20Video/Sales%20Data%20Used%20in%20Video.xlsx"]
    ],
    overview:"Create a complete ETL pipeline with Dataflow Gen2. Learn transformations, data destinations, reusable mappings, and how to prepare high-quality datasets for downstream analytics.",
    keys:["Power Query transformations","Source-to-destination pipelines","Reusable ETL logic","Fabric data preparation"],
    content:[
      {title:"Build an ETL pipeline",text:"Follow the session to create a Dataflow Gen2 pipeline from scratch: bring data into Fabric, prepare it, and produce a usable output for analytics."},
      {title:"Practice files",text:"Use the PivotData and Sales Data Excel files linked in Resources alongside the lesson video."}
    ],
    gallery:"Day4"
  },
  {
    day:"DAY 5", title:"PySpark, Notebooks & DataFrames", short:"Real-World Data Engineering", video:"8BUpNKuQEgo",
    youtube:"https://www.youtube.com/watch?v=8BUpNKuQEgo&list=PLTr46yDLrQSk&index=5",
    github:"https://github.com/amitchandakpbi/powerbi/blob/main/Data%20Day%202026/04_PySpark_Lakehouse_Basics_DML_TimeTravel.ipynb",
    overview:"Work confidently with Fabric notebooks and PySpark DataFrames. Attach lakehouses, inspect schemas, filter and clean data, aggregate results, and use advanced joins for practical engineering.",
    keys:["Notebook and lakehouse setup","DataFrame schema and display","Null handling and aliases","Aggregations, windows and joins"],
    content:[
      {title:"Notebook foundations",text:"Work with Fabric notebooks, attach a lakehouse, and import the libraries needed for data engineering."},
      {title:"DataFrames",text:"Treat DataFrames as in-memory tables. Inspect their schemas and display data with display()."},
      {title:"Transform and clean",text:"Select and filter data, including with SQL-style syntax; manage null values and use aliases."},
      {title:"Analyze and join",text:"Group and aggregate data, use window functions such as row_number, and practice inner, left semi, and left anti joins."}
    ],
    gallery:null
  },
  {
    day:"DAY 6", title:"Data Pipelines & OneLake Shortcuts", short:"Scheduling & Orchestration", video:"5yK0vPiSkQc",
    youtube:"https://www.youtube.com/watch?v=5yK0vPiSkQc&list=PLTr46yDLrQSk&index=6",
    github:"https://github.com/amitchandakpbi/powerbi/raw/refs/heads/main/csv/sales_nospace.csv",
    resources:[["sales_nospace.csv","https://github.com/amitchandakpbi/powerbi/raw/refs/heads/main/csv/sales_nospace.csv"]],
    overview:"Automate workflows with pipeline activities and control flow. Learn Copy jobs, sequential and parallel orchestration, and OneLake shortcuts that reference external data without duplication.",
    keys:["Copy and Copy Job activities","Lookup, conditions and loops","Scheduling and orchestration","Shortcuts across OneLake sources"],
    content:[
      {title:"Orchestrate workflows",text:"A pipeline logically groups activities to automate workflows such as data ingestion and cleaning. Activities can run sequentially or in parallel, rather than relying only on individual task schedules."},
      {title:"Pipeline activities",text:"Move data with Copy Job and Copy Data, and control execution with Lookup, If Condition, Filter, For Each, and Wait activities."},
      {title:"OneLake shortcuts",text:"Shortcuts reference data in locations such as Azure Data Lake Storage Gen2, Amazon S3, or another Fabric workspace without duplicating files, reducing storage cost and complexity."},
      {title:"Practice data",text:"Use the sales_nospace.csv resource linked with this lesson."}
    ],
    gallery:"Day6"
  },
  {
    day:"DAY 7", title:"Real-Time Intelligence", short:"Eventstream, Eventhouse & KQL", video:"BvuW7b1ih2U",
    youtube:"https://www.youtube.com/watch?v=BvuW7b1ih2U&list=PLTr46yDLrQSk&index=7",
    github:"https://amitchandak.medium.com/kql-microsoft-fabrics-real-time-analytics-language-a56db7107a7d",
    resources:[
      ["KQL article","https://amitchandak.medium.com/kql-microsoft-fabrics-real-time-analytics-language-a56db7107a7d"],
      ["retailData_fabric.csv","https://github.com/amitchandakpbi/powerbi/blob/main/csv/retailData_fabric.csv"]
    ],
    overview:"Explore streaming and near-real-time analytics. Configure Eventstreams and Eventhouses, query data with KQL, work with JSON, join datasets, and build refreshable real-time dashboards.",
    keys:["Eventstream ingestion","Eventhouse and KQL","Summarize and multi-table queries","Real-time dashboards and alerts"],
    content:[
      {title:"Real-time intelligence",text:"Compare real-time streaming data, which supports immediate response, with near-real-time data delivered through batch processing."},
      {title:"Eventhouse and Eventstream",text:"Use Eventhouse as the database for high-volume, high-velocity streaming data. Build an Eventstream to capture sources such as sample bicycle data, then route events to Eventhouse or Activator to trigger actions such as Teams alerts."},
      {title:"KQL analysis",text:"Kusto Query Language is optimized for real-time streaming analysis. Practice selecting columns, restricting rows, summarizing and calculating values, and analyzing multiple tables. Compare its purpose with SQL."},
      {title:"Dashboards and complex data",text:"Build real-time dashboards with automatic refresh and parameters. Work with complex JSON directly in Eventhouse without heavy pre-transformation."},
      {title:"Lesson resources",text:"Use the KQL article and retailData_fabric.csv dataset linked in Resources."}
    ],
    gallery:"Day7"
  },
  {
    day:"DAY 8", title:"Direct Lake & Semantic Models", short:"DAX & Power BI Performance", video:"w-RGoB6y0lI",
    youtube:"https://www.youtube.com/watch?v=w-RGoB6y0lI&list=PLTr46yDLrQSk&index=8",
    github:"https://learn.microsoft.com/en-us/fabric/fundamentals/direct-lake-how-it-works",
    resources:[["Direct Lake documentation","https://learn.microsoft.com/en-us/fabric/fundamentals/direct-lake-how-it-works"]],
    overview:"Understand Direct Lake semantic models in Fabric. Compare Import and Direct Lake storage modes, model Delta tables, use framing for fast metadata refresh, and optimize DAX workloads.",
    keys:["Direct Lake reads OneLake Delta","No full data replication","Framing refreshes metadata","DAX with large semantic models"],
    content:[
      {title:"Direct Lake storage mode",text:"Direct Lake is a Power BI semantic model storage mode optimized for large data volumes. Instead of copying data as Import mode does, it works directly with Delta tables in OneLake."},
      {title:"Framing",text:"Framing is a low-cost metadata refresh that references the latest Delta file versions. It is significantly faster than fully replicating the data as in Import mode."},
      {title:"Semantic models and performance",text:"The lesson connects Direct Lake to semantic models, DAX, and Power BI performance. Use the linked Microsoft Learn article for additional details."}
    ],
    gallery:"Day8"
  },
  {
    day:"DAY 9", title:"Mirroring, SQL & Copilot", short:"AI-Driven Fabric Development", video:"GbJWQrEH1P8",
    youtube:"https://www.youtube.com/watch?v=GbJWQrEH1P8&list=PLTr46yDLrQSk&index=9",
    github:"https://learn.microsoft.com/en-us/fabric/apps/create-app",
    resources:[
      ["Create a Fabric app","https://learn.microsoft.com/en-us/fabric/apps/create-app"],
      ["Fabric app + AI video","https://www.youtube.com/watch?v=2XNIFNwRKIE"]
    ],
    overview:"Learn low-latency mirroring and Fabric SQL databases. Use Copilot and Fabric MCP in VS Code to generate applications, optimize measures, analyze notebooks, and accelerate development.",
    keys:["Database and open mirroring","Fabric SQL OLTP integration","Copilot and Fabric MCP","End-to-end AI-assisted app development"],
    content:[
      {title:"Fabric Mirroring",text:"Review mirroring as a low-latency, automatically managed way to replicate data into OneLake. Compare database, metadata, and open mirroring, and consider shortcuts versus replication for cost."},
      {title:"SQL Database in Fabric",text:"Explore SQL Database as an OLTP solution in Fabric. It integrates with the broader Fabric ecosystem and shares its engine with Azure SQL Database."},
      {title:"AI-assisted development",text:"Use Visual Studio Code with GitHub Copilot and Fabric MCP servers to automate application development. The session demonstrates creating and publishing a sample Refin app, then using Fabric Copilot to generate measures, optimize data, and analyze tables in Spark notebooks."},
      {title:"Data analysis",text:"Import sample data, configure replication, and validate the resulting data through SQL analytics endpoints. Follow the linked Fabric app documentation and companion video."}
    ],
    gallery:"Day9"
  },
  {
    day:"DAY 10", title:"End-to-End Project & Exam Preparation", short:"Certification Review", video:"lVdlrfAFb00",
    youtube:"https://www.youtube.com/watch?v=lVdlrfAFb00&list=PLTr46yDLrQSk&index=10",
    github:"https://github.com/amitchandakpbi/powerbi/tree/main/csv",
    resources:[["Course CSV resources","https://github.com/amitchandakpbi/powerbi/tree/main/csv"]],
    overview:"Bring the complete platform together in an end-to-end project. Review semantic models, relationships, ontology, Data Agents, and Copilot integration before preparing for the certification exam.",
    keys:["End-to-end data modeling","Semantic models and relationships","Ontology and business meaning","Data Agents and Copilot"],
    content:[
      {title:"End-to-end project",text:"Bring the course together in a complete Microsoft Fabric project, working with semantic models, editing queries, and building relationships."},
      {title:"Ontology and Data Agents",text:"An ontology organizes information by defining entity categories, their properties, and relationships. Learn to give data business meaning and build and publish Data Agents that can integrate with Microsoft Copilot."},
      {title:"Exam preparation",text:"Review the course concepts and prepare for the DP-700 certification exam using the lesson video and linked CSV resources."}
    ],
    gallery:null
  }
];

const fabricWorkloads=[
  {name:"Data Factory",glyph:"DF",lesson:5},
  {name:"Data Engineering",glyph:"DE",lesson:4},
  {name:"SQL Database",glyph:"SQL",lesson:8},
  {name:"Data Science",glyph:"DS",lesson:4},
  {name:"Data Warehouse",glyph:"DW",lesson:1},
  {name:"Real-Time Intelligence",glyph:"RT",lesson:6},
  {name:"Power BI",glyph:"BI",lesson:7},
  {name:"Fabric Apps",glyph:"APP",lesson:8},
  {name:"Activator",glyph:"ACT",lesson:6},
  {name:"Planning",glyph:"PLN",lesson:9},
  {name:"Ontology",glyph:"ONT",lesson:9},
  {name:"OneLake",glyph:"OL",lesson:0}
];

const authWorkloads=document.querySelector("#authWorkloads");
const workloadTools=document.querySelector("#workloadTools");
authWorkloads.innerHTML=fabricWorkloads.map(tool=>`<div class="auth-workload"><span class="workload-glyph">${tool.glyph}</span><strong>${tool.name}</strong></div>`).join("");
workloadTools.innerHTML=fabricWorkloads.map(tool=>`<button class="workload-shortcut" type="button" data-lesson="${tool.lesson}" aria-label="Open ${tool.name} course lesson"><span class="workload-glyph">${tool.glyph}</span><strong>${tool.name}</strong></button>`).join("");

const nav=document.querySelector("#lessonNav");
lessons.forEach((lesson,i)=>{
  const button=document.createElement("button");
  button.className="lesson-item";
  button.dataset.lesson=i;
  button.innerHTML=`<span class="lesson-index">${String(i+1).padStart(2,"0")}</span><span><strong>${lesson.short}</strong><small>${lesson.day}</small></span><span class="chevron" aria-hidden="true">›</span>`;
  button.addEventListener("click",()=>selectLesson(i));
  nav.appendChild(button);
});

let current=0;
let isAuthenticated=false;
const authExpiryKey="dp700-auth-expires-at";
const authDurationMs=7*24*60*60*1000;
const completedLessons=new Set();
const videoFrame=document.querySelector("#videoFrame");
const notesInput=document.querySelector("#lessonNotes");
const notesStatus=document.querySelector("#notesStatus");
const notesCount=document.querySelector("#notesCount");
let notesSaveTimer;
videoFrame.referrerPolicy="strict-origin-when-cross-origin";

function getEmbedUrl(videoId){
  const embedUrl=new URL(`https://www.youtube.com/embed/${videoId}`);
  embedUrl.searchParams.set("rel","0");
  embedUrl.searchParams.set("enablejsapi","1");
  if(location.origin&&location.origin!=="null") embedUrl.searchParams.set("origin",location.origin);
  return embedUrl.toString();
}

try {
  const saved=JSON.parse(localStorage.getItem("dp700-completed")||"[]");
  if(Array.isArray(saved)) saved.filter(n=>Number.isInteger(n)&&n>=0&&n<lessons.length).forEach(n=>completedLessons.add(n));
  const savedLesson=Number(localStorage.getItem("dp700-current-lesson"));
  if(Number.isInteger(savedLesson)&&savedLesson>=0&&savedLesson<lessons.length) current=savedLesson;
  const authExpiresAt=Number(localStorage.getItem(authExpiryKey));
  isAuthenticated=Number.isFinite(authExpiresAt)&&authExpiresAt>Date.now();
  if(!isAuthenticated) localStorage.removeItem(authExpiryKey);
} catch(error) {
  console.warn("Saved course state could not be read.",error);
}

function updateProgress(){
  const count=completedLessons.size;
  const progress=Math.round((count/lessons.length)*100);
  document.querySelector("#progressRing").style.background=`conic-gradient(var(--cyan) ${progress}%, var(--panel-2) 0)`;
  document.querySelector("#progressRing span").textContent=`${progress}%`;
  document.querySelector("#progressText").textContent=`${count} of 10 complete`;
  document.querySelectorAll(".lesson-item").forEach((item,i)=>{
    const done=completedLessons.has(i);
    item.classList.toggle("completed",done);
    item.querySelector(".chevron").textContent=done?"✓":"›";
  });
  const completeButton=document.querySelector("#completeButton");
  const isComplete=completedLessons.has(current);
  completeButton.classList.toggle("is-complete",isComplete);
  completeButton.innerHTML=isComplete?"✓ <span>Completed</span>":"✓ <span>Mark complete</span>";
  document.querySelector("#previousButton").disabled=current===0;
  document.querySelector("#nextButton").disabled=current===lessons.length-1;
}

function updateNotesCount(){
  notesCount.textContent=`${notesInput.value.length} / 5000`;
}

function saveLessonNotes(index,value){
  try{
    localStorage.setItem(`dp700-notes-${index}`,value);
    if(index===current) notesStatus.textContent="Saved on this device";
  }catch(error){
    console.error("Could not save lesson notes.",error);
    if(index===current) notesStatus.textContent="Notes could not be saved in this browser";
  }
}

function loadLessonNotes(index){
  clearTimeout(notesSaveTimer);
  notesSaveTimer=undefined;
  try{
    notesInput.value=localStorage.getItem(`dp700-notes-${index}`)||"";
    notesStatus.textContent="Saved on this device";
  }catch(error){
    console.error("Could not load lesson notes.",error);
    notesInput.value="";
    notesStatus.textContent="Notes could not be loaded from this browser";
  }
  updateNotesCount();
}

function selectLesson(index){
  if(index!==current&&notesSaveTimer){
    clearTimeout(notesSaveTimer);
    saveLessonNotes(current,notesInput.value);
    notesSaveTimer=undefined;
  }
  current=index; const lesson=lessons[index];
  try{
    localStorage.setItem("dp700-current-lesson",String(index));
  }catch(error){
    console.warn("Could not save the current lesson.",error);
  }
  document.querySelectorAll(".lesson-item").forEach((item,i)=>{
    item.classList.toggle("active",i===index);
    item.setAttribute("aria-current",i===index?"step":"false");
  });
  document.querySelector("#headerDay").textContent=lesson.day;
  document.querySelector("#headerTitle").textContent=lesson.short;
  document.querySelector("#dayPill").textContent=lesson.day;
  document.querySelector("#duration").textContent=lesson.short.toUpperCase();
  document.querySelector("#lessonTitle").textContent=lesson.title;
  document.querySelector("#lessonSubtitle").textContent=lesson.overview;
  document.querySelector("#lessonNumber").textContent=String(index+1).padStart(2,"0");
  videoFrame.src=isAuthenticated?getEmbedUrl(lesson.video):"about:blank";
  document.querySelector("#youtubeLink").href=lesson.youtube;
  document.querySelector("#githubLink").href=lesson.github;
  document.querySelector("#overviewText").textContent=lesson.overview;
  document.querySelector("#keyList").innerHTML=lesson.keys.map(k=>`<li>${k}</li>`).join("");
  renderCourseContent(lesson);
  loadLessonNotes(index);
  const links=[["GitHub repository",lesson.github],...(lesson.resources||[])];
  document.querySelector("#resourceLinks").innerHTML=links.map(([name,url])=>`<a class="resource-link" href="${url}" target="_blank" rel="noreferrer"><span>${name}</span><span>↗</span></a>`).join("");
  renderGallery(lesson.gallery);
  updateProgress();
  if(window.innerWidth<=980) closeMenu();
  window.scrollTo({top:0,behavior:"smooth"});
}

function renderCourseContent(lesson){
  const container=document.querySelector("#contentSections");
  container.replaceChildren();

  lesson.content.forEach(section=>{
    const article=document.createElement("article");
    article.className="content-topic";

    const heading=document.createElement("h3");
    heading.textContent=section.title;
    article.appendChild(heading);

    const paragraph=document.createElement("p");
    paragraph.textContent=section.text;
    article.appendChild(paragraph);

    if(section.points){
      const list=document.createElement("ul");
      section.points.forEach(point=>{
        const item=document.createElement("li");
        item.textContent=point;
        list.appendChild(item);
      });
      article.appendChild(list);
    }

    container.appendChild(article);
  });
}

function renderGallery(folder){
  const track=document.querySelector("#galleryTrack"); const section=document.querySelector("#gallerySection");
  if(!folder){ section.style.display="none"; return; }
  section.style.display="block";
  let files=[];
  if(folder==="Day1") files=Array.from({length:47},(_,i)=>i);
  if(folder==="Day4") files=[47,48];
  if(folder==="Day6") files=[49,50,51,52,53];
  if(folder==="Day7") files=[54,55,56];
  if(folder==="Day8") files=[57,68];
  if(folder==="Day9") files=Array.from({length:14},(_,i)=>71+i);
  track.innerHTML=files.map((n,i)=>`<article class="gallery-card"><img src="assets/${folder}/${n}.webp" alt="${lessons[current].title} reference image" loading="${i===0?"eager":"lazy"}" decoding="async" fetchpriority="${i===0?"high":"auto"}" tabindex="0" role="button" aria-label="Enlarge course image"></article>`).join("");
  track.querySelectorAll("img").forEach(image=>{
    const revealImage=()=>{
      if(typeof image.decode==="function"){
        image.decode().then(
          ()=>image.classList.add("is-ready"),
          ()=>image.classList.add("is-ready")
        );
      }else{
        image.classList.add("is-ready");
      }
    };
    image.addEventListener("load",revealImage,{once:true});
    image.addEventListener("error",()=>image.parentElement.classList.add("is-error"),{once:true});
    if(image.complete&&image.naturalWidth>0) revealImage();
  });
}

document.querySelector("#lessonSearch").addEventListener("input",event=>{
  const query=event.target.value.trim().toLowerCase();
  document.querySelectorAll(".lesson-item").forEach((item,i)=>{
    const lesson=lessons[i];
    const body=lesson.content.map(section=>`${section.title} ${section.text} ${(section.points||[]).join(" ")}`).join(" ");
    item.hidden=!`${lesson.day} ${lesson.title} ${lesson.short} ${body}`.toLowerCase().includes(query);
  });
});
document.addEventListener("keydown",event=>{
  if(event.key==="/"&&!event.ctrlKey&&!event.metaKey&&!event.altKey&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName)){
    event.preventDefault();
    document.querySelector("#lessonSearch").focus();
  }
});
document.querySelector("#completeButton").addEventListener("click",()=>{
  if(completedLessons.has(current)) completedLessons.delete(current);
  else completedLessons.add(current);
  localStorage.setItem("dp700-completed",JSON.stringify([...completedLessons]));
  updateProgress();
});
document.querySelector("#previousButton").addEventListener("click",()=>{if(current>0) selectLesson(current-1)});
document.querySelector("#nextButton").addEventListener("click",()=>{if(current<lessons.length-1) selectLesson(current+1)});
workloadTools.querySelectorAll(".workload-shortcut").forEach(button=>{
  button.addEventListener("click",()=>selectLesson(Number(button.dataset.lesson)));
});
notesInput.addEventListener("input",()=>{
  updateNotesCount();
  notesStatus.textContent="Saving…";
  clearTimeout(notesSaveTimer);
  const lessonIndex=current;
  notesSaveTimer=setTimeout(()=>saveLessonNotes(lessonIndex,notesInput.value),400);
});

const imageViewer=document.querySelector("#imageViewer");
function closeImageViewer(){imageViewer.classList.remove("open");imageViewer.setAttribute("aria-hidden","true");document.body.style.overflow=""}
document.querySelector("#galleryTrack").addEventListener("click",event=>{
  const image=event.target.closest("img");
  if(!image) return;
  document.querySelector("#viewerImage").src=image.src;
  document.querySelector("#viewerImage").alt=image.alt;
  imageViewer.classList.add("open");
  imageViewer.setAttribute("aria-hidden","false");
  document.body.style.overflow="hidden";
  document.querySelector("#viewerClose").focus();
});
document.querySelector("#galleryTrack").addEventListener("keydown",event=>{
  if((event.key==="Enter"||event.key===" ")&&event.target.matches("img")){event.preventDefault();event.target.click()}
});
document.querySelector("#viewerClose").addEventListener("click",closeImageViewer);
imageViewer.addEventListener("click",event=>{if(event.target===imageViewer) closeImageViewer()});
document.addEventListener("keydown",event=>{if(event.key==="Escape"&&imageViewer.classList.contains("open")) closeImageViewer()});

document.querySelector("#themeButton").addEventListener("click",()=>document.body.classList.toggle("light"));

const sidebar=document.querySelector("#sidebar"), overlay=document.querySelector("#mobileOverlay");
function closeMenu(){sidebar.classList.remove("open");overlay.classList.remove("open")}
document.querySelector("#menuButton").addEventListener("click",()=>{sidebar.classList.add("open");overlay.classList.add("open")});
overlay.addEventListener("click",closeMenu);

function showCourse(){
  document.querySelector("#appShell").hidden=false;
  document.querySelector("#authScreen").hidden=true;
  selectLesson(current);
}

document.querySelector("#authForm").addEventListener("submit",event=>{
  event.preventDefault();
  const userId=document.querySelector("#authUser").value.trim();
  const password=document.querySelector("#authPassword");
  const authError=document.querySelector("#authError");
  if(userId!=="DP-700"||password.value!=="Microsoft Fabric"){
    authError.hidden=false;
    password.setAttribute("aria-invalid","true");
    password.focus();
    return;
  }

  authError.hidden=true;
  password.removeAttribute("aria-invalid");
  isAuthenticated=true;
  try{
    localStorage.setItem(authExpiryKey,String(Date.now()+authDurationMs));
  }catch(error){
    console.warn("Course access could not be remembered on this device.",error);
  }
  showCourse();
});

if(isAuthenticated) showCourse();
