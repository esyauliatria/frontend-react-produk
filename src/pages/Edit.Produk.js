import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function EditProduk() {
    // 1. Definisikan State untuk menampung data form dan kategori
    const [kategori, setKategori] = useState([]);
    const [nama, setNamaProduk] = useState("");
    const [kategoriId, setKategoriId] = useState("");
    const [gambarLama, setGambarlama] = useState("");
    const [gambar, setGambar] = useState(null); // Menampung file gambar baru jika di-upload

    // 2. Ambil parameter ID dari URL dan inisialisasi fungsi navigasi
    const { id } = useParams();
    const navigate = useNavigate();

    // 3. useEffect untuk mengambil data awal saat halaman di-load
    useEffect(() => {
        // A. Mengambil seluruh daftar kategori untuk dropdown <select>
        axios.get('http://localhost:3500/api/kategori')
            .then(res => res.data.status && setKategori(res.data.data.data))
            .catch(err => console.error("Gagal memuat kategori:", err));

        // B. Mengambil data spesifik produk berdasarkan ID untuk auto-populate form
        axios.get(`http://localhost:3500/api/produk/${id}`)
            .then(res => {
                if (res.data.status) {
                    const data = res.data.data[0];
                    setNamaProduk(data.nama_produk);
                    setKategoriId(data.kategori_id);
                    setGambarlama(data.gambar_produk);
                }
            })
            .catch(err => console.error("Gagal memuat data produk:", err));

    }, [id]); // Trigger ulang jika ID berubah

    // 4. Fungsi Handler saat Form di-submit (Update Data)
    const Submit = (e) => {
        e.preventDefault();

        // Menggunakan FormData karena terdapat proses pengiriman/upload file biner (gambar)
        const data = new FormData();
        data.append("nama_produk", nama);
        data.append("kategori_id", kategoriId);
        
        // Jika user memilih file gambar baru, masukkan ke dalam FormData
        if (gambar) {
            data.append("gambar_produk", gambar);
        }

        // Mengirimkan permintaan pembaruan dengan metode PATCH ke API Backend
        axios.patch(`http://localhost:3500/api/produk/update/${id}`, data)
            .then(res => {
                if (res.data.status) {
                    alert("Produk berhasil diperbarui");
                    navigate("/produk"); // Redirect kembali ke halaman daftar produk
                } else {
                    alert("Gagal memperbarui produk");
                }
            })
            .catch(err => {
                console.error("Error saat update:", err);
                alert("Terjadi kesalahan saat mengupdate");
            });
    };

    // 5. Render Tampilan Form UI
    return (
        <div>
            <h1>Edit Produk</h1>
            <form onSubmit={Submit}>
                {/* Input Nama Produk */}
                <label>Nama</label>
                <input 
                    type="text" 
                    value={nama} 
                    onChange={e => setNamaProduk(e.target.value)} 
                /> 
                <br />

                {/* Dropdown Pilihan Kategori */}
                <label>Kategori</label>
                <select value={kategoriId} onChange={e => setKategoriId(e.target.value)}>
                    <option value="">-- Pilih Kategori --</option>
                    {kategori.map(item => (
                        <option key={item.id_kategori} value={item.id_kategori}>
                            {item.nama_kategori}
                        </option>
                    ))}
                </select>
                <br />

                {/* Input Upload Gambar Baru */}
                <label>Gambar</label>
                <input 
                    type="file" 
                    onChange={e => setGambar(e.target.files[0])} 
                /> 
                <br />
                
                {/* Menampilkan Pratinjau (Preview) Gambar Lama jika ada di database */}
                {gambarLama && (
                    <div>
                        <img 
                            src={`http://localhost:3500/images/${gambarLama}`} 
                            height="100" 
                            alt="Pratinjau Gambar Lama" 
                        />
                    </div>
                )}
                
                {/* Tombol Aksi */}
                <button type="submit">Update</button>
            </form>
        </div>
    );
}

export default EditProduk;