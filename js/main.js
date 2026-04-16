function previewFamilyStory() {
    const preview = document.getElementById('familyStoryPreview');
    if (!preview) return;
    preview.classList.remove('d-none');
}

// Здесь можно дальше развивать:
// - подставлять имя ребёнка
// - учитывать выбранные роли
// - менять текст сказки по теме
function previewFamilyStory() {
    const preview = document.getElementById('familyStoryPreview');
    if (!preview) return;
    preview.classList.remove('d-none');
}

/* === МНОГОШАГОВЫЙ МАСТЕР === */

let current = 0;
const pages = document.querySelectorAll(".wizard-page");
const steps = document.querySelectorAll(".step");

function showPage(i) {
    pages.forEach(p => p.classList.remove("active"));
    steps.forEach(s => s.classList.remove("active"));
    pages[i].classList.add("active");
    steps[i].classList.add("active");
}

document.querySelectorAll(".btn-next").forEach(btn => {
    btn.onclick = () => {
        current++;
        showPage(current);
    };
});

document.querySelectorAll(".btn-prev").forEach(btn => {
    btn.onclick = () => {
        current--;
        showPage(current);
    };
});

// Выбор жанра
document.querySelectorAll(".genre-item").forEach(item => {
    item.onclick = () => {
        document.querySelectorAll(".genre-item").forEach(i => i.classList.remove("selected"));
        item.classList.add("selected");
    };
});

// Калькулятор
function calcPrice() {
    const p = +document.getElementById("pages").value;
    const edition = document.getElementById("edition").value;

    let cost = 500;
    cost += p * (edition === "color" ? 25 : 15);

    document.getElementById("price").innerText = cost.toLocaleString() + " ₽";
}

document.getElementById("pages").oninput = calcPrice;
document.getElementById("edition").onchange = calcPrice;
calcPrice();
// === ПРЕВЬЮ ФАЙЛОВ ===
const fileInput = document.getElementById("fileInput");
const previewContainer = document.getElementById("previewContainer");

if (fileInput) {
    fileInput.addEventListener("change", function () {
        previewContainer.innerHTML = "";

        [...this.files].forEach(file => {
            const item = document.createElement("div");
            item.classList.add("preview-item");

            // Проверка размера
            if (file.size > 10 * 1024 * 1024) {
                item.classList.add("error");
            } else {
                item.classList.add("success");
            }

            // Превью изображения
            if (file.type.startsWith("image/")) {
                const img = document.createElement("img");
                img.src = URL.createObjectURL(file);
                item.appendChild(img);
            } else {
                // Иконка для PDF/DOCX
                const placeholder = document.createElement("div");
                placeholder.style.padding = "20px";
                placeholder.innerHTML = "📄";
                placeholder.style.fontSize = "40px";
                placeholder.style.textAlign = "center";
                item.appendChild(placeholder);
            }

            // Кнопка удаления
            const removeBtn = document.createElement("div");
            removeBtn.classList.add("remove-btn");
            removeBtn.innerHTML = "×";

            removeBtn.onclick = () => item.remove();

            item.appendChild(removeBtn);
            previewContainer.appendChild(item);
        });
    });
}
