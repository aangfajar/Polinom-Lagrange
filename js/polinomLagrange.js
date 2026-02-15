// Event listener untuk tombol hitung
document.querySelector('#calculateButton').addEventListener('click', () => {
    calculateLagrange(); // Fungsi untuk menghitung Polinom Lagrange
    drawChart(); // Fungsi untuk menggambar grafik

    // Sembunyikan tombol Hitung dan tampilkan tombol Coba Lagi
    document.querySelector('#calculateButton').style.display = 'none';
    document.querySelector('#retryButton').style.display = 'inline-block';
});

// Event listener untuk tombol Coba Lagi
document.querySelector('#retryButton').addEventListener('click', () => {
    // Reload halaman untuk mereset kalkulator
    location.reload();
});

// Fungsi untuk menghitung Polinom Lagrange
function calculateLagrange() { 
    const xValue = parseFloat(document.querySelector('#xValue').value);
    const xInputs = document.querySelectorAll('.x-input');
    const yInputs = document.querySelectorAll('.y-input');

    const x = Array.from(xInputs, input => parseFloat(input.value));
    const y = Array.from(yInputs, input => parseFloat(input.value));

    if (x.length !== y.length || x.length === 0) {
        alert('Jumlah nilai x dan y harus sama dan tidak boleh kosong!');
        return;
    }

    let result = 0;
    for (let i = 0; i < x.length; i++) {
        let term = y[i];    
        for (let j = 0; j < x.length; j++) {
            if (i !== j) {
                term *= (xValue - x[j]) / (x[i] - x[j]);
            }
        }
        result += term;
    }

    document.querySelector('#result').innerText = `Hasil Interpolasi: y(${xValue}) = ${result.toFixed(6)}`;
}

// Fungsi untuk menggambar grafik menggunakan Chart.js
function drawChart() {
    const xInputs = document.querySelectorAll('.x-input');
    const fInputs = document.querySelectorAll('.y-input');
    const xValue = parseFloat(document.querySelector('#xValue').value);

    const x = Array.from(xInputs, input => parseFloat(input.value));
    const y = Array.from(fInputs, input => parseFloat(input.value));

    if (x.length !== y.length || x.length === 0) {
        return;
    }

    // Menghitung hasil interpolasi untuk xValue
    let yValue = 0;
    for (let i = 0; i < x.length; i++) {
        let term = y[i];
        for (let j = 0; j < x.length; j++) {
            if (i !== j) {
                term *= (xValue - x[j]) / (x[i] - x[j]);
            }
        }
        yValue += term;
    }

    // Membuat data untuk kurva interpolasi
    const interpolatedPoints = [];
    const minX = Math.min(...x);
    const maxX = Math.max(...x);
    const step = (maxX - minX) / 100;

    for (let xi = minX; xi <= maxX; xi += step) {
        let yi = 0;
        for (let i = 0; i < x.length; i++) {
            let term = y[i];
            for (let j = 0; j < x.length; j++) {
                if (i !== j) {
                    term *= (xi - x[j]) / (x[i] - x[j]);
                }
            }
            yi += term;
        }
        interpolatedPoints.push({ x: xi, y: yi });
    }

    // Menggambar grafik menggunakan Chart.js
    const ctx = document.getElementById('chart').getContext('2d');
    new Chart(ctx, {
        type: 'scatter',
        data: {
            datasets: [
                {
                    label: 'Dataset',
                    data: x.map((xi, i) => ({ x: xi, y: y[i] })), // Titik dataset
                    backgroundColor: 'blue',
                    pointRadius: 5,
                },
                {
                    label: 'Kurva Interpolasi',
                    data: interpolatedPoints, // Kurva interpolasi
                    borderColor: 'red',
                    showLine: true,
                    fill: false,
                    pointRadius: 0, // Tidak menampilkan titik pada kurva
                },
                {
                    label: `Hasil Interpolasi (x = ${xValue})`,
                    data: [{ x: xValue, y: yValue }], // Titik hasil interpolasi
                    backgroundColor: 'green',
                    pointRadius: 8,
                },
            ],
        },
        options: {
            scales: {
                x: {
                    beginAtZero: false,
                },
                y: {
                    beginAtZero: false,
                },
            },
        },
    });
}

// Fungsi untuk menambahkan input dataset baru
document.querySelector('#addDatasetButton').addEventListener('click', () => {
    const container = document.querySelector('#datasetContainer');
    const index = container.children.length;

    const newInput = `
        <div class="row mb-2 dataset-row">
            <div class="col-auto">
                <label class="form-label">X${index}</label>
            </div>
            <div class="col">
                <input type="text" class="form-control x-input" placeholder="Nilai X${index}">
            </div>
            <div class="col-auto">
                <label class="form-label">Y${index}</label>
            </div>
            <div class="col">
                <input type="text" class="form-control y-input" placeholder="Nilai Y${index}">
            </div>
        </div>
    `;
    container.insertAdjacentHTML('beforeend', newInput);
});

// Fungsi untuk menghapus dataset terakhir
document.querySelector('#removeDatasetButton').addEventListener('click', () => {
    const container = document.querySelector('#datasetContainer');
    const rows = container.querySelectorAll('.dataset-row');

    if (rows.length > 1) {
        rows[rows.length - 1].remove(); // Hapus baris terakhir
    } else {
        alert('Minimal harus ada satu dataset!');
    }
});









