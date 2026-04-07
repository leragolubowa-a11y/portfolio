
const params = new URLSearchParams(window.location.search);
const projectId = params.get('id');

if (!projectId) {
  console.error('Проект не выбран!');
}

fetch('./src/data/projects_list.json')
  .then(res => res.json())
  .then(data => {
    const project = data.find(item => item.id == projectId);

    if (!project) {
      console.error('Проект не найден!');
      return;
    }

    document.querySelector('h1').textContent = project.title;
    const aboutH4 = document.querySelectorAll('.about_project h4');
    aboutH4[0].textContent = project.description_project;
    aboutH4[1].textContent = project.tasks;

    document.querySelector('.about_project_text > h4').textContent = project.year_project;

    document.querySelector('.disabled_img_project_page img').src = project.line_paint;

    const imgContainer = document.querySelector('.project_img');
    imgContainer.innerHTML = '';

    project.img_project.forEach(img => {
      const imageHTML = `<img src="${img}" alt="${project.title}">`;
      imgContainer.insertAdjacentHTML('beforeend', imageHTML);
    });
  })
  .catch(err => console.error('Ошибка загрузки JSON:', err));
