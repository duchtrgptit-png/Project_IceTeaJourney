-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Máy chủ: 127.0.0.1
-- Thời gian đã tạo: Th6 17, 2026 lúc 05:25 PM
-- Phiên bản máy phục vụ: 10.4.32-MariaDB
-- Phiên bản PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Cơ sở dữ liệu: `quanlychuyenbay`
--

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `chuyenbay`
--

CREATE TABLE `chuyenbay` (
  `MaChuyenBay` char(10) NOT NULL,
  `MaHang` char(10) NOT NULL,
  `SanBayDi` char(10) NOT NULL,
  `SanBayDen` char(10) NOT NULL,
  `GioKhoiHanh` datetime NOT NULL,
  `SLGhe` int(11) DEFAULT 100
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Đang đổ dữ liệu cho bảng `chuyenbay`
--

INSERT INTO `chuyenbay` (`MaChuyenBay`, `MaHang`, `SanBayDi`, `SanBayDen`, `GioKhoiHanh`, `SLGhe`) VALUES
('VJ001', 'VJA', 'HAN', 'SGN', '2026-05-28 13:15:00', 98),
('VJ002', 'VJA', 'SGN', 'HAN', '2026-05-29 16:45:00', 98),
('VN001', 'VNA', 'HAN', 'SGN', '2026-05-25 08:00:00', 98),
('VN002', 'VNA', 'HAN', 'SGN', '2026-05-26 07:30:00', 99),
('VN003', 'VNA', 'SGN', 'HAN', '2026-05-27 09:00:00', 99),
('VN004', 'VNA', 'HAN', 'SGN', '2026-05-30 20:00:00', 99);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `hanghangkhong`
--

CREATE TABLE `hanghangkhong` (
  `MaHang` char(10) NOT NULL,
  `TenHang` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Đang đổ dữ liệu cho bảng `hanghangkhong`
--

INSERT INTO `hanghangkhong` (`MaHang`, `TenHang`) VALUES
('BBA', 'BamBoo AirWays'),
('PA\n', 'Pacific Airlines'),
('VJA', 'VietJet Air'),
('VNA', 'Vietnam Airlines'),
('VTA\n', 'Vietravel Airlines');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `hanhkhach`
--

CREATE TABLE `hanhkhach` (
  `MaHanhKhach` char(10) NOT NULL,
  `HoTen` varchar(100) NOT NULL,
  `GioiTinh` varchar(10) DEFAULT NULL,
  `SoDienThoai` varchar(20) DEFAULT NULL,
  `SoHoChieu` varchar(50) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Đang đổ dữ liệu cho bảng `hanhkhach`
--

INSERT INTO `hanhkhach` (`MaHanhKhach`, `HoTen`, `GioiTinh`, `SoDienThoai`, `SoHoChieu`) VALUES
('HK001', 'Nguyễn Văn An', 'Nam', '0912345678', 'P123456789'),
('HK002', 'Trần Thị Bích Ngọc', 'Nữ', '0987654321', 'P987654321'),
('HK003', 'Lê Minh Hoàng', 'Nam', '0909123123', 'P112233445'),
('HK004', 'Phạm Thu Hà', 'Nữ', '0933445566', 'P556677889'),
('HK005', 'Nguyễn tuấn đức mạnh', 'Nam', '124365879', 'P132547698'),
('HK006', 'Nguyễn hồ thanh nga', 'Nữ', '0998877654', 'P2108200723');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `nguoidung`
--

CREATE TABLE `nguoidung` (
  `ID` int(11) NOT NULL,
  `HoTen` varchar(100) NOT NULL,
  `Email` varchar(100) NOT NULL,
  `MatKhau` varchar(100) NOT NULL,
  `VaiTro` enum('admin','user') DEFAULT 'user'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Đang đổ dữ liệu cho bảng `nguoidung`
--

INSERT INTO `nguoidung` (`ID`, `HoTen`, `Email`, `MatKhau`, `VaiTro`) VALUES
(1, 'Admin 1', 'admin1@gmail.com', '123456', 'admin'),
(2, 'Admin 2', 'admin2@gmail.com', '123456', 'admin'),
(3, 'Admin 3', 'admin3@gmail.com', '123456', 'admin'),
(4, 'duc\n        ', 'duc@gmail.com\n        ', '123456', 'user'),
(5, 'linh', 'linh@gmail.com', '123456', 'user'),
(6, 'manh', 'manh@gmail.com', '123456', 'user'),
(7, 'nga', 'nga@gmail.com', '123456', 'user'),
(8, 'phuc', 'phuc@gmail.com', '123456', 'user'),
(9, 'quan', 'quan@gmail.com', '123456', 'user'),
(10, 'hung', 'hung@gmail.com', '123456', 'user'),
(11, 'mai', 'mai@gmail.com', '123456', 'user'),
(12, 'nhung', 'nhung@gmail.com', '123456', 'user'),
(13, 'quang', 'quang@gmail.com', '123456', 'user');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `sanbay`
--

CREATE TABLE `sanbay` (
  `MaSanBay` char(10) NOT NULL,
  `TenSanBay` varchar(100) NOT NULL,
  `ThanhPho` varchar(100) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Đang đổ dữ liệu cho bảng `sanbay`
--

INSERT INTO `sanbay` (`MaSanBay`, `TenSanBay`, `ThanhPho`) VALUES
('HAN', 'Noi Bai', 'Ha Noi'),
('SGN', 'Tan Son Nhat', 'TP HCM'),
('VAD', 'Van Don', 'Quang Ninh'),
('VCL\n', 'Chu Lai\n        ', 'Quảng Nam');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `ve`
--

CREATE TABLE `ve` (
  `MaChuyenBay` char(10) NOT NULL,
  `HangVe` enum('PhoThong','ThuongGia') NOT NULL,
  `Gia` decimal(12,2) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Đang đổ dữ liệu cho bảng `ve`
--

INSERT INTO `ve` (`MaChuyenBay`, `HangVe`, `Gia`) VALUES
('VJ001', 'PhoThong', 1200000.00),
('VJ001', 'ThuongGia', 2500000.00),
('VJ002', 'PhoThong', 1250000.00),
('VJ002', 'ThuongGia', 2600000.00),
('VN001', 'PhoThong', 1500000.00),
('VN001', 'ThuongGia', 3000000.00),
('VN002', 'PhoThong', 1800000.00),
('VN002', 'ThuongGia', 3500000.00),
('VN003', 'PhoThong', 1750000.00),
('VN003', 'ThuongGia', 3400000.00),
('VN004', 'PhoThong', 2000000.00),
('VN004', 'ThuongGia', 3800000.00);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `vedadat`
--

CREATE TABLE `vedadat` (
  `MaDatVe` char(10) NOT NULL,
  `ID_User` int(11) NOT NULL,
  `MaHanhKhach` char(10) NOT NULL,
  `MaChuyenBay` char(10) NOT NULL,
  `HangVe` enum('PhoThong','ThuongGia') DEFAULT NULL,
  `SoGhe` varchar(10) DEFAULT NULL,
  `NgayDat` datetime DEFAULT NULL,
  `TrangThai` enum('ChoThanhToan','DaThanhToan','DaHuy') DEFAULT 'ChoThanhToan'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Đang đổ dữ liệu cho bảng `vedadat`
--

INSERT INTO `vedadat` (`MaDatVe`, `ID_User`, `MaHanhKhach`, `MaChuyenBay`, `HangVe`, `SoGhe`, `NgayDat`, `TrangThai`) VALUES
('DD001', 4, 'HK001', 'VN001', 'PhoThong', '12A', '2026-05-20 10:00:00', 'DaThanhToan'),
('DD002', 5, 'HK002', 'VN002', 'PhoThong', '12B', '2026-05-21 14:00:00', 'DaThanhToan'),
('DD003', 6, 'HK003', 'VN003', 'ThuongGia', '3A', '2026-05-22 09:00:00', 'DaThanhToan'),
('DD004', 7, 'HK004', 'VN004', 'ThuongGia', '4C', '2026-05-23 11:00:00', 'DaThanhToan'),
('DD005', 6, 'HK005', 'VJ001', 'PhoThong', NULL, '2026-06-13 16:09:38', 'DaThanhToan'),
('DD006', 7, 'HK006', 'VN001', 'ThuongGia', 'F1', '2026-06-13 16:24:09', 'DaThanhToan');

--
-- Bẫy `vedadat`
--
DELIMITER $$
CREATE TRIGGER `trg_GiamGhe` AFTER INSERT ON `vedadat` FOR EACH ROW BEGIN

    IF NEW.TrangThai='DaThanhToan' THEN

        UPDATE ChuyenBay
        SET SLGhe = SLGhe - 1
        WHERE MaChuyenBay = NEW.MaChuyenBay;

    END IF;

END
$$
DELIMITER ;
DELIMITER $$
CREATE TRIGGER `trg_TangGhe` AFTER UPDATE ON `vedadat` FOR EACH ROW BEGIN

    IF OLD.TrangThai='DaThanhToan'
       AND NEW.TrangThai='DaHuy' THEN

        UPDATE ChuyenBay
        SET SLGhe = SLGhe + 1
        WHERE MaChuyenBay = NEW.MaChuyenBay;

    END IF;

END
$$
DELIMITER ;

--
-- Chỉ mục cho các bảng đã đổ
--

--
-- Chỉ mục cho bảng `chuyenbay`
--
ALTER TABLE `chuyenbay`
  ADD PRIMARY KEY (`MaChuyenBay`),
  ADD KEY `MaHang` (`MaHang`),
  ADD KEY `SanBayDi` (`SanBayDi`),
  ADD KEY `SanBayDen` (`SanBayDen`);

--
-- Chỉ mục cho bảng `hanghangkhong`
--
ALTER TABLE `hanghangkhong`
  ADD PRIMARY KEY (`MaHang`);

--
-- Chỉ mục cho bảng `hanhkhach`
--
ALTER TABLE `hanhkhach`
  ADD PRIMARY KEY (`MaHanhKhach`);

--
-- Chỉ mục cho bảng `nguoidung`
--
ALTER TABLE `nguoidung`
  ADD PRIMARY KEY (`ID`),
  ADD UNIQUE KEY `Email` (`Email`);

--
-- Chỉ mục cho bảng `sanbay`
--
ALTER TABLE `sanbay`
  ADD PRIMARY KEY (`MaSanBay`);

--
-- Chỉ mục cho bảng `ve`
--
ALTER TABLE `ve`
  ADD PRIMARY KEY (`MaChuyenBay`,`HangVe`);

--
-- Chỉ mục cho bảng `vedadat`
--
ALTER TABLE `vedadat`
  ADD PRIMARY KEY (`MaDatVe`),
  ADD KEY `ID_User` (`ID_User`),
  ADD KEY `MaHanhKhach` (`MaHanhKhach`),
  ADD KEY `MaChuyenBay` (`MaChuyenBay`);

--
-- AUTO_INCREMENT cho các bảng đã đổ
--

--
-- AUTO_INCREMENT cho bảng `nguoidung`
--
ALTER TABLE `nguoidung`
  MODIFY `ID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=23;

--
-- Các ràng buộc cho các bảng đã đổ
--

--
-- Các ràng buộc cho bảng `chuyenbay`
--
ALTER TABLE `chuyenbay`
  ADD CONSTRAINT `chuyenbay_ibfk_1` FOREIGN KEY (`MaHang`) REFERENCES `hanghangkhong` (`MaHang`),
  ADD CONSTRAINT `chuyenbay_ibfk_2` FOREIGN KEY (`SanBayDi`) REFERENCES `sanbay` (`MaSanBay`),
  ADD CONSTRAINT `chuyenbay_ibfk_3` FOREIGN KEY (`SanBayDen`) REFERENCES `sanbay` (`MaSanBay`);

--
-- Các ràng buộc cho bảng `ve`
--
ALTER TABLE `ve`
  ADD CONSTRAINT `ve_ibfk_1` FOREIGN KEY (`MaChuyenBay`) REFERENCES `chuyenbay` (`MaChuyenBay`);

--
-- Các ràng buộc cho bảng `vedadat`
--
ALTER TABLE `vedadat`
  ADD CONSTRAINT `vedadat_ibfk_1` FOREIGN KEY (`ID_User`) REFERENCES `nguoidung` (`ID`),
  ADD CONSTRAINT `vedadat_ibfk_2` FOREIGN KEY (`MaHanhKhach`) REFERENCES `hanhkhach` (`MaHanhKhach`),
  ADD CONSTRAINT `vedadat_ibfk_3` FOREIGN KEY (`MaChuyenBay`) REFERENCES `chuyenbay` (`MaChuyenBay`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
