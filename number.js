const apel = 5000
const beliApel = 3
const pisang = 10000
const beliPisang = 2
const diskon = 0.1;

const hargaAWal = apel * beliApel + pisang * beliPisang 
const hargaDiskon = hargaAWal - hargaAWal * diskon
console.log(hargaDiskon);