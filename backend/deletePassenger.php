<?php
include "connect.php";

$id = $_POST['id'];

$sql = "DELETE FROM hanhkhach WHERE MaHanhKhach='$id'";

if(mysqli_query($conn, $sql)){
    echo "success";
} else {
    echo "error";
}
?>