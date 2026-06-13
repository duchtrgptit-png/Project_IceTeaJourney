/* =========================
   BASIC HELPERS
========================= */
function $(id){
    return document.getElementById(id);
}

function show(el){ if(el) el.style.display = "block"; }
function hide(el){ if(el) el.style.display = "none"; }

/* =========================
   SECTION CONTROL
========================= */
function showSection(sectionId){

    const sections = [
        "userSection",
        "airlineSection",
        "airportSection",
        "flightSection",
        "passengerSection",
        "ticketSection"
    ];

    sections.forEach(id => hide($(id)));

    show($(sectionId));
}

function logout(){
    localStorage.removeItem("role");
    window.location.href = "../signup/login.html";
}

/* =========================
   GENERIC TABLE RENDER
========================= */
function renderTable(tableId, data, columns, type){

    const tbody = document.querySelector(`#${tableId} tbody`);
    if(!tbody) return;

    tbody.innerHTML = "";

    data.forEach(item => {

        const row = document.createElement("tr");

        let html = "";

        columns.forEach(c => {
            html += `<td>${item[c] ?? ""}</td>`;
        });

        html += `
            <td style="text-align:right">
                <button class="editBtn">Sửa</button>
                <button class="delBtn">Xoá</button>
            </td>
        `;

        row.innerHTML = html;

        row.querySelector(".editBtn").onclick = () => openEdit(type, item);
        row.querySelector(".delBtn").onclick = () => handleDelete(type, item);

        tbody.appendChild(row);
    });
}

/* =========================
   LOAD DATA (ALL TABLES)
========================= */
function loadUsers(){
    fetch("/Project_Database/backend/getUsers.php")
    .then(r => r.json())
    .then(d => renderTable("userTable", d,
        ["ID","HoTen","Email","VaiTro"], "user"));
}

function loadAirlines(){
    fetch("/Project_Database/backend/getAirlines.php")
    .then(r => r.json())
    .then(d => renderTable("airlineTable", d,
        ["MaHang","TenHang"], "airline"));
}

function loadAirports(){
    fetch("/Project_Database/backend/getAirports.php")
    .then(r => r.json())
    .then(d => renderTable("airportTable", d,
        ["MaSanBay","TenSanBay","ThanhPho"], "airport"));
}

function loadFlights(){
    fetch("/Project_Database/backend/getFlights.php")
    .then(r => r.json())
    .then(d => renderTable("flightTable", d,
        ["MaChuyenBay","MaHang","SanBayDi","SanBayDen","GioKhoiHanh","SLGhe"], "flight"));
}

function loadPassengers(){
    fetch("/Project_Database/backend/getPassengers.php")
    .then(r => r.json())
    .then(d => renderTable("passengerTable", d,
        ["MaHanhKhach","HoTen","GioiTinh","SoDienThoai","SoHoChieu"], "passenger"));
}

function loadTickets(){
    fetch("/Project_Database/backend/getTickets.php")
    .then(r => r.json())
    .then(d => renderTable("ticketTable", d,
        ["MaDatVe","ID_User","MaHanhKhach","MaChuyenBay","HangVe","SoGhe","NgayDat","TrangThai"], "ticket"));
}

/* =========================
   DELETE
========================= */
function handleDelete(type, item){

    if(!confirm("Xác nhận xoá?")) return;

    const map = {
        user:["deleteUser.php","id","ID"],
        airline:["deleteAirline.php","mahang","MaHang"],
        airport:["deleteAirport.php","masb","MaSanBay"],
        flight:["deleteFlight.php","macb","MaChuyenBay"],
        passenger:["deletePassenger.php","id","MaHanhKhach"],
        ticket:["deleteTicket.php","id","MaDatVe"]
    };

    const [url,param,key] = map[type];

    fetch(`/Project_Database/backend/${url}`,{
        method:"POST",
        headers:{"Content-Type":"application/x-www-form-urlencoded"},
        body:`${param}=${item[key]}`
    })
    .then(r=>r.text())
    .then(res=>{
        if(res==="success"){
            refresh(type);
            closeEdit();
        }
    });
}

function refresh(type){

    if(type==="user") loadUsers();
    if(type==="airline") loadAirlines();
    if(type==="airport") loadAirports();
    if(type==="flight") loadFlights();
    if(type==="passenger") loadPassengers();
    if(type==="ticket") loadTickets();
}

