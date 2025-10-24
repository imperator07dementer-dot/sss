let mevalar = ["olma", "banan", "anor", "behi"]

alert("Boshlang'ich Arry uzunligi: 4")

let tasdiq = confirm("sizning arriyngizdan malumotlarni olib tashlamoqchimiz")

if (tasdiq) {

    mevalar.pop("behi")

    alert("Arriy uzunligi" + mevalar.length)


    console.log(mevalar)



}

