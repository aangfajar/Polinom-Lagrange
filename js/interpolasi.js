document.getElementById("calculateButton").addEventListener("click", function () {
    // Mengambil data dari input form
    var x1 = parseFloat(document.getElementById("x1").value);
    var y1 = parseFloat(document.getElementById("y1").value);
    var x2 = parseFloat(document.getElementById("x2").value);
    var y2 = parseFloat(document.getElementById("y2").value);
    var xInterpolasi = parseFloat(document.getElementById("xInterpolasi").value);

    // Menghitung hasil interpolasi linier
    var yInterpolasi = y1 + ((xInterpolasi - x1) * (y2 - y1)) / (x2 - x1);

    // Menampilkan hasil kalkulasi pada output
    document.getElementById("result").innerHTML = "Hasil Interpolasi Linier: y = " + yInterpolasi.toFixed(2);

    // Menggambar grafik scatter plot dengan Chart.js
    var ctx = document.getElementById("chart").getContext("2d");
    var scatterChart = new Chart(ctx, {
        type: "scatter",
        data: {
            datasets: [
                {
                    label: "Data Input",
                    data: [
                        { x: x1, y: y1 },
                        { x: x2, y: y2 },
                    ],
                    backgroundColor: "blue",
                    pointBackgroundColor: "blue",
                    pointBorderColor: "blue",
                    showLine: false,
                },
                {
                    label: "Interpolasi Linier",
                    data: [
                        { x: x1, y: y1 },
                        { x: xInterpolasi, y: yInterpolasi },
                        { x: x2, y: y2 },
                    ],
                    backgroundColor: "red",
                    borderColor: "red",
                    pointBackgroundColor: "red",
                    pointBorderColor: "red",
                    showLine: true,
                    pointRadius: 6,
                    pointHoverRadius: 8,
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
            plugins: {},
        },
    });

    // Menghilangkan tombol "Hitung" setelah hasil muncul
    document.getElementById("calculateButton").style.visibility = "hidden";
    document.getElementById("retryButton").style.display = "inline-block";
});