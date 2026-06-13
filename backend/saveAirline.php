<?php

include "connect.php";

$mahang = $_POST["mahang"];
$tenhang = $_POST["tenhang"];

$sql = "INSERT INTO hanghangkhong
(MaHang, TenHang)

VALUES

('$mahang', '$tenhang')";

if(mysqli_query($conn, $sql)){

    echo "success";

}else{

    echo "error";
}

?>