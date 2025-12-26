// let display = document.getElementById("display");

// function append(value) {
//     display.value += value;
// }

// function clearDisplay() {
//     display.value = "";
// }

// function calculate() {
//     try {
//         display.value = eval(display.value);
//     } catch {
//         display.value = "Error";
//     }
// }
let display = document.getElementById("display");

function append(value) {
    // Hilangkan titik dulu
    let raw = display.value.replace(/\./g, "");
    
    // Tambahkan angka/operator
    raw += value;

    // Kalau isinya angka, format ribuan
    if (!isNaN(raw)) {
        display.value = Number(raw).toLocaleString("id-ID");
    } else {
        display.value = raw;
    }
}

function clearDisplay() {
    display.value = "";
}

function calculate() {
    try {
        // Hapus titik sebelum dihitung
        let result = eval(display.value.replace(/\./g, ""));
        display.value = Number(result).toLocaleString("id-ID");
    } catch {
        display.value = "Error";
    }
}
