<?php
include "connect.php";

$macb = $_POST["macb"];

$sql = "DELETE FROM chuyenbay WHERE MaChuyenBay='$macb'";

if(mysqli_query($conn, $sql)){
    echo "success";
}else{
    echo "error";
}
?>