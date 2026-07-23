
import { Pet } from "./pet";

const STORAGE_KEY = "pets";

// 保存
export function savePets(pets: Pet[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(pets));
}

// 読み込み
export function loadPets(): Pet[] {
    const data = localStorage.getItem(STORAGE_KEY);

    if (!data) {
        return [];
    }

    return JSON.parse(data);
}

