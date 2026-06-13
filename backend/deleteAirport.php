<?php
include "connect.php";

$masb = $_POST["masb"];

$sql = "DELETE FROM sanbay WHERE MaSanBay='$masb'";

if(mysqli_query($conn, $sql)){
    echo "success";
}else{
    echo "error";
}
?>  