
let students = [
    { id: 1, name: "Rahul", age: 20, course: "React JS" },
    { id: 2, name: "Aman", age: 21, course: "JavaScript" },
    { id: 3, name: "Priya", age: 19, course: "Python" },
    { id: 4, name: "Rohit", age: 22, course: "Node JS" },
    { id: 5, name: "Neha", age: 20, course: "HTML & CSS" },
    { id: 6, name: "Vikram", age: 23, course: "Java" },
    { id: 7, name: "Sneha", age: 21, course: "React JS" },
    { id: 8, name: "Karan", age: 19, course: "PHP" },
    { id: 9, name: "Anjali", age: 22, course: "Python" },
    { id: 10, name: "Deepak", age: 20, course: "Node JS" },
    { id: 11, name: "Pooja", age: 18, course: "JavaScript" },
    { id: 12, name: "Arjun", age: 23, course: "Java" }
];



let studentlist = document.getElementById("studentlist")
let searchinput = document.getElementById("searchinput")

let prevbtn = document.getElementById("prevbtn")
let nextbtn = document.getElementById("nextbtn")

let pagenumber = document.getElementById("pagenumber")


let currentpage = 1
let itemperpage = 5

let filterstudents = students

function displaystudents() {
    studentlist.innerHTML = ""

    let startIndex = (currentpage - 1) * itemperpage
    let endIndex = startIndex + itemperpage
    let currentstudents = filterstudents.slice(startIndex, endIndex)

    currentstudents.map((student) => {
        let div = document.createElement("div");
        div.innerHTML += `
        
        <h1>Id : ${student.id}</h1>
        <h1>Name : ${student.name}</h1>
        <h1>Age : ${student.age}</h1>
        <h1>Course : ${student.course}</h1>  

        `

        studentlist.appendChild(div)

    })

    studentlist.classList.add("studentlist")

    let totalpages = Math.ceil(filterstudents.length / itemperpage);
    prevbtn.disabled = currentpage === 1
    pagenumber.textContent = `Page ${currentpage} / ${totalpages}`
    nextbtn.disabled = currentpage === totalpages || totalpages == 1


}

nextbtn.addEventListener("click", () => {
    let totalpages = Math.ceil(filterstudents.length / itemperpage);
    if (currentpage < totalpages) {
        currentpage++
        displaystudents()
    }
})

prevbtn.addEventListener("click", () => {
    if (currentpage > 1) {
        currentpage--
        displaystudents()
    }
})

searchinput.addEventListener("input", () => {
    let searchvalue = searchinput.value.toLowerCase()
    filterstudents = students.filter((student) => {
        return student.name.toLowerCase().includes(searchvalue)
    })

    currentpage = 1
    displaystudents()
})

displaystudents()