/* =========================
   EDIT MODAL
========================= */
function openEdit(type, data){

    const modal = $("editModal");
    if(!modal) return;

    show(modal);

    $("editType").value = type;
    $("editId").value = data[getId(type)];

    const box = $("editFields");
    box.innerHTML = "";

    const tpl = {
        user:`
            <input id="editName" value="${data.HoTen}">
            <input id="editEmail" value="${data.Email}">
            <input id="editRole" value="${data.VaiTro}">
        `,
        airline:`<input id="editName" value="${data.TenHang}">`,
        airport:`
            <input id="editName" value="${data.TenSanBay}">
            <input id="editCity" value="${data.ThanhPho}">
        `,
        flight:`
            <input id="editAirline" value="${data.MaHang}">
            <input id="editFrom" value="${data.SanBayDi}">
            <input id="editTo" value="${data.SanBayDen}">
            <input id="editTime" value="${data.GioKhoiHanh}">
            <input id="editSeat" value="${data.SLGhe}">
        `,
        passenger:`
            <input id="editName" value="${data.HoTen}">
            <input id="editGender" value="${data.GioiTinh}">
            <input id="editPhone" value="${data.SoDienThoai}">
            <input id="editPassport" value="${data.SoHoChieu}">
        `,
        ticket:`
            <input id="editPassenger" value="${data.MaHanhKhach}">
            <input id="editFlight" value="${data.MaChuyenBay}">
            <input id="editSeat" value="${data.SoGhe}">
            <input id="editClass" value="${data.HangVe}">
            <input id="editStatus" value="${data.TrangThai}">
        `
    };

    box.innerHTML = tpl[type] || "";
}

function getId(type){
    return {
        user:"ID",
        airline:"MaHang",
        airport:"MaSanBay",
        flight:"MaChuyenBay",
        passenger:"MaHanhKhach",
        ticket:"MaDatVe"
    }[type];
}

function closeEdit(){
    hide($("editModal"));
}

/* =========================
   UPDATE
========================= */
function handleUpdate(){

    const type = $("editType").value;

    if(type==="user") updateUser();

    if(type==="airline") updateAirline();

    if(type==="airport") updateAirport();

    if(type==="flight") updateFlight();

    if(type==="passenger") updatePassenger();

    if(type==="ticket") updateTicket();
}

/* PASSENGER */
function updatePassenger(){

    const id = $("editId").value;

    fetch("/Project_Database/backend/updatePassenger.php",{
        method:"POST",
        headers:{"Content-Type":"application/x-www-form-urlencoded"},
        body:
        `id=${id}
        &name=${$("editName").value}
        &gender=${$("editGender").value}
        &phone=${$("editPhone").value}
        &passport=${$("editPassport").value}`
    }).then(r=>r.text()).then(res=>{
        if(res==="success"){
            closeEdit();
            loadPassengers();
        }
    });
}

/* TICKET */
function updateTicket(){

    const id = $("editId").value;

    fetch("/Project_Database/backend/updateTicket.php",{
        method:"POST",
        headers:{"Content-Type":"application/x-www-form-urlencoded"},
        body:
        `id=${id}
        &passenger=${$("editPassenger").value}
        &flight=${$("editFlight").value}
        &seat=${$("editSeat").value}
        &class=${$("editClass").value}
        &status=${$("editStatus").value}`
    }).then(r=>r.text()).then(res=>{
        if(res==="success"){
            closeEdit();
            loadTickets();
        }
    });
}

/* =========================
   SEARCH
========================= */
function setupSearch(inputId, tableId){

    const input = document.getElementById(inputId);
    const table = document.getElementById(tableId);

    if(!input || !table) return;

    input.addEventListener("input", () => {

        const key = input.value.toLowerCase();
        const rows = table.querySelectorAll("tbody tr");

        rows.forEach(row => {
            const text = row.innerText.toLowerCase();
            row.style.display = text.includes(key) ? "" : "none";
        });

    });
}


/* =========================
   FORM OPEN/CLOSE
========================= */
function toggle(id, state){
    const el = $(id);
    if(el) el.style.display = state ? "block" : "none";
}

function openUserForm(){ toggle("userform",true); }
function closeUserForm(){ toggle("userform",false); }

function openAirlineForm(){ toggle("airlineform",true); }
function closeAirlineForm(){ toggle("airlineform",false); }

function openAirportForm(){ toggle("airportform",true); }
function closeAirportForm(){ toggle("airportform",false); }

function openFlightForm(){ toggle("flightform",true); }
function closeFlightForm(){ toggle("flightform",false); }

function openPassengerForm(){ toggle("passengerform",true); }
function closePassengerForm(){ toggle("passengerform",false); }

function openTicketForm(){ toggle("ticketform",true); }
function closeTicketForm(){ toggle("ticketform",false); }


function addPassenger(){

    fetch("/Project_Database/backend/savePassenger.php", {
        method: "POST",
        headers: {"Content-Type":"application/x-www-form-urlencoded"},
        body:
            `id=${$("p_id").value}
            &name=${$("p_name").value}
            &gender=${$("p_gender").value}
            &phone=${$("p_phone").value}
            &passport=${$("p_passport").value}`
    })
    .then(r => r.text())
    .then(res => {
        if(res === "success"){
            closePassengerForm();
            loadPassengers();
        } else {
            alert(res);
        }
    });
}

function addTicket(){

    fetch("/Project_Database/backend/saveTicket.php", {
        method: "POST",
        headers: {"Content-Type":"application/x-www-form-urlencoded"},
        body:
            `id=${$("t_id").value}
            &user=${$("t_user").value}
            &passenger=${$("t_passenger").value}
            &flight=${$("t_flight").value}
            &seat=${$("t_seat").value}
            &class=${$("t_class").value}`
            
    })
    .then(r => r.text())
    .then(res => {
        if(res === "success"){
            closeTicketForm();
            loadTickets();
        } else {
            alert(res);
        }
    });
}


