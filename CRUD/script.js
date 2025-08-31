let Students = [];
let flag = "add";
let foundId;
let m = -1;
let rem = 9;

async function getNews() {
    const preData = await fetch("https://studentapi-m7a7.onrender.com/student/all");
    const Data = await preData.json();
    console.log(Data);
    Students = Data.students;
    let total = Students.length;
    // let a = Math.floor(total / 10);
    // let b = (total % 10);
    // let j = 0;
    createCard(9);
}
getNews();


function createCard(rem) {
    for (i = 0; i <rem; i++) {
        m++;
        let contain = document.querySelector(".container")
        let divCreator = document.createElement("div");
        divCreator.className = "card";
        contain.appendChild(divCreator);
        let name = document.createElement("div");
        name.className = "name";
        divCreator.appendChild(name);
        let user = document.createElement("img");
        user.src = "https://cdn-icons-png.flaticon.com/512/9187/9187604.png";
        user.style.width = "50px";
        name.appendChild(user);
        let newSpan = document.createElement("span");
        newSpan.className = "name";
        newSpan.textContent = Students[m].studentName;
        name.appendChild(newSpan)

        let info = document.createElement("div");
        info.className = "info";
        info.innerHTML = `<span class="left" >College-${Students[m].college}</span>
        <span class="right">${Students[m].year}</span>
        <span class="left"><br>SapId-${Students[m].sapid} </span>
        <span class="right"><br>CGPA-${Students[m].cgpa}</span>
        <span class="left"><br><br>Phone-No-${Students[m].phone}</span>
        <span class="right"><br><br>Batch-${Students[m].batch}</span>
        <span class="left"><br><br><br>Address- ${Students[m].address}</span>`
        divCreator.appendChild(info);

        let buttons = document.createElement("div");
        buttons.className = "buttons";
        let b1 = document.createElement("button");
        b1.className = "b1";
        b1.dataset.hiddenId = Students[m]._id;

        b1.innerText = "Update"
        let b2 = document.createElement("button");
        b2.className = "b2";
        b2.innerText = "Delete";
        b2.dataset.hiddenId = Students[m]._id;
        buttons.appendChild(b1);
        buttons.appendChild(b2);
        divCreator.appendChild(buttons);
        console.log(m);
        



    }
    let nextCont = document.createElement("div");
    nextCont.className = "nextCont";
    let next = document.createElement("button");
    next.className = "Next"
    next.textContent = "Next";
    nextCont.appendChild(next);
    document.querySelector(".container").appendChild(nextCont);
    let total = Students.length;
    document.querySelector(".Next").addEventListener("click", function () {

        rem = 9;
        const DelCard = document.querySelectorAll(".card");
        DelCard.forEach(el => {
            el.remove();
        });
        nextCont.remove();
        if (total - rem >= 0) {

            createCard(rem)
            total = total - rem;
        }
        else
            createCard(total)
    })
}





const Darkener = document.querySelector(".Darkener");
const addNew = document.querySelector(".addNew");
const add = document.querySelector(".add");



add.addEventListener("click", loadScreen)
function loadScreen() {
    addNew.style.visibility = "visible";
    Darkener.style.visibility = "visible";
}
const confirm = document.querySelector(".Confirm")
confirm.addEventListener("click", () => {
    if (flag == "add")
        addNewStudent();
    else
        updateStudent();
}




)
async function addNewStudent() {


    let newStudent = {
        studentName: document.getElementById("StuName").value,
        college: document.getElementById("StuCollege").value,
        sapid: document.getElementById("StuId").value,
        year: document.getElementById("StuYear").value,
        cgpa: document.getElementById("StuCg").value,
        phone: document.getElementById("StuPhone").value,
        batch: document.getElementById("StuBatch").value,
        address: document.getElementById("StuAddress").value,
    };


    const post = await fetch("https://studentapi-m7a7.onrender.com/student/add", {
        method: `POST`,
        body: JSON.stringify(newStudent),
        headers: {
            'Content-type': 'application/json; charset=UTF-8',
        },

    });
    const Data2 = await post.json();
    console.log(Data2);
    const DelCard = document.querySelectorAll(".card");
    DelCard.forEach(el => {
        el.remove();
    });
    getNews();
    addNew.style.visibility = "hidden";
    Darkener.style.visibility = "hidden";
    clearInputs();
}
document.querySelector(".container").addEventListener("click", function (e) {
    console.log("clicked");
    console.log(e);

    console.log(e.target.dataset.hiddenId);
    if (e.target.className === "b1") {
        flag = "update"
        setUpdate(e.target.dataset.hiddenId);

    }
    else if (e.target.className === "b2") {


        deleteStudent(e.target.dataset.hiddenId);
    }
})

function setUpdate(hiddenId) {
    addNew.style.visibility = "visible";
    Darkener.style.visibility = "visible";
    const found = Students.find(el => el._id == hiddenId);
    console.log(found);
    foundId = found._id;
    document.getElementById("StuName").value = found.studentName;
    document.getElementById("StuCollege").value = found.college;
    document.getElementById("StuId").value = found.sapid;
    document.getElementById("StuYear").value = found.year;
    document.getElementById("StuCg").value = found.cgpa;
    document.getElementById("StuPhone").value = found.phone;
    document.getElementById("StuBatch").value = found.batch;
    document.getElementById("StuAddress").value = found.address;
}

async function updateStudent() {

    let newStudent = {
        studentName: document.getElementById("StuName").value,
        college: document.getElementById("StuCollege").value,
        sapid: document.getElementById("StuId").value,
        year: document.getElementById("StuYear").value,
        cgpa: document.getElementById("StuCg").value,
        phone: document.getElementById("StuPhone").value,
        batch: document.getElementById("StuBatch").value,
        address: document.getElementById("StuAddress").value,
    };
    const put = await fetch(`https://studentapi-m7a7.onrender.com/student/update/${foundId}`, {
        method: `PUT`,
        body: JSON.stringify(newStudent),
        headers: {
            'Content-type': 'application/json; charset=UTF-8',
        },

    });
    const Data2 = await put.json();
    console.log(Data2);
    const DelCard = document.querySelectorAll(".card");
    DelCard.forEach(el => {
        el.remove();
    });
    getNews();
    addNew.style.visibility = "hidden";
    Darkener.style.visibility = "hidden";
    flag = "add";
    clearInputs();
}
function clearInputs() {
    document.querySelectorAll("input").forEach(el => {
        el.value = ""
    })
}
async function deleteStudent(hiddenId) {
    console.log("hi");

    const found = Students.find(el => el._id == hiddenId);
    console.log(found);
    foundId = found._id;
    await fetch(`https://studentapi-m7a7.onrender.com/student/delete/${foundId}`, {
        method: `DELETE`,
    });
    const DelCard = document.querySelectorAll(".card");
    DelCard.forEach(el => {
        el.remove();
    });
    getNews();
}

