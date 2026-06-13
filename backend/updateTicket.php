<?php

include "connect.php";

$madatve = $_POST["id"];
$hanhkhach = $_POST["passenger"];
$chuyenbay = $_POST["flight"];
$hangve = $_POST["class"];
$soghe = $_POST["seat"];
$trangthai = $_POST["status"];

$sql = "
UPDATE vedadat
SET
    MaHanhKhach='$hanhkhach',
    MaChuyenBay='$chuyenbay',
    HangVe='$hangve',
    SoGhe='$soghe',
    TrangThai='$trangthai'
WHERE MaDatVe='$madatve'
";

if(mysqli_query($conn, $sql)){

    echo "success";

}else{

    echo "error";
}

?>