function updateUser(){

    const id = $("editId").value;

    fetch("/Project_Database/backend/updateUser.php",{

        method:"POST",

        headers:{
            "Content-Type":"application/x-www-form-urlencoded"
        },

        body:
        `id=${id}
        &name=${$("editName").value}
        &email=${$("editEmail").value}
        &role=${$("editRole").value}`

    })

    .then(r=>r.text())

    .then(res=>{

        if(res==="success"){

            closeEdit();

            loadUsers();
        }
    });
}


function updateAirline(){

    const id = $("editId").value;

    fetch("/Project_Database/backend/updateAirline.php",{

        method:"POST",

        headers:{
            "Content-Type":"application/x-www-form-urlencoded"
        },

        body:
        `mahang=${id}
        &tenhang=${$("editName").value}`

    })

    .then(r=>r.text())

    .then(res=>{

        if(res==="success"){

            closeEdit();

            loadAirlines();
        }
    });
}


function updateAirport(){

    const id = $("editId").value;

    fetch("/Project_Database/backend/updateAirport.php",{

        method:"POST",

        headers:{
            "Content-Type":"application/x-www-form-urlencoded"
        },

        body:
        `masb=${id}
        &tensb=${$("editName").value}
        &thanhpho=${$("editCity").value}`

    })

    .then(r=>r.text())

    .then(res=>{

        if(res==="success"){

            closeEdit();

            loadAirports();
        }
    });
}


function updateFlight(){

    const id = $("editId").value;

    fetch("/Project_Database/backend/updateFlight.php",{

        method:"POST",

        headers:{
            "Content-Type":"application/x-www-form-urlencoded"
        },

        body:
        `macb=${id}
        &hangbay=${$("editAirline").value}
        &sanbaydi=${$("editFrom").value}
        &sanbayden=${$("editTo").value}
        &thoigian=${$("editTime").value}
        &slghe=${$("editSeat").value}`

    })

    .then(r=>r.text())

    .then(res=>{

        if(res==="success"){

            closeEdit();

            loadFlights();
        }
    });
}




/* =========================
   SAVE USER
========================= */
function saveUser(){

    fetch("/Project_Database/backend/add_user.php",{

        method:"POST",

        headers:{
            "Content-Type":"application/x-www-form-urlencoded"
        },

        body:
        `username=${encodeURIComponent($("userName").value)}
        &email=${encodeURIComponent($("userEmail").value)}
        &password=${encodeURIComponent($("userPassword").value)}
        &role=${encodeURIComponent($("userRole").value)}`
    })

    .then(r => r.text())

    .then(res => {

        if(res === "success"){

            closeUserForm();

            loadUsers();

        }else{

            alert(res);
        }
    });
}

/* =========================
   SAVE AIRLINE
========================= */
function saveAirline(){

    fetch("/Project_Database/backend/saveAirline.php",{

        method:"POST",

        headers:{
            "Content-Type":"application/x-www-form-urlencoded"
        },

        body:
        `mahang=${$("airlineId").value}
        &tenhang=${$("airlineName").value}`

    })

    .then(r => r.text())

    .then(res => {

        if(res === "success"){

            closeAirlineForm();

            loadAirlines();

        }else{

            alert(res);
        }
    });
}

/* =========================
   SAVE AIRPORT
========================= */
function saveAirport(){

    fetch("/Project_Database/backend/saveAirport.php",{

        method:"POST",

        headers:{
            "Content-Type":"application/x-www-form-urlencoded"
        },

        body:
        `masb=${$("airportId").value}
        &tensb=${$("airportName").value}
        &thanhpho=${$("airportCity").value}`

    })

    .then(r => r.text())

    .then(res => {

        if(res === "success"){

            closeAirportForm();

            loadAirports();

        }else{

            alert(res);
        }
    });
}
/* =========================
   SAVE FLIGHT
========================= */
function saveFlight(){

    fetch("/Project_Database/backend/saveFlight.php",{

        method:"POST",

        headers:{
            "Content-Type":"application/x-www-form-urlencoded"
        },

        body:
        `macb=${$("flightId").value}
        &hangbay=${$("flightAirline").value}
        &sanbaydi=${$("flightFrom").value}
        &sanbayden=${$("flightTo").value}
        &thoigian=${$("flightTime").value}
        &slghe=${$("flightSeat").value}`
    })
    .then(r => r.text())

    .then(res => {

        if(res === "success"){

            closeFlightForm();

            loadFlights();

        }else{

            alert(res);
        }
    });
}
/* =========================
   INIT
========================= */
loadUsers();
loadAirlines();
loadAirports();
loadFlights();
loadPassengers();
loadTickets();

/* SEARCH INIT */
setupSearch("userSearch","userTable");
setupSearch("airlineSearch","airlineTable");
setupSearch("airportSearch","airportTable");
setupSearch("flightSearch","flightTable");
setupSearch("passengerSearch","passengerTable");
setupSearch("ticketSearch","ticketTable");
