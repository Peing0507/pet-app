const STORAGE_KEY = "pets";
// 保存
export function savePets(pets) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(pets));
}
// 読み込み
export function loadPets() {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) {
        return [];
    }
    return JSON.parse(data);
}
