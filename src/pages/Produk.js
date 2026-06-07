import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import DeleteProduk from './DeleteProduk';

function Produk() {
  const [data, setData] = useState([]);
  const navigate = useNavigate();

  const fetchData = () => {
    axios.get('http://localhost:3000/api/produk')
      .then(res => {
        setData(res.data.data);
      })
      .catch(error => {
        console.log(error);
      });
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div>
      <Link to="/produk/add">Tambah</Link>
      <table border="1" cellPadding="10" cellSpacing="0" style={{ marginTop: '10px' }}>
        <thead>
          <tr>
            <th>#</th>
            <th>Produk</th>
            <th>Gambar</th>
            <th>Kategori</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={row.id_produk}>
              <td>{row.id_produk}</td>
              <td>{row.nama_produk}</td>
              <td>
                <img src={`http://localhost:3500/images/${row.gambar_produk}`} height="150" />
              </td>
              <td>{row.nama_kategori}</td>
              <td>
                <a onClick={() => navigate(`/produk/edit/${row.id_produk}`)} style={{ cursor: 'pointer', color: 'blue', marginRight: '10px' }}>Edit</a> | 
                <DeleteProduk id={row.id_produk} onDeleteSuccess={fetchData} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Produk;