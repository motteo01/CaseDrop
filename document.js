const skins = [
    {
        name: "AWP | Dragon Lore",
        image: "i (1).webp"
    },
    {
        name: "AK-47 | Asiimov",
        image: "6109228bf448bc0066d9b99a0e16b54c.png"
    },
    {
        name: "M4A4 | Howl",
        image: "m4.jpeg"
    },
    {
        name: "Нож-бабочка | Градиент",
        image: "babochka.jpeg"
    }
];

const spinBtn = document.getElementById("spin-btn");
const skinName = document.getElementById("skin-name");
const skinImg = document.getElementById("skin-img");

spinBtn.addEventListener("click", () => {
    // Блокируем кнопку, чтобы не нажимали во время прокрутки
    spinBtn.disabled = true;
    skinImg.style.display = "block";
    skinImg.classList.remove("win-animation");

    let count = 0;
    const totalSpins = 20; // Сколько раз мелькнут скины

    const interval = setInterval(() => {
        // Показываем случайный скин во время вращения
        const tempSkin = skins[Math.floor(Math.random() * skins.length)];
        skinName.textContent = tempSkin.name;
        skinImg.src = tempSkin.image;
        count++;

        // Когда прокрутка закончилась — фиксируем финальный скин
        if (count >= totalSpins) {
            clearInterval(interval);
            const finalSkin = skins[Math.floor(Math.random() * skins.length)];
            skinName.textContent = finalSkin.name;
            skinImg.src = finalSkin.image;

            // Запускаем анимацию выпадения и возвращаем кнопку
            skinImg.classList.add("win-animation");
            spinBtn.disabled = false;
        }
    }, 80); // Скорость смены картинок (80 мс)
});