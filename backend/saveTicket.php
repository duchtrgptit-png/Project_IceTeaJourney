<?php

include "connect.php";

$madatve = $_POST["id"];
$iduser = $_POST["user"];
$hanhkhach = $_POST["passenger"];
$chuyenbay = $_POST["flight"];
$hangve = $_POST["class"];
$soghe = $_POST["seat"];

$sql = "INSERT INTO vedadat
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
    '$madatve',
    '$iduser',
    '$hanhkhach',
    '$chuyenbay',
    '$hangve',
    '$soghe',
    NOW(),
    'DaThanhToan'
)";

if(mysqli_query($conn, $sql)){

    echo "success";

}else{

    echo mysqli_error($conn);
}

?>