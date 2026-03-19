document.addEventListener("DOMContentLoaded", d => {
    let buttons = document.querySelectorAll(".buttons")
    buttons.forEach(e => {
        e.addEventListener("click", b => {
            let target = b.target
            console.log("hai cliccato sul bottone con id = ",target.id)
            if (target.id == "N2N") {
                fetch("http://localhost:3333/N2N")
            } else if (target.id == "12N"){
                fetch("http://localhost:3333/12N")
            } else if (target.id == "121"){
                fetch("http://localhost:3333/121")
            } else if (target.id == "DN2N"){
                fetch("http://localhost:3333/N2N",{method: 'DELETE'})
            } else if (target.id == "D12N"){
                fetch("http://localhost:3333/12N",{method: 'DELETE'})
            } else if (target.id == "D121"){
                fetch("http://localhost:3333/121",{method: 'DELETE'})
            }
        })
    });
})