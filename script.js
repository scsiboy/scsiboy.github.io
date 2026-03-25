const home = "projects/home/img20260122_17311822.jpg";

const projects = {
  her_hands: {
    label: "Her Hands",
    photoCount: 11,
    folder: "projects/her_hands",
  },
  where_things_meet: {
    label: "Where Things Meet",
    photoCount: 11,
    folder: "projects/where_things_meet",
  },
  where_things_meet_2: {
    label: "Where Things Meet 2",
    photoCount: 6,
    folder: "projects/where_things_meet_2",
  },
  material_and_maker: {
    label: "Material and Maker",
    photoCount: 6,
    folder: "projects/material_and_maker",
  },
  // Add a new project
  // new_project: {
  //   label: "New Project",
  //   photoCount: 8,
  //   folder: "projects/new_project",
  // },
};

const pages = {
  about: `
    <div class="content-page">
      <p class="about-title">About</p>
      <p class="about-name">Finn Baskerville Parsons. Photographer</p>
      <br>
      <p class="contact-title">Contact</p>
      <p class="contact-email">Email: <a class="email-link" href="mailto:hello@finnbaskervilleparsons.com">hello@finnbaskervilleparsons.com</a></p>
    </div>
  `,
};

function photosFor(project) {
  return Array.from(
    { length: project.photoCount },
    (_, i) => `${project.folder}/${i + 1}.jpg`,
  );
}

function setActiveButton(matchFn) {
  document.querySelectorAll("nav button").forEach((btn) => {
    btn.classList.toggle("active", matchFn(btn));
  });
}

function buildNav() {
  const ul = document.getElementById("project-nav");
  Object.entries(projects).forEach(([key, project]) => {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.id = `btn-${key}`;
    btn.textContent = project.label;
    btn.onclick = () => showProject(key);
    li.appendChild(btn);
    ul.appendChild(li);
  });
}

function showHome() {
  setActiveButton(() => false);
  const main = document.getElementById("main");
  main.innerHTML = `<img src="${home}" alt="" />`;
  main.scrollTop = 0;
}

function showProject(key) {
  setActiveButton((btn) => btn.id === `btn-${key}`);
  const photos = photosFor(projects[key]);
  const main = document.getElementById("main");
  main.innerHTML = photos
    .map(
      (src) =>
        `<img src="${src}" loading="lazy" onclick="openLightbox('${src}')" alt="" />`,
    )
    .join("");
  main.scrollTop = 0;
}

function showPage(key) {
  setActiveButton((btn) => btn.id === `btn-${key}`);
  const main = document.getElementById("main");
  main.innerHTML = pages[key];
  main.scrollTop = 0;
}

function openLightbox(src) {
  document.getElementById("lightboxImg").src = src;
  document.getElementById("lightbox").style.display = "block";
}

function closeLightbox() {
  document.getElementById("lightbox").style.display = "none";
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLightbox();
});

buildNav();
showHome();
