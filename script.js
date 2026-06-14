
function scrAndsec() {
    document.querySelectorAll("section").forEach(section => {
        if (section.getBoundingClientRect().top > -100 && section.getBoundingClientRect().bottom < innerHeight + 200) {
            section.style.transform = "translateY(0px)"
            section.style.transform = "translateX(0px)"
            section.style.opacity = "1"
            document.querySelectorAll("header ul li a").forEach(a => {
                a.style.textDecoration = "none"
            })

            document.getElementsByClassName(section.id)[0].style.textDecoration = "underline"
        }
    })
}
onscroll = scrAndsec
scrAndsec()