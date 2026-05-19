function faktorialHesabla() {
    let input = document.getElementById("faktorial-input").value;
    let paraqraf = document.getElementById("faktorial-netice");
    let eded = Number(input);
    let hasil = 1;
    for (let i = 1; i <= eded; i++) {
        hasil = hasil * i;
    }
    paraqraf.innerHTML = "Netice: " + hasil;
    console.log("Faktorial neticesi: " + hasil);
}