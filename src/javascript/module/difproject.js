export function getlistdiff() {
    const listContainer = document.querySelector('.list_itemss');

    const params = new URLSearchParams(window.location.search);
    const currentId = params.get('id');

    fetch('src/data/projects_list.json')
        .then(response => response.json())
        .then(data => {

            const filteredData = data.filter(item => item.id != currentId);

            listContainer.innerHTML = '';

            filteredData.forEach(item => {
                const HtmlCard = 
                `
                    <div class="list_item">
                        <a class="flex flex-col gap-[24px]" href="project_page.html?id=${item.id}">
                            <img src="${item.promo_img}" alt="${item.title}">
                            <h3>${item.title}</h3>
                        </a>
                    </div>
                `;

                listContainer.insertAdjacentHTML('beforeend', HtmlCard);
            });
        })
        .catch(error => console.error('Ошибка:', error));
}
