<?php

header("Content-Type: application/json");

include "connect.php";

$data =
json_decode(
    file_get_contents("php://input"),
    true
);

$idUser = $data["idUser"] ?? "";

$hoTen = $data["hoTen"] ?? "";
$gioiTinh = $data["gioiTinh"] ?? "";
$soDienThoai = $data["soDienThoai"] ?? "";
$soHoChieu = $data["soHoChieu"] ?? "";

$maChuyenBay = $data["maChuyenBay"] ?? "";
$hangVe = $data["hangVe"] ?? "";
if(
    empty($idUser) ||
    empty($hoTen) ||
    empty($gioiTinh) ||
    empty($soDienThoai) ||
    empty($soHoChieu) ||
    empty($maChuyenBay)
){
    echo json_encode([
        "success" => false,
        "message" => "Thiếu dữ liệu"
    ]);
    exit();
}

// ===== Sinh mã hành khách =====

$sql =
"SELECT MAX(MaHanhKhach) AS maxMa
 FROM HANHKHACH";

$result =
mysqli_query($conn,$sql);

$row =
mysqli_fetch_assoc($result);

if($row["maxMa"] == null){
    $so = 1;
}else{
    $so =
    intval(substr($row["maxMa"],2))
    + 1;
}

$maHanhKhach =
"HK" .
str_pad(
$so,
3,
"0",
STR_PAD_LEFT
);


// ===== Thêm hành khách =====

$sql =
"INSERT INTO HANHKHACH
(
MaHanhKhach,
HoTen,
GioiTinh,
SoDienThoai,
SoHoChieu
)
VALUES
(
'$maHanhKhach',
'$hoTen',
'$gioiTinh',
'$soDienThoai',
'$soHoChieu'
)";

if(!mysqli_query($conn,$sql)){

    echo json_encode([
        "success" => false,
        "message" => "Lỗi HANHKHACH: "
        . mysqli_error($conn)
    ]);

    exit();
}


// ===== Sinh mã đặt vé =====

$sql =
"SELECT MAX(MaDatVe) AS maxMa
 FROM VEDADAT";

$result =
mysqli_query($conn,$sql);

$row =
mysqli_fetch_assoc($result);

if($row["maxMa"] == null){
    $so = 1;
}else{
    $so =
    intval(substr($row["maxMa"],2))
    + 1;
}

$maDatVe =
"DD" .
str_pad(
$so,
3,
"0",
STR_PAD_LEFT
);

// ===== Sinh số ghế ngẫu nhiên không trùng =====

do{

    $chu = chr(rand(65,70)); // A -> F

    $soGhe = rand(1,30);

    $soGhe = $chu . $soGhe;

    $check = mysqli_query(
        $conn,
        "SELECT *
         FROM VEDADAT
         WHERE MaChuyenBay='$maChuyenBay'
         AND SoGhe='$soGhe'"
    );

}while(mysqli_num_rows($check) > 0);

// ===== Thêm vé =====

$ngayDat =
date("Y-m-d H:i:s");

$sql =
"INSERT INTO VEDADAT
(
MaDatVe,
ID_User,
MaHanhKhach,
MaChuyenBay,
HangVe,
SoGhe,
NgayDat,
TrangThai
)
VALUES
(
'$maDatVe',
'$idUser',
'$maHanhKhach',
'$maChuyenBay',
'$hangVe',
'$soGhe',
'$ngayDat',
'DaThanhToan'
)";

if(!mysqli_query($conn,$sql)){

    echo json_encode([
        "success" => false,
        "message" => mysqli_error($conn)
    ]);

    exit();
}
echo json_encode([
    "success" => true
]);
