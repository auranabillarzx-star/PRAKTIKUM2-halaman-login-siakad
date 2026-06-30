var formLogin = document.getElementById("formLogin");

if (formLogin !== null) {
  formLogin.addEventListener("submit", function (event) {
    event.preventDefault();

    var nim = document.getElementById("inputNim").value;
    var password = document.getElementById("inputPassword").value;

    var pesanError = document.getElementById("pesanError");

    var nimBenar = "250212015";
    var passwordBenar = "123456789";

    if (nim === nimBenar && password === passwordBenar) {
      window.location.href = "dashboard.html";
    } else {
      pesanError.classList.remove("d-none");
    }
  });
}

var elemenTabel = document.getElementById("isiTabel");

if (elemenTabel !== null) {
  var dataJadwal = [
    {
      matakuliah: "Pemrograman Web",
      waktu: "08.00 - 09.40",
      ruang: "Lab Komputer A",
      status: "berlangsung",
    },
    {
      matakuliah: "Basis Data",
      waktu: "10.00 - 11.40",
      ruang: "R. 201",
      status: "akan-datang",
    },
    {
      matakuliah: "Jaringan Komputer",
      waktu: "13.00 - 14.40",
      ruang: "R. 305",
      status: "akan-datang",
    },
  ];

  var isiBaris = "";

  for (var i = 0; i < dataJadwal.length; i++) {
    var jadwalIni = dataJadwal[i];
    var badgeStatus = "";

    if (jadwalIni.status === "berlangsung") {
      badgeStatus = '<span class="badge bg-success">Berlangsung</span>';
    } else {
      badgeStatus = '<span class="badge bg-secondary">Akan Datang</span>';
    }

    isiBaris += "<tr>";
    isiBaris += "<td>" + (i + 1) + "</td>";
    isiBaris += "<td>" + jadwalIni.matakuliah + "</td>";
    isiBaris += "<td>" + jadwalIni.waktu + "</td>";
    isiBaris += "<td>" + jadwalIni.ruang + "</td>";
    isiBaris += "<td>" + badgeStatus + "</td>";
    isiBaris += "</tr>";
  }

  elemenTabel.innerHTML = isiBaris;
}
//animasi //

function animasi(id, target, simbol) {
  var angka = 0;
  var tampil = document.getElementById(id);

  var jalan = setInterval(function () {
    angka++; //angka++ → menambah angka satu per satu.//
    tampil.innerHTML = angka + simbol;

    if (angka >= target) {
      clearInterval(jalan); //clearInterval() → menghentikan pengulangan saat angka sudah sampai target.//
    }
  }, 50);
}

animasi("totalSks", 20, "");
animasi("persenHadir", 85, "%");

var ipk = 0;

var jalanIpk = setInterval(function () {
  ipk += 0.25;
  document.getElementById("nilaiIpk").innerHTML = ipk.toFixed(2);

  if (ipk >= 3.75) {
    clearInterval(jalanIpk);
  }
}, 50);

////
var elemenMatkul = document.getElementById("tabelMatkul");

if (elemenMatkul !== null) {
  var dataMatkul = [
    {
      kode: "IF201",
      nama: "Pemrograman Web",
      sks: 3,
      status: "proses",
      dosen: "Dr. Ahmad Fauzi, M.Kom",
      hari: "Senin",
      jam: "08.00 - 10.30",
    },
    {
      kode: "IF202",
      nama: "Basis Data",
      sks: 3,
      status: "proses",
      dosen: "Ir. Siti Rahayu, M.T",
      hari: "Selasa",
      jam: "10.00 - 12.30",
    },
    {
      kode: "IF101",
      nama: "Algoritma & Pemrograman",
      sks: 4,
      status: "lulus",
      dosen: "Budi Santoso, S.Kom, M.Cs",
      hari: "-",
      jam: "-",
    },
    {
      kode: "IF102",
      nama: "Matematika Diskrit",
      sks: 3,
      status: "lulus",
      dosen: "Prof. Dewi Kartika, Ph.D",
      hari: "-",
      jam: "-",
    },
  ];

  function tampilkanTabel(filter) {
    var baris = "";

    for (var i = 0; i < dataMatkul.length; i++) {
      var mk = dataMatkul[i];

      if (filter === "semua" || mk.status === filter) {
        var badge = "";
        if (mk.status === "lulus") {
          badge = '<span class="badge bg-success">Lulus</span>';
        } else {
          badge = '<span class="badge bg-primary">Sedang Diambil</span>';
        }

        baris += "<tr>";
        baris += "<td>" + mk.kode + "</td>";
        baris += "<td>" + mk.nama + "</td>";
        baris += '<td class="text-center">' + mk.sks + "</td>";
        baris += "<td>" + badge + "</td>";
        baris +=
          '<td><button class="btn btn-info btn-sm" onclick="bukaModal(' +
          i +
          ')">Detail</button></td>';
        baris += "</tr>";
      }
    }

    elemenMatkul.innerHTML = baris;
  }

  window.bukaModal = function (indeks) {
    var mk = dataMatkul[indeks];
    document.getElementById("judulModal").innerHTML = mk.nama;

    var kontenModal = '<table class="table table-sm">';
    kontenModal += "<tr><th>Kode MK</th><td>" + mk.kode + "</td></tr>";
    kontenModal += "<tr><th>SKS</th><td>" + mk.sks + " SKS</td></tr>";
    kontenModal += "<tr><th>Dosen</th><td>" + mk.dosen + "</td></tr>";
    kontenModal += "<tr><th>Hari</th><td>" + mk.hari + "</td></tr>";
    kontenModal += "<tr><th>Jam</th><td>" + mk.jam + "</td></tr>";
    kontenModal += "</table>";

    document.getElementById("isiModal").innerHTML = kontenModal;

    var modal = new bootstrap.Modal(document.getElementById("modalDetail"));
    modal.show();
  };

  var tombolFilter = document.querySelectorAll("#grupFilter button");

  for (var j = 0; j < tombolFilter.length; j++) {
    tombolFilter[j].addEventListener("click", function () {
      var nilaiFilter = this.getAttribute("data-filter");
      tampilkanTabel(nilaiFilter);
    });
  }

  tampilkanTabel("semua");
}
//kode java untuk kontak pencarian//
var inputCari = document.getElementById("inputCari");

if (inputCari != null) {
  inputCari.addEventListener("input", function () {
    var cari = inputCari.value.toLowerCase();

    tampilkanTabel("semua");

    var baris = elemenMatkul.getElementsByTagName("tr");

    for (var i = 0; i < baris.length; i++) {
      var nama = baris[i].cells[1].innerText.toLowerCase();

      if (nama.includes(cari)) {
        baris[i].style.display = "";
      } else {
        baris[i].style.display = "none";
      }
    }
  });
}
//aaa//

var elemenFormData = document.getElementById("formData");

if (elemenFormData !== null) {
  elemenFormData.addEventListener("submit", function (event) {
    event.preventDefault();

    var nama = document.getElementById("inputNama").value.trim();
    var email = document.getElementById("inputEmail").value.trim();
    var hp = document.getElementById("inputHp").value.trim();
    var jurusan = document.getElementById("inputJurusan").value;
    var alamat = document.getElementById("inputAlamat").value.trim();

    var semuaInput = document.querySelectorAll(".form-control, .form-select");
    for (var k = 0; k < semuaInput.length; k++) {
      semuaInput[k].classList.remove("is-invalid");
    }

    var adaError = false;

    if (nama === "") {
      document.getElementById("inputNama").classList.add("is-invalid");
      adaError = true;
    }

    if (email === "") {
      document.getElementById("inputEmail").classList.add("is-invalid");
      adaError = true;
    }

    if (jurusan === "") {
      document.getElementById("inputJurusan").classList.add("is-invalid");
      adaError = true;
    }

    if (adaError === true) {
      return;
    }

    var pesanSukses = document.getElementById("pesanSukses");
    pesanSukses.classList.remove("d-none");

    var namajurusan = "";
    if (jurusan === "TI") {
      namajurusan = "Teknik Informatika";
    } else if (jurusan === "SI") {
      namajurusan = "Sistem Informasi";
    } else {
      namajurusan = "Teknik Komputer";
    }

    var isiPratinjau = "";
    isiPratinjau += "<p><strong>Nama:</strong> " + nama + "</p>";
    isiPratinjau += "<p><strong>Email:</strong> " + email + "</p>";

    if (hp !== "") {
      isiPratinjau += "<p><strong>No. HP:</strong> " + hp + "</p>";
    }

    isiPratinjau += "<p><strong>Jurusan:</strong> " + namajurusan + "</p>";

    if (alamat !== "") {
      isiPratinjau += "<p><strong>Alamat:</strong> " + alamat + "</p>";
    }

    document.getElementById("isiPratinjau").innerHTML = isiPratinjau;
    document.getElementById("pratinjauData").classList.remove("d-none");

    window.scrollTo(0, 0);
  });
}

//kode untuk konfirmasi keluar//
var btnKeluar = document.getElementById("btnKeluar");

if (btnKeluar !== null) {
  btnKeluar.addEventListener("click", function () {
    var setuju = confirm("Apakah Anda yakin ingin keluar?");

    if (setuju) {
      window.location.href = "index.html";
    }
  });
}
