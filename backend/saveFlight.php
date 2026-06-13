<?php

include "connect.php";
$macb = $_POST["macb"];
$mahang = $_POST["hangbay"];
$sanbaydi = $_POST["sanbaydi"];
$sanbayden = $_POST["sanbayden"];
$thoigian = $_POST["thoigian"];
$slghe = $_POST["slghe"];

$sql = "INSERT INTO chuyenbay
(MaChuyenBay, MaHang, SanBayDi, SanBayDen, GioKhoiHanh, SLGhe)
VALUES
('$macb', '$mahang', '$sanbaydi', '$sanbayden', '$thoigian', '$slghe')";

if(mysqli_query($conn, $sql)){

    echo "success";

}else{

    echo "error";
}

?>