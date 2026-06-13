<?php

header("Content-Type: application/json");

include "connect.php";

$sql = "SELECT * FROM nguoidung";

$result = mysqli_query($conn, $sql);

$users = [];

while($row = mysqli_fetch_assoc($result)){

    $users[] = $row;
}

echo json_encode($users);

?>