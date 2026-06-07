import React from 'react';
import axios from 'axios';

function DeleteProduk({ id, onDeleteSuccess }) {
  const handleDelete = () => {
    if (window.confirm("Apakah anda yakin ingin menghapus data produk ini?")) {
      axios.get(`http://localhost:3000/api/produk/delete/${id}`)
        .then(res => {
          if (res.data.status) {
            alert("Berhasil menghapus data produk");
            onDeleteSuccess();
          } else {
            alert("Gagal menghapus data produk");
          }
        })
        .catch(err => {
          console.error(err);
          alert("Terjadi kesalahan saat menghapus data");
        });
    }
  };

  return (
    <button onClick={handleDelete} style={{ marginLeft: '10px', color: 'white', backgroundColor: 'red', border: 'none', padding: '5px 10px', cursor: 'pointer' }}>
      Hapus
    </button>
  );
}

export default DeleteProduk;