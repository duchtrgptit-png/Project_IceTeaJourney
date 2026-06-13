<?php

header("Content-Type: application/json");

include "connect.php";

$sql = "
SELECT
    MaDatVe,
    ID_User,
    MaHanhKhach,
    MaChuyenBay,
    HangVe,
    SoGhe,
    NgayDat,
    TrangThai
FROM vedadat
";

$result = mysqli_query($conn, $sql);

$data = [];

while($row = mysqli_fetch_assoc($result)){

    $data[] = $row;
}

echo json_encode($data);

?>