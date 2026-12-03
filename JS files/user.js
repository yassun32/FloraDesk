export function buttons() {
    const closeButtom = document.getElementById('close')
    const menuButtom = document.getElementById('menu')
    const aside = document.getElementById('aside')
    const article = document.getElementById('article')
    const li = document.getElementById("list")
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
    li.addEventListener("click", () => {
        aside.classList.add('hidden')
        menuButtom.classList.remove('hidden')
        article.classList.remove('hidden')
    })

}