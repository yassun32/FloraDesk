export function buttons() {
    const closeButtom = document.getElementById('close')
    const menuButtom = document.getElementById('menu')
    const aside = document.getElementById('aside')
    const article = document.getElementById('article')

    closeButtom.addEventListener("click", () => {
        if (closeButtom) {
            aside.classList.add('hidden')
            menuButtom.classList.remove('hidden')
            article.classList.remove('hidden')

        }
    }
    )

    menuButtom.addEventListener("click", () => {
        if (menuButtom) {
            aside.classList.remove('hidden')
            aside.classList.remove('hidden')
            article.classList.add('hidden')
        }
    }
    )
}