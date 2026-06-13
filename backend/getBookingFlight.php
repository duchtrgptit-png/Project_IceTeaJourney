<?php

header("Content-Type: application/json");

include "connect.php";

$sql = "
SELECT
    cb.MaChuyenBay,
    cb.MaHang,
    cb.SanBayDi,
    cb.SanBayDen,
    cb.GioKhoiHanh,
    cb.SLGhe,

    hhk.TenHang,

    v.HangVe,
    v.Gia

FROM CHUYENBAY cb

LEFT JOIN HANGHANGKHONG hhk
ON cb.MaHang = hhk.MaHang

LEFT JOIN VE v
ON cb.MaChuyenBay = v.MaChuyenBay
";

$result = mysqli_query($conn, $sql);

$data = [];

while($row = mysqli_fetch_assoc($result)){

    $data[] = $row;
}

echo json_encode($data);