const produkList = [
    {
        nama:"Hoodie Pink Gemoy",
        harga:70000,
        gambar:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"
    },
    {
        nama:"Kaos Vintage Cute",
        harga:50000,
        gambar:"https://images.unsplash.com/photo-1503342217505-b0a15ec3261c"
    },
    {
        nama:"Jaket Denim Keren",
        harga:120000,
        gambar:"https://images.unsplash.com/photo-1523381210434-271e8be1f52b"
    }
];

let keranjang = [];

function tampilkanProduk(data){
    let el = document.getElementById("produk");
    el.innerHTML = "";

    data.forEach((p,i)=>{
        el.innerHTML += `
        <div class="card">
            <img src="${p.gambar}">
            <h3>${p.nama}</h3>
            <p class="harga">💸 Rp${p.harga} (Murah Banget!)</p>
            <button onclick="tambah(${i})">+ Keranjang</button>
        </div>`;
    });
}

function tambah(i){
    keranjang.push(produkList[i]);
    renderKeranjang();
}

function renderKeranjang(){
    let list = document.getElementById("keranjang");
    list.innerHTML = "";

    keranjang.forEach(item=>{
        list.innerHTML += `<li>${item.nama} - Rp${item.harga}</li>`;
    });
}

function cariProduk(){
    let key = document.getElementById("search").value.toLowerCase();
    let hasil = produkList.filter(p=>p.nama.toLowerCase().includes(key));
    tampilkanProduk(hasil);
}

function checkout(){
    let pesan = "Halo saya mau pesan:%0A";
    keranjang.forEach(item=>{
        pesan += `- ${item.nama} Rp${item.harga}%0A`;
    });

    window.open(`https://wa.me/6281243466284?text=${pesan}`);
}

tampilkanProduk(produkList);