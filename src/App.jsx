import React, { useState } from "react";
import JobList from "./components/JobList";

function App() {
  const [applications, setApplications] = useState({});

  const jobsData = [
    {
      id: 1,
      title: "Human Resources Staff",
      qualifications: [
        "Pendidikan minimal D3/S1 semua jurusan (diutamakan Logistik/Transportasi/Manajemen",
        "Mampu mengoperasikan microsoft office",
        "Terbiasa bekerja shift",
        "Pengalaman minimal 1 tahun di operasional transportasi",
      ],
      jobDesc: [
        "Mengatur dan monitoring jadwal perjalanan armada",
        "Memantau pergerakan armada melalui GPS Tracking",
        "Berkomunikasi dengan pelanggan terkait pengiriman/penjemputan",
        "Melakukan input data dan laporan mingguan",
      ],
    },
    {
      id: 2,
      title: "Driver",
      qualifications: [
        "Pendidikan minimal SMA/K sederajat",
        "Memiliki SIM B1 Umum/B2 Umum yang masih berlaku",
        "Menguasai rute pulau jawa",
        "Diutamakan memiliki pengalaman sebagai pengemudi minimal 2 tahun",
      ],
      jobDesc: [
        "Mengoperasikan kendaraan sesuai SOP",
        "Melakukan pengiriman/penjemputan sesuai jadwal",
        "Melakukan pemeriksaan dasar kondisi kendaraan sebelum beroperasi",
        "Merawat kondisi dan kelengkapan kendaraan",
      ],
    },
    {
      id: 3,
      title: "Customer Service Representative",
      qualifications: [
        "Pendidikan minimal D3/S1 semua jurusan",
        "Memiliki kemampuan komunikasi verbal yang baik",
        "Mahir menggunakan komputer dan jaringan CRM",
        "Pengalaman di bidang sales, call center, customer service minimal 1 tahun",
      ],
      jobDesc: [
        "Menerima dan menanggapi pertanyaan pelanggan melalui telepon, email, chat atau media sosial",
        "Memberikan informasi kepada pelanggan terkait layanan, jadwal, dan tarif",
        "Membantu proses pemesanan",
        "Memberikan feedback dari pelanggan kepada tim operasional",
      ],
    },
    {
      id: 4,
      title: "Staff Administrasi Logistik",
      qualifications: [
        "Pendidikan minimal D3/S1 Administrasi Perkantoran, Manajemen, Logistik",
        "Mahir menggunakan microsoft excel terutama ERP",
        "Memiliki pengalaman sebagai admin minimal 1 tahun",
        "Komunikatif dan disiplin",
      ],
      jobDesc: [
        "Memproses dokumen pengiriman (Surat Jalan. Delivery Order, Invoice, dll)",
        "Melakukan input data terkait pengiriman/penjemputan",
        "Monitoring status dokumen",
        "Melakukan pengarsipan dokumen secara rapi dan teratur",
      ],
    },
    {
      id: 5,
      title: "Mekanik",
      qualifications: [
        "Pendidikan minimal SMK jurusan otomotif atau memiliki pengalaman miminal 1 tahun",
        "Memiliki sertifikasi kelistrikan",
        "Terbiasa bekerja dalam shift",
        "Memahami mekanisme kendaraan eropa",
      ],
      jobDesc: [
        "Mampu memberikan diagnosa terkait kerusakan",
        "Melakukan perbaikan ringan hingga berat",
        "Mengelola kelaikan kendaraan dan penggantian suku cadang",
        "Melakukan pencatatan riwayat perbaikan setian kendaraan",
      ],
    },
  ];

  const handleReset = () => {
    setApplications({});
  };

  return (
    <div className="app-container">
      <div className="header">
        <div>
          <h1 className="title">Siba Surya</h1>
          <p className="subtitle">
            <em>Silahkan melamar sesuai keahlian anda</em>
          </p>
        </div>
        <button onClick={handleReset} className="reset-btn">
          Reset Semua
        </button>
      </div>

      <JobList
        jobs={jobsData}
        applications={applications}
        setApplications={setApplications}
      />
    </div>
  );
}

export default App;
