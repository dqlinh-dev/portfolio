const $ = (id) => document.getElementById(id);
let nutMoGanNhat = null;

// 1. Chuyển chế độ sáng / tối và lưu vào localStorage
function doiCheDoNen() {
  const laToi = document.body.classList.toggle("toi");
  if (laToi) {
    localStorage.setItem("cheDoNen", "toi");
  } else {
    localStorage.setItem("cheDoNen", "sang");
  }
}

// 2. Bật / tắt menu thu gọn trên điện thoại
function batTatMenu(dong) {
  let mo = false;
  if (!dong) {
    mo = !$("thanhmenu").classList.contains("damomenu");
  }
  $("thanhmenu").classList.toggle("damomenu", mo);
  $("nutmenumobile").classList.toggle("damomenu", mo);
}

// 3. Lọc dự án theo nhóm (ẩn/hiện thẻ tĩnh bằng CSS class)
function locDuAn(nhom) {
  document.querySelectorAll(".nutloc").forEach((nut) => {
    nut.classList.toggle("dangchon", nut.getAttribute("data-nhom") === nhom);
  });
  $("danhsachduan").classList.toggle("dangloc", nhom !== "tatca");
  document.querySelectorAll(".theduan").forEach((the) => {
    the.classList.toggle("an", nhom !== "tatca" && the.getAttribute("data-nhom") !== nhom);
  });
}

// 4. Mở / đóng hộp thoại chi tiết dự án
function moChiTiet(ma, nut) {
  nutMoGanNhat = nut;
  document.querySelectorAll(".goichitiet").forEach((goi) => {
    const khop = goi.getAttribute("data-ma") === ma;
    goi.classList.toggle("danghien", khop);
    if (khop) {
      $("hopthoaichitiet").classList.add("danghien");
      goi.querySelector(".nutdongdialog").focus();
    }
  });
}

function dongChiTiet() {
  $("hopthoaichitiet").classList.remove("danghien");
  if (nutMoGanNhat) {
    nutMoGanNhat.focus();
  }
}

// 5. Kiểm tra biểu mẫu liên hệ
function datLoi(id, loi) {
  $("loi-" + id).textContent = loi;
  $(id).classList.toggle("oloi", loi !== "");
}

function kiemTraBieuMau(e) {
  e.preventDefault();
  const ten = $("hoten").value.trim();
  const email = $("email").value.trim();
  const chude = $("chude").value.trim();
  const noidung = $("noidung").value.trim();

  let loiTen = "";
  if (!ten) {
    loiTen = "Vui lòng nhập họ tên (không để trống hoặc chỉ chứa khoảng trắng).";
  }

  let loiEmail = "";
  if (!email) {
    loiEmail = "Vui lòng nhập địa chỉ email.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    loiEmail = "Email chưa đúng định dạng (ví dụ: tenban@example.com).";
  }

  let loiChuDe = "";
  if (!chude) {
    loiChuDe = "Vui lòng nhập chủ đề trao đổi.";
  } else if (chude.length < 5) {
    loiChuDe = "Chủ đề cần có ít nhất 5 ký tự.";
  }

  let loiNoiDung = "";
  if (!noidung) {
    loiNoiDung = "Vui lòng nhập nội dung tin nhắn.";
  } else if (noidung.length < 20) {
    loiNoiDung = "Nội dung cần có ít nhất 20 ký tự.";
  }

  datLoi("hoten", loiTen);
  datLoi("email", loiEmail);
  datLoi("chude", loiChuDe);
  datLoi("noidung", loiNoiDung);

  const hopLe = !loiTen && !loiEmail && !loiChuDe && !loiNoiDung;
  if (hopLe) {
    $("thongbaothanhcong").textContent = "Dữ liệu đã nhập hợp lệ. Đây là biểu mẫu mô phỏng, thông tin chưa được gửi.";
  } else {
    $("thongbaothanhcong").textContent = "";
  }
  $("thongbaothanhcong").classList.toggle("danghien", hopLe);
}

// 6. Nút về đầu trang
function capNhatNutVeDau() {
  $("nutvedautrang").classList.toggle("danghien", window.scrollY > 360);
}

function cuonVeDau() {
  window.scrollTo(0, 0);
}

// 7. Khởi tạo trang & gắn sự kiện bằng addEventListener
function khoiTao() {
  if (localStorage.getItem("cheDoNen") === "toi") {
    document.body.classList.add("toi");
  }
  $("namhientai").textContent = String(new Date().getFullYear());
  capNhatNutVeDau();

  $("nutchuyennen").addEventListener("click", doiCheDoNen);
  $("nutmenumobile").addEventListener("click", () => batTatMenu(false));
  $("thanhmenu").addEventListener("click", (e) => {
    if (e.target.classList.contains("mucmenu")) batTatMenu(true);
  });

  $("bolocduan").addEventListener("click", (e) => {
    if (e.target.classList.contains("nutloc")) locDuAn(e.target.getAttribute("data-nhom"));
  });

  $("danhsachduan").addEventListener("click", (e) => {
    if (e.target.classList.contains("nutchitiet")) {
      moChiTiet(e.target.getAttribute("data-ma"), e.target);
    }
  });

  $("hopthoaichitiet").addEventListener("click", (e) => {
    if (e.target === $("hopthoaichitiet") || e.target.classList.contains("nutdong")) dongChiTiet();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if ($("hopthoaichitiet").classList.contains("danghien")) dongChiTiet();
      batTatMenu(true);
    }
  });

  $("bieumaulienhe").addEventListener("submit", kiemTraBieuMau);
  window.addEventListener("scroll", capNhatNutVeDau);
  $("nutvedautrang").addEventListener("click", cuonVeDau);
  $("nutvedaufooter").addEventListener("click", cuonVeDau);
}

khoiTao();
