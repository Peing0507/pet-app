import { Pet } from "./pet.js";
import { savePets, loadPets } from "./storage.js";

const nameInput = document.getElementById("name") as HTMLInputElement;
const typeInput = document.getElementById("type") as HTMLSelectElement;
const ageInput = document.getElementById("age") as HTMLInputElement;
const weightInput = document.getElementById("weight") as HTMLInputElement;
const memoInput = document.getElementById("memo") as HTMLTextAreaElement;

const addBtn = document.getElementById("addBtn") as HTMLButtonElement;
const searchInput = document.getElementById("search") as HTMLInputElement;
const petList = document.getElementById("petList") as HTMLDivElement;

let pets: Pet[] = loadPets();
let editId: number | null = null;

// 入力欄を初期化
function clearForm(): void {
    nameInput.value = "";
    typeInput.value = "";
    ageInput.value = "";
    weightInput.value = "";
    memoInput.value = "";
    editId = null;
    addBtn.textContent = "登録";
}

// ペット一覧を表示
function displayPets(list: Pet[]): void {

    petList.innerHTML = "";

    if (list.length === 0) {
        petList.innerHTML = "<p>登録されているペットはいません。</p>";
        return;
    }

    list.forEach((pet) => {

        const card = document.createElement("div");
        card.className = "pet-card";

        card.innerHTML = `
            <h3>${pet.name}</h3>
            <p><strong>種類：</strong>${pet.type}</p>
            <p><strong>年齢：</strong>${pet.age}歳</p>
            <p><strong>体重：</strong>${pet.weight}kg</p>
            <p><strong>メモ：</strong>${pet.memo}</p>

            <div class="button-area">
                <button class="edit-btn" data-id="${pet.id}">編集</button>
                <button class="delete-btn" data-id="${pet.id}">削除</button>
            </div>
        `;

        petList.appendChild(card);

    });

    // 削除
    document.querySelectorAll(".delete-btn").forEach(button => {

        button.addEventListener("click", () => {

            const id = Number(
                (button as HTMLButtonElement).dataset.id
            );

            pets = pets.filter(pet => pet.id !== id);

            savePets(pets);

            displayPets(pets);

        });

    });

    // 編集
    document.querySelectorAll(".edit-btn").forEach(button => {

        button.addEventListener("click", () => {

            const id = Number(
                (button as HTMLButtonElement).dataset.id
            );

            const pet = pets.find(p => p.id === id);

            if (!pet) return;

            editId = id;

            nameInput.value = pet.name;
            typeInput.value = pet.type;
            ageInput.value = pet.age.toString();
            weightInput.value = pet.weight.toString();
            memoInput.value = pet.memo;

            addBtn.textContent = "更新";

        });

    });

}

// 登録・更新
addBtn.addEventListener("click", () => {

    if (
        nameInput.value === "" ||
        typeInput.value === "" ||
        ageInput.value === "" ||
        weightInput.value === ""
    ) {
        alert("入力されていない項目があります。");
        return;
    }

    if (editId !== null) {

        const pet = pets.find(p => p.id === editId);

        if (pet) {

            pet.name = nameInput.value;
            pet.type = typeInput.value;
            pet.age = Number(ageInput.value);
            pet.weight = Number(weightInput.value);
            pet.memo = memoInput.value;

        }

    } else {

        const pet: Pet = {
            id: Date.now(),
            name: nameInput.value,
            type: typeInput.value,
            age: Number(ageInput.value),
            weight: Number(weightInput.value),
            memo: memoInput.value
        };

        pets.push(pet);

    }

    savePets(pets);

    displayPets(pets);

    clearForm();

});

// 検索
searchInput.addEventListener("input", () => {

    const keyword = searchInput.value.toLowerCase();

    const result = pets.filter(pet =>
        pet.name.toLowerCase().includes(keyword)
    );

    displayPets(result);

});

// 初期表示
displayPets(pets);