const closeButtom = document.getElementById('close')
const menuButtom = document.getElementById('menu')
const aside = document.getElementById('aside')
const main = document.getElementById('main')


closeButtom.addEventListener("click",() =>{
    if (closeButtom) {
        aside.classList.add('hidden')
        menuButtom.classList.remove('hidden')
        main.classList.remove('hidden')
        
    }
}
)

menuButtom.addEventListener("click",() =>{
    if (menuButtom) {
        aside.classList.remove('hidden')
        aside.classList.remove('hidden')
        main.classList.add('hidden')
    }
}
)