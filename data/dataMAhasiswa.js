let mahasiswa = [
    {
        id: 1,
        nama: "Aditya Dwi Pratama",
        nim: "202451135",
        jurusan: "Teknik Informatika"
    },
    {
        id: 2,
        nama: "Setyo Kimaq",
        nim: "202451136",
        jurusan: "Teknik Industri"
    }
]

let nextId = 3
module.exports = {mahasiswa, getNextId: () => nextId++ }