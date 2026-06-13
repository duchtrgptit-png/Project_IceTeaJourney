<?php

include "connect.php";

$masb = $_POST["masb"];
$tensb = $_POST["tensb"];
$thanhpho = $_POST["thanhpho"];

$sql = "INSERT INTO sanbay
(MaSanBay, TenSanBay, ThanhPho)

VALUES

('$masb', '$tensb', '$thanhpho')";

if(mysqli_query($conn, $sql)){

    echo "success";

}else{

    echo "error";
}

?>