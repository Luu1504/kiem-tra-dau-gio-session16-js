const rederList = [
    { id: 1, name: "Quét nhà", isCompleted: false },
    { id: 2, name: "Giặt quần áo", isCompleted: false },
];

const taskList = document.getElementById("taskList");
const taskInput = document.getElementById("taskInput");
const addButton = document.querySelector("button");

function addTask() {
    const tenCongViec = taskInput.value;
    
    if (tenCongViec === "") {
        return;
    }
    
    const congViecMoi = {
        id: rederList.length + 1,
        name: tenCongViec,
        isCompleted: false
    };
    
    rederList.push(congViecMoi);
    taskInput.value = "";
    renderList();
}

function renderList() {
    taskList.innerHTML = "";
    
    for (let i = 0; i < rederList.length; i++) {
        const li = document.createElement("li");
        li.textContent = rederList[i].name;
        taskList.appendChild(li);
    }
}

addButton.addEventListener("click", addTask);
renderList();
