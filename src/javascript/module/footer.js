export function getfooter(){
    const containerfooter = document.getElementById('footer')
    const htmlfooter =
    ` 
        <div class="foooter_container">
            <div class="footer_content flex flex-col gap-[32px]">
                <h1>КОНТАКТЫ</h1>
                <div class="links flex flex-col gap-[24px]">
                    <a href="mail:lera.Golubowa@gmail.com"><img src="./src/assests/svg/mail_icon.svg" alt="mailicon"><h4>lera.Golubowa@gmail.com</h4></a>
                    <a href="https://t.me/vlrahaha"><img src="./src/assests/svg/telegram_icon.svg" alt="telegramicon"><h4>@vlrahaha</h4></a>
                </div>
            </div>
        </div>
    `
    containerfooter.innerHTML = htmlfooter
}