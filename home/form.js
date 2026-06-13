// ====== Cấu hình giá (VND) ======
const PRICE = {
  adult: 2278000, // Giá 1 hành khách người lớn
};

const GENDERS = ["Nam", "Nữ"];

const MONTHS = [
  "Tháng 1",
  "Tháng 2",
  "Tháng 3",
  "Tháng 4",
  "Tháng 5",
  "Tháng 6",
  "Tháng 7",
  "Tháng 8",
  "Tháng 9",
  "Tháng 10",
  "Tháng 11",
  "Tháng 12",
];

// ====== State ======
const counts = { adult: 1 };
const LIMITS = {
  adult: { min: 1, max: 1 },
};

// ====== Helpers ======
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
const formatVND = (n) => n.toLocaleString("vi-VN") + " VND";

function paxSummaryText() {
  return `${counts.adult} Hành khách`;
}

function footerText() {
  return `${counts.adult} hành khách`;
}

function refreshSummaries() {
  $("[data-pax-summary]").textContent = paxSummaryText();
  $("[data-footer]").textContent = footerText();
}

// ====== Bộ đếm số lượng ======
function updateCounterUI(type) {

  const counter = $(`[data-counter="${type}"]`);

  $("[data-count]", counter).textContent = counts[type];

  $(".minus", counter).style.display = "none";
  $(".plus", counter).style.display = "none";
}

$$("[data-counter]").forEach((counter) => {
  const type = counter.dataset.counter;
  $(".plus", counter).addEventListener("click", () => {
    const max = LIMITS[type].max;
    if (counts[type] < max) {
      counts[type]++;
      updateCounterUI(type);
      refreshSummaries();
    }
  });
  $(".minus", counter).addEventListener("click", () => {
    if (counts[type] > LIMITS[type].min) {
      counts[type]--;
      updateCounterUI(type);
      refreshSummaries();
    }
  });
});

// ====== Bước 2: Tạo Form thông tin hành khách ======
function selectOptions(list, placeholder) {
  const ph = placeholder ? `<option value="" selected hidden></option>` : "";
  return ph + list.map((v) => `<option value="${v}">${v}</option>`).join("");
}

function buildTravelerCard(label, index) {
  return `
    <div class="traveler-card">
      <div class="traveler-head">${label}</div>
      <div class="traveler-body">
        <div class="grid-2">
          <div class="field">
            <label>Họ (Ví dụ: NGUYEN) <span class="req">*</span></label>
            <input type="text" class="input" style="text-transform:uppercase" />
          </div>
          <div class="field">
            <label>Tên đệm & Tên (Ví dụ: VAN ANH) <span class="req">*</span></label>
            <input type="text" class="input" style="text-transform:uppercase" />
          </div>
        </div>
        
        <div class="grid-2">
          <div class="field">
            <label>Ngày sinh <span class="req">*</span></label>
            <div class="grid-3">
              <input type="text" class="input" placeholder="DD" maxlength="2" inputmode="numeric" />
              <select class="select">${selectOptions(MONTHS, true)}</select>
              <input type="text" class="input" placeholder="YYYY" maxlength="4" inputmode="numeric" />
            </div>
          </div>
          <div class="field">
            <label>Giới tính <span class="req">*</span></label>
            <select class="select">${selectOptions(GENDERS, true)}</select>
          </div>
        </div>

        <p class="section-label">Thông tin hộ chiếu</p>
        <div class="field">
          <label>Số hộ chiếu / CCCD <span class="req">*</span></label>
          <input type="text" class="input" />
        </div>
        
        <label class="checkbox-bar">
          <input type="checkbox" />
          Thêm tài khoản hội viên thân thiết (Frequent Flyer)
        </label>
      </div>
    </div>`;
}

function renderTravelers() {
  const wrap = $("[data-traveler-list]");
  let html = "";
  for (let i = 1; i <= counts.adult; i++) {
    html += buildTravelerCard(`Hành khách ${i}`, i);
  }
  wrap.innerHTML = html;
}

// ====== Bước 3: Xem lại thông tin & Giá vé ======
function renderReview() {
  const reviewWrap = $("[data-review-pax]");
  reviewWrap.innerHTML = `<div class="review-line"><span>Số lượng hành khách</span><span>${counts.adult}</span></div>`;

  const priceWrap = $("[data-price-details]");
  const rows = [];
  const sub = PRICE.adult * counts.adult;
  
  rows.push(
    `<div class="price-line"><span>Vé máy bay (Hành khách) x${counts.adult}</span><span>${formatVND(sub)}</span></div>`
  );
  rows.push(
    `<div class="price-total"><span>Tổng số tiền phải trả</span><span class="amount">${formatVND(sub)}</span></div>`
  );
  priceWrap.innerHTML = rows.join("");
}

// ====== Điều hướng chuyển bước ======
let currentStep = 1;

function goToStep(step) {
  $$(".step-panel").forEach((p) => p.classList.add("is-hidden"));
  $(`.step-panel[data-step="${step}"]`).classList.remove("is-hidden");

  $$(".step").forEach((el) => {
    const n = Number(el.dataset.stepIndicator);
    el.classList.remove("is-active", "is-done");
    if (typeof step === "number") {
      if (n < step) el.classList.add("is-done");
      else if (n === step) el.classList.add("is-active");
    } else {
      el.classList.add("is-done");
    }
  });

  currentStep = step;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

$$("[data-next]").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (currentStep === 1) {
      renderTravelers();
      goToStep(2);
    } else if (currentStep === 2) {
      renderReview();
      goToStep(3);
    }
  });
});

$$("[data-prev]").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (currentStep === 3) goToStep(2);
    else if (currentStep === 2) goToStep(1);
  });
});

// Bật/tắt nút Đặt Vé dựa trên Checkbox điều khoản
document.addEventListener("change", (e) => {
  if (e.target && e.target.id === "agree") {
    $("[data-book]").disabled = !e.target.checked;
  }
});

$("[data-book]").addEventListener("click", async () => {

  const hoTen =
    $("#fullName").value.trim();

  const soDienThoai =
    $("#phone").value.trim();

  const email =
    $("#email").value.trim();

  const passengerCard =
    document.querySelector(".traveler-card");

  const inputs =
    passengerCard.querySelectorAll("input");

  const selects =
    passengerCard.querySelectorAll("select");

  const ho =
    inputs[0].value.trim();

  const ten =
    inputs[1].value.trim();

  const gioiTinh =
    selects[1].value;

  const soHoChieu =
    inputs[4].value.trim();

  const maChuyenBay =
    localStorage.getItem("selectedFlight");

  const hangVe =
    localStorage.getItem("seatClass");
  const idUser =
    localStorage.getItem("idUser");
  const data = {
    idUser,
    hoTen: ho + " " + ten,
    gioiTinh,
    soDienThoai,
    soHoChieu,
    maChuyenBay,
    hangVe
  };

  try {
    console.log("GUI DI", data);    
    const response =
      await fetch(
        "../backend/datVe.php",
        {
          method: "POST",
          headers: {
            "Content-Type":
            "application/json"
          },
          body:
          JSON.stringify(data)
        }
      );

    const result = await response.json();
    console.log("SERVER TRA VE", result);

    if(result.success){

      $("[data-confirm-email]")
      .textContent = email;

      goToStep("done");

    }else{

      alert(result.message);

    }

  }catch(error){

    console.error(error);

    alert("Đặt vé thất bại");

  }

});

$("[data-restart]").addEventListener("click", () => {
  counts.adult = 1;
  updateCounterUI("adult");
  refreshSummaries();
  $("#agree").checked = false;
  $("[data-book]").disabled = true;
  goToStep(1);
});

// ====== Khởi tạo ban đầu ======
updateCounterUI("adult");
refreshSummaries();