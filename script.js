/* OFFICIAL 9A1 CLASS WEBSITE - CORE JAVASCRIPT */

// 1. Firebase Configuration (Gunakan config Anda)
const firebaseConfig = {
  apiKey: "AIzaSyBTv_b0uLjhxg1fK57oT-qS85aecp40dd8",
  authDomain: "web9a1.firebaseapp.com",
  databaseURL:
    "https://web9a1-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "web9a1",
  storageBucket: "web9a1.firebasestorage.app",
  messagingSenderId: "894451417446",
  appId: "1:894451417446:web:0b9d7e5fb26f1a141988a7",
};

// Initialize Firebase
if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}
const database = firebase.database();

// 2. DOM Elements & UI Logic
document.addEventListener("DOMContentLoaded", function () {
  const modal = document.getElementById("modal");
  const modalData = document.getElementById("modal-data");
  const closeBtn = document.querySelector(".close-btn");
  const hamburger = document.getElementById("hamburger-menu");
  const navMenu = document.getElementById("navMenu");

  // Hamburger Menu Logic
  if (hamburger) {
    hamburger.addEventListener("click", () => {
      navMenu.classList.toggle("active-mobile");
    });
  }

  // Modal Gallery & Member Profiler
  window.openGallery = function (element) {
    const imgSrc = element.querySelector("img").src;
    const imgAlt = element.querySelector("img").alt;
    modalData.innerHTML = `<img src="${imgSrc}" alt="${imgAlt}"><h3>${imgAlt}</h3>`;
    modal.style.display = "block";
  };

  // Struktur Modal Handler
  document.querySelectorAll(".open-modal").forEach((card) => {
    card.addEventListener("click", function () {
      const name = this.getAttribute("data-name");
      const role = this.getAttribute("data-role");
      const info = this.getAttribute("data-info");
      const img = this.querySelector("img").src;

      modalData.innerHTML = `
                <div class="img-wrap" style="width:150px; height:150px; margin-inline:auto; border:4px solid var(--accent-gold)">
                    <img src="${img}" style="width:100%; height:100%; object-fit:cover; border-radius:50%">
                </div>
                <h2 style="color:var(--primary); margin:15px 0 5px">${name}</h2>
                <div class="wali-badge">${role}</div>
                <p style="margin-top:20px; color:#64748b; line-height:1.8">${info}</p>
            `;
      modal.style.display = "block";
    });
  });

  // Close Modal
  closeBtn.onclick = () => {
    modal.style.display = "none";
  };
  window.onclick = (event) => {
    if (event.target == modal) modal.style.display = "none";
  };
});

// 3. Menfess / Pesan Logic (Firebase)
window.kirimpesan = function () {
  const from = document.getElementById("from-name").value || "Anonim";
  const to = document.getElementById("to-name").value || "Semua";
  const msg = document.getElementById("message").value;

  if (!msg.trim()) {
    alert("Pesan tidak boleh kosong!");
    return;
  }

  database
    .ref("pesan_data")
    .push({
      nama: from,
      untuk: to,
      pesan: msg,
      timestamp: Date.now(),
    })
    .then(() => {
      document.getElementById("message").value = "";
      alert("Pesan Berhasil Terkirim! ✨");
    })
    .catch((err) => {
      console.error(err);
      alert("Gagal mengirim pesan.");
    });
};

// Realtime Listener for Messages
database
  .ref("pesan_data")
  .limitToLast(15)
  .on("value", (snapshot) => {
    const list = document.getElementById("pesan-list");
    const noMsg = document.getElementById("no-message");
    list.innerHTML = "";

    const data = snapshot.val();
    if (data) {
      if (noMsg) noMsg.style.display = "none";
      Object.keys(data)
        .reverse()
        .forEach((key) => {
          const val = data[key];
          const div = document.createElement("div");
          div.className = "pesan-card";
          div.innerHTML = `
                <div class="pesan-header">
                    <span>${val.nama} → ${val.untuk}</span>
                    <span style="opacity:0.5; font-size:10px">${new Date(
                      val.timestamp
                    ).toLocaleDateString()}</span>
                </div>
                <p class="pesan-text">"${val.pesan}"</p>
            `;
          list.appendChild(div);
        });
    }
  });
