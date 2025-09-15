async function loadPortfolio(){
  const res = await fetch('projects.json');
  const projects = await res.json();
  const categories = [...new Set(projects.map(p=>p.category))];
  const container = document.getElementById('portfolio');
  categories.forEach(cat=>{
    const section = document.createElement('section');
    section.className='row';
    section.innerHTML = `<h2>${cat}</h2><div class="scroll-row"></div>`;
    const row = section.querySelector('.scroll-row');
    projects.filter(p=>p.category===cat).forEach(p=>{
      const a = document.createElement('a');
      a.href = `project.html?id=${p.id}`;
      a.className='card';
      a.innerHTML = `<img src="assets/poster${p.id}.jpg"><div class="overlay">View</div>`;
      row.appendChild(a);
    });
    container.appendChild(section);
  });
}

async function loadProject(){
  const urlParams = new URLSearchParams(window.location.search);
  const id = parseInt(urlParams.get('id'));
  if(!id) return;
  const res = await fetch('projects.json');
  const projects = await res.json();
  const project = projects.find(p=>p.id===id);
  if(!project) return;
  document.getElementById('project-title').innerText=project.title;
  document.getElementById('project-blurb').innerText=project.blurb;
  document.getElementById('project-link').href=project.link;
  document.getElementById('project-category').innerText=`Category: ${project.category}`;
  document.getElementById('project-banner').src=`assets/banner${project.id}.jpg`;
}

if(document.getElementById('portfolio')) loadPortfolio();
if(document.getElementById('project-hero')) loadProject();
