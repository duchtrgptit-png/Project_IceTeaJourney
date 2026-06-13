<?php
include "connect.php";

$mahang = $_POST["mahang"];

$sql = "DELETE FROM hanghangkhong WHERE MaHang='$mahang'";

if(mysqli_query($conn, $sql)){
    echo "success";
}else{
    echo "error";
}
?>