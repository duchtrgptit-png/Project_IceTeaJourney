let flightsData = [];


// Danh sách 5 hãng hàng không Việt Nam (Đã bỏ thuộc tính hiển thị giá tiền)
var airlineFiltersData = [
  { id: "qh", name: "Bamboo Airways", checked: true },
  { id: "vn", name: "Vietnam Airlines", checked: true },
  { id: "vj", name: "VietJet Air", checked: true },
  { id: "vu", name: "Vietravel Airlines", checked: true },
  { id: "pa", name: "Pacific Airlines", checked: true }
];

// Mảng quản lý trạng thái các khung giờ bay
var timeFiltersData = [
  { id: "early", name: "Sáng sớm (00:00 - 06:00)", min: 0, max: 6, checked: true },
  { id: "morning", name: "Buổi sáng (06:00 - 12:00)", min: 6, max: 12, checked: true },
  { id: "afternoon", name: "Buổi chiều (12:00 - 18:00)", min: 12, max: 18, checked: true },
  { id: "evening", name: "Buổi tối (18:00 - 24:00)", min: 18, max: 24, checked: true }
];

async function loadFlights() {

  try {

    const fromAirport =
      localStorage.getItem("fromAirport");

    const toAirport =
      localStorage.getItem("toAirport");

    const seatClass =
      localStorage.getItem("seatClass");

    const response =
      await fetch("../backend/getFlightDetail.php");

    const data =
      await response.json();

    console.log("fromAirport =", fromAirport);
    console.log("toAirport =", toAirport);
    console.log("seatClass =", seatClass);

    flightsData = data.filter(flight => {

      return (
          flight.SanBayDi === fromAirport &&
          flight.SanBayDen === toAirport &&
          flight.HangVe === seatClass
      );

    });

    renderFlights();

  } catch(error) {

    console.error(error);

    alert("Không tải được dữ liệu chuyến bay");
  }
}
var checkSvg = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M20 6 9 17l-5-5"/></svg>';

// Hàm lấy chữ viết tắt làm Logo đại diện hãng
function getInitials(name) {
  var words = name.split(" ");
  var result = "";
  if (words.length > 0 && words[0]) result += words[0][0];
  if (words.length > 1 && words[1]) result += words[1][0];
  return result.toUpperCase();
}

// Định dạng tiền tệ VND dạng chấm
function formatVND(number) {
  var str = number.toString();
  var result = "";
  var count = 0;
  for (var i = str.length - 1; i >= 0; i--) {
    result = str[i] + result;
    count++;
    if (count == 3 && i != 0) {
      result = "." + result;
      count = 0;
    }
  }
  return result + " đ";
}

// Khởi chạy khi load trang xong
function initUI() {

  renderTimeFilters();

  renderFilters();

  setupEventListeners();

  loadFlights();
}

// Render danh sách bộ lọc hãng bay bên trái
function renderFilters() {
  var airlineHtml = "";
  for (var j = 0; j < airlineFiltersData.length; j++) {
    var a = airlineFiltersData[j];
    var checkedClassA = a.checked ? "checked" : "";
    var svgContentA = a.checked ? checkSvg : "";

    airlineHtml += '<div class="airline-row" data-index="' + j + '">';
    airlineHtml += '  <span class="airline-left">';
    airlineHtml += '    <span class="checkbox ' + checkedClassA + '">' + svgContentA + '</span>';
    airlineHtml += '    <span class="airline-logo">' + getInitials(a.name) + '</span>';
    airlineHtml += '    <span class="airline-name">' + a.name + '</span>';
    airlineHtml += '  </span>';
    airlineHtml += '</div>';
  }
  document.getElementById("airline").innerHTML = airlineHtml;

  setupCheckboxClicks();
}

// Tương tác click bật/tắt check box Hãng
function setupCheckboxClicks() {
  var rows = document.querySelectorAll(".airline-row:not(.time-row)");
  for (var i = 0; i < rows.length; i++) {
    rows[i].onclick = function() {
      var index = parseInt(this.getAttribute("data-index"));
      airlineFiltersData[index].checked = !airlineFiltersData[index].checked;

      renderFilters();
      renderFlights();
    };
  }
}

// Render bộ lọc khung giờ bay sang bên trái sidebar
function renderTimeFilters() {
  var timeHtml = "";
  for (var i = 0; i < timeFiltersData.length; i++) {
    var t = timeFiltersData[i];
    var checkedClassT = t.checked ? "checked" : "";
    var svgContentT = t.checked ? checkSvg : "";

    timeHtml += '<div class="airline-row time-row" data-time-index="' + i + '">';
    timeHtml += '  <span class="airline-left">';
    timeHtml += '    <span class="checkbox ' + checkedClassT + '">' + svgContentT + '</span>';
    timeHtml += '    <span class="airline-name">' + t.name + '</span>';
    timeHtml += '  </span>';
    timeHtml += '</div>';
  }
  document.getElementById("departureTimeFilter").innerHTML = timeHtml;

  setupTimeCheckboxClicks();
}

// Bắt sự kiện click bật/tắt khung giờ
function setupTimeCheckboxClicks() {
  var rows = document.querySelectorAll(".time-row");
  for (var i = 0; i < rows.length; i++) {
    rows[i].onclick = function() {
      var index = parseInt(this.getAttribute("data-time-index"));
      timeFiltersData[index].checked = !timeFiltersData[index].checked;

      renderTimeFilters(); 
      renderFlights();     
    };
  }
}

// CHỈ GIỮ LẠI 1 HÀM RENDERFLIGHTS DUY NHẤT (Đã gộp bộ lọc Hãng và Giờ)
function renderFlights() {
  var filteredFlights = [];

  for (var i = 0; i < flightsData.length; i++) {
    var flight = flightsData[i];
    
    // 1. Kiểm tra điều kiện Hãng hàng không
    var hopLeHang = false;
    for (var j = 0; j < airlineFiltersData.length; j++) {
      if (airlineFiltersData[j].name == flight.TenHang && airlineFiltersData[j].checked) {
        hopLeHang = true;
        break;
      }
    }

    // 2. Kiểm tra điều kiện Khung giờ bay
    var timePart =
    flight.GioKhoiHanh.split(" ")[1];

    var hour =
    parseInt(timePart.split(":")[0]);
    var hopLeGio = false;
    for (var k = 0; k < timeFiltersData.length; k++) {
      var tFilter = timeFiltersData[k];
      if (tFilter.checked && hour >= tFilter.min && hour < tFilter.max) {
        hopLeGio = true;
        break;
      }
    }

    // Nếu thỏa mãn cả 2 bộ lọc thì mới thêm vào danh sách
    if (hopLeHang && hopLeGio) {
      filteredFlights.push(flight);
    }
  }

  // Tiến hành vẽ danh sách chuyến bay ra màn hình
  var allFlightsBox = document.getElementById("allFlights");
  if (filteredFlights.length == 0) {
    allFlightsBox.innerHTML = '<div class="no-flights-msg">Không tìm thấy chuyến bay nào phù hợp với bộ lọc hiện tại của bạn.</div>';
    return;
  }

  var remainingHtml = "";
  for (var m = 0; m < filteredFlights.length; m++) {
    remainingHtml += tạoThẻVéHTML(filteredFlights[m]);
  }
  allFlightsBox.innerHTML = remainingHtml;
}

// Trả về cấu trúc HTML một tấm vé
function tạoThẻVéHTML(f) {
  var html = "";
  html += '<div class="flight">';
  html += '  <div class="flight-body">';
  html += '    <div class="airline-col">';
  html += '      <div class="airline-head">';
  html += '        <span class="vj-logo">' + getInitials(f.TenHang) + '</span>';
  html += '        <span class="airline-title">' + f.TenHang + '</span>';
  html += '      </div>';
  html += '      <span class="baggage">Còn Lại:' + f.SLGhe +    ' chỗ</span>';
  html += '    </div>';
  html += '    <div class="times">';
  html += '      <div class="time-block"><p class="t">' + f.GioKhoiHanh.split(" ")[1].substring(0,5) + '</p><p class="code">' + f.SanBayDi.split(" ")[0] + '</p></div>';
  html += '      <div class="route-mid">';
  html += '        <span class="dur">Bay thẳng</span>';
  html += '        <span class="route-line"></span>';
  html += '        <span class="stops">0 điểm dừng</span>';
  html += '      </div>';
  html += '      <div class="time-block">';
  html += '      <p class="t">--:--</p>';
  html += '      <p class="code">' + f.SanBayDen + '</p>';
  html += '      </div>';
  html += '    </div>';
  html += '    <div class="price-col">';
  html += '      <p class="price">' + formatVND(Number(f.Gia)) + ' <span class="pax">/khách</span></p>';
  html += '    </div>';
  html += '  </div>';
  html += '  <div class="flight-footer">';
  html += '    <button class="ftab" onclick="openFlightDetail(\'' + f.MaChuyenBay + '\')">Chi tiết</button>';
  html += '<button class="choose-btn" onclick="selectFlight(\'' + f.MaChuyenBay + '\')">Chọn</button>';
  html += '  </div>';
  html += '</div>';

  return html;
}

// Hàm mở cửa sổ Pop-up và hiển thị thông tin chi tiết đồng bộ
function openFlightDetail(flightId) {
  var flight =
flightsData.find(
  function(f){
    return f.MaChuyenBay === flightId;
  }
);
  if (!flight) return;

  var modalBody = document.getElementById("modalBody");
  var html = "";
  html += '<div class="modal-item"><strong>Mã chuyến bay:</strong> ' + flight.MaChuyenBay + '</div>';

  html += '<div class="modal-item"><strong>Hãng hàng không:</strong> ' + flight.TenHang + '</div>';

  html += '<div class="modal-item"><strong>Sân bay đi:</strong> ' + flight.SanBayDi + '</div>';

  html += '<div class="modal-item"><strong>Sân bay đến:</strong> ' + flight.SanBayDen + '</div>';

  html += '<div class="modal-item"><strong>Giờ khởi hành:</strong> ' + flight.GioKhoiHanh + '</div>';

  html += '<div class="modal-item"><strong>Hạng vé:</strong> ' + flight.HangVe + '</div>';

  html += '<div class="modal-item"><strong>Giá vé:</strong> <span style="color:#ea580c;font-weight:bold">' +formatVND(Number(flight.Gia)) +'</span></div>';

  modalBody.innerHTML = html;
  document.getElementById("detailModal").style.display = "block";
}

function setupEventListeners() {
  // Logic nút "Xóa tất cả bộ lọc"
  document.getElementById("clearAllFilters").onclick = function() {
    for (var j = 0; j < airlineFiltersData.length; j++) {
      airlineFiltersData[j].checked = false;
    }
    for (var k = 0; k < timeFiltersData.length; k++) {
      timeFiltersData[k].checked = false;
    }
    renderFilters();
    renderTimeFilters(); 
    renderFlights();
  };

  // Thu gọn / Mở rộng hộp bộ lọc
  var toggles = document.querySelectorAll(".filter-toggle");
  for (var k = 0; k < toggles.length; k++) {
    toggles[k].onclick = function() {
      var targetId = this.getAttribute("data-target");
      var bodyBox = document.getElementById(targetId);
      bodyBox.classList.toggle("hidden");
    };
  }

  // Đóng Modal khi click nút X
  document.getElementById("closeModal").onclick = function() {
    document.getElementById("detailModal").style.display = "none";
  };

  // Đóng Modal khi click ra ngoài vùng trắng của Popup
  window.onclick = function(event) {
    var modal = document.getElementById("detailModal");
    if (event.target == modal) {
      modal.style.display = "none";
    }
  };
}

window.onload = initUI;




function selectFlight(maChuyenBay){

    localStorage.setItem(
        "selectedFlight",
        maChuyenBay
    );

    window.location.href =
    "form.html";
}



