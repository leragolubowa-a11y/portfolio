export function getheader(){
    const containerheader = document.getElementById('header')
    const htmlheader =
    ` 
        <div class="header_content">
            <ul class="navigation">
                <li><a class="textbut" href="index.html"><h4>главная</h4></a></li>
                <li><a class="textbut" href="about_me.html"><h4>обо мне</h4></a></li>
                <li><a class="textbut" href="#footer"><h4>контакты</h4></a></li>
            </ul>
        </div>
    `
    containerheader.innerHTML = htmlheader
}