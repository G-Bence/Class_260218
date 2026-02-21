import type Ticket from "./Ticket.ts";
import Order from "./orders.ts";

const userName = document.getElementById("userName") as HTMLInputElement;
const experienceType = document.getElementById("experienceType") as HTMLSelectElement;
const experienceAmount = document.getElementById("experienceAmount") as HTMLInputElement;
const form = document.getElementById("userForm") as HTMLFormElement;
const alertBox = document.getElementById("alertBox") as HTMLDivElement;
const alertMessage = document.getElementById("alertMessage") as HTMLSpanElement;
const closeAlertBtn = document.getElementById("closeAlertBtn") as HTMLButtonElement;
const experienceTBody = document.getElementById("experienceTBody") as HTMLTableSectionElement;


let experienceList: Ticket[] = [];
let orderedExperience: Order[] = [];
//let totalPrice: number = 0;

await fetchExperience();
optionCreator();

async function fetchExperience() {
    try {
        experienceList = await fetch("./public/tickets.json").then(response => response.json()) as Ticket[];
        console.log(experienceList);
    }
    catch (error) {
        if (error instanceof Error) {
            alertMessage.textContent = error.message;
            alertBox.classList.remove("d-none");
        }
    }
}

function optionCreator() {
    experienceList.forEach((experience: Ticket, index: number) => {
        console.log(experience);
        const option = document.createElement("option");
        option.value = String(index);
        option.textContent = experience.name;
        experienceType.appendChild(option);
    });
}



experienceType.addEventListener("change", () => {
    const selectedIndex = experienceType.selectedIndex;
    experienceAmount.max = String(experienceList[selectedIndex].max);
    experienceAmount.value = "0";
});

experienceAmount.addEventListener("input", () => {
    const selectedIndex = experienceType.selectedIndex;
    if(parseInt(experienceAmount.value) > experienceList[selectedIndex].max) {
        experienceAmount.value = experienceList[selectedIndex].max.toString();
    }
    if(parseInt(experienceAmount.value) < 0) {
        experienceAmount.value = "0";
    }
});



form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const newOrder = new Order(
        userName.value,
        experienceType.options[experienceType.selectedIndex].text,
        experienceList[experienceType.selectedIndex].price,
        parseInt(experienceAmount.value)
    );

    orderedExperience.push(newOrder);
    //totalPrice += (newOrder.price * newOrder.quantity);
    console.log(orderedExperience);

    createList(orderedExperience);
});

closeAlertBtn.addEventListener("click", () => { alertBox.classList.add("d-none"); })



function createList(list: Order[]) {
    experienceTBody.innerHTML = "";

    list.forEach((order) => {
        const row = document.createElement("tr");
        const nameCell = document.createElement("td");
        const experienceCell = document.createElement("td");
        const priceCell = document.createElement("td");

        nameCell.textContent = order.Uname;
        experienceCell.textContent = `${order.Ename} (${order.quantity} db)`;
        priceCell.textContent = (order.price * order.quantity).toString() + " Ft";

        row.appendChild(nameCell);
        row.appendChild(experienceCell);
        row.appendChild(priceCell);

        experienceTBody.appendChild(row);
    });

    const totalPricerow = document.createElement("tr");
    const emptyCell = document.createElement("td");
    emptyCell.colSpan = 2;
    totalPricerow.appendChild(emptyCell);

    const totalCell = document.createElement("td");
    totalCell.style.fontWeight = "bold"; 
    totalCell.textContent = `Total price: ${Order.getTotalPrice(orderedExperience)} Ft`;
    totalPricerow.appendChild(totalCell);

    experienceTBody.appendChild(totalPricerow);
}