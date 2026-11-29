-- phpMyAdmin SQL Dump
-- version 5.2.3
-- https://www.phpmyadmin.net/
--
-- Máy chủ: 127.0.0.1:3306
-- Thời gian đã tạo: Th10 29, 2026 lúc 09:04 AM
-- Phiên bản máy phục vụ: 8.4.7
-- Phiên bản PHP: 8.3.28

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Cơ sở dữ liệu: `auracraft_db`
--

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `association_rules`
--

DROP TABLE IF EXISTS `association_rules`;
CREATE TABLE IF NOT EXISTS `association_rules` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `antecedent_product_id` bigint NOT NULL,
  `confidence_value` double NOT NULL,
  `consequent_product_id` bigint NOT NULL,
  `created_at` datetime(6) DEFAULT NULL,
  `lift_value` double NOT NULL,
  `rule_explanation` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `support_value` double NOT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_ar_antecedent` (`antecedent_product_id`),
  KEY `idx_ar_consequent` (`consequent_product_id`)
) ENGINE=InnoDB AUTO_INCREMENT=25 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `association_rules`
--

INSERT INTO `association_rules` (`id`, `antecedent_product_id`, `confidence_value`, `consequent_product_id`, `created_at`, `lift_value`, `rule_explanation`, `support_value`) VALUES
(1, 5, 1, 10, '2026-11-29 08:47:48.932573', 12.5, '100% khách hàng mua \'Armlet Bohemian Vintage bắp tay\' đã mua kèm \'Vòng tay bắp cá tính mạ vàng cổ\' (Lift 12,5x)', 0.08),
(2, 10, 1, 5, '2026-11-29 08:47:48.938872', 12.5, '100% khách hàng mua \'Vòng tay bắp cá tính mạ vàng cổ\' đã mua kèm \'Armlet Bohemian Vintage bắp tay\' (Lift 12,5x)', 0.08),
(3, 6, 1, 11, '2026-11-29 08:47:48.940858', 12.5, '100% khách hàng mua \'Vòng bụng hạt cườm đi biển Beachy\' đã mua kèm \'Vòng bụng đi biển ngọc trai nhân tạo\' (Lift 12,5x)', 0.08),
(4, 11, 1, 6, '2026-11-29 08:47:48.941855', 12.5, '100% khách hàng mua \'Vòng bụng đi biển ngọc trai nhân tạo\' đã mua kèm \'Vòng bụng hạt cườm đi biển Beachy\' (Lift 12,5x)', 0.08),
(5, 8, 1, 14, '2026-11-29 08:47:48.942857', 5, '100% khách hàng mua \'Dây chuyền đá quý thạch anh khói\' đã mua kèm \'Dây chuyền bạc 925 cỏ 4 lá may mắn\' (Lift 5,0x)', 0.08),
(6, 14, 0.39999999999999997, 8, '2026-11-29 08:47:48.944857', 4.999999999999999, '40% khách hàng mua \'Dây chuyền bạc 925 cỏ 4 lá may mắn\' đã mua kèm \'Dây chuyền đá quý thạch anh khói\' (Lift 5,0x)', 0.08),
(7, 7, 0.33333333333333337, 12, '2026-11-29 08:47:48.945856', 4.166666666666667, '33% khách hàng mua \'Dây đeo điện thoại handmade pastel\' đã mua kèm \'Dây đeo điện thoại hạt cườm ngôi sao\' (Lift 4,2x)', 0.08),
(8, 12, 1, 7, '2026-11-29 08:47:48.946855', 4.166666666666667, '100% khách hàng mua \'Dây đeo điện thoại hạt cườm ngôi sao\' đã mua kèm \'Dây đeo điện thoại handmade pastel\' (Lift 4,2x)', 0.08),
(9, 4, 0.19999999999999998, 15, '2026-11-29 08:47:48.947858', 4.999999999999999, '20% khách hàng mua \'Lắc chân chuông bạc handmade mạ vàng\' đã mua kèm \'Lắc chân vintage đính chuông gió\' (Lift 5,0x)', 0.04),
(10, 15, 1, 4, '2026-11-29 08:47:48.948855', 5, '100% khách hàng mua \'Lắc chân vintage đính chuông gió\' đã mua kèm \'Lắc chân chuông bạc handmade mạ vàng\' (Lift 5,0x)', 0.04),
(11, 19, 1, 20, '2026-11-29 08:47:48.949869', 12.5, '100% khách hàng mua \'Bó hoa len hướng dương móc tay\' đã mua kèm \'Kẹp tóc hoa len móc pastel handmade\' (Lift 12,5x)', 0.08),
(12, 20, 1, 19, '2026-11-29 08:47:48.950856', 12.5, '100% khách hàng mua \'Kẹp tóc hoa len móc pastel handmade\' đã mua kèm \'Bó hoa len hướng dương móc tay\' (Lift 12,5x)', 0.08),
(13, 3, 1, 4, '2026-11-29 08:47:48.950856', 5, '100% khách hàng mua \'Dây chuyền mặt trăng thạch anh\' đã mua kèm \'Lắc chân chuông bạc handmade mạ vàng\' (Lift 5,0x)', 0.08),
(14, 4, 0.39999999999999997, 3, '2026-11-29 08:47:48.951868', 4.999999999999999, '40% khách hàng mua \'Lắc chân chuông bạc handmade mạ vàng\' đã mua kèm \'Dây chuyền mặt trăng thạch anh\' (Lift 5,0x)', 0.08),
(15, 1, 1, 7, '2026-11-29 08:47:48.952855', 4.166666666666667, '100% khách hàng mua \'Vòng tay hạt gỗ thơm & Charm bạc\' đã mua kèm \'Dây đeo điện thoại handmade pastel\' (Lift 4,2x)', 0.16),
(16, 7, 0.6666666666666667, 1, '2026-11-29 08:47:48.953857', 4.166666666666667, '67% khách hàng mua \'Dây đeo điện thoại handmade pastel\' đã mua kèm \'Vòng tay hạt gỗ thơm & Charm bạc\' (Lift 4,2x)', 0.16),
(17, 2, 1, 16, '2026-11-29 08:47:48.954863', 25, '100% khách hàng mua \'Vòng tay dây da charm hoa\' đã mua kèm \'Vòng tay ngọc trai nước ngọt baroque\' (Lift 25,0x)', 0.04),
(18, 16, 1, 2, '2026-11-29 08:47:48.955855', 25, '100% khách hàng mua \'Vòng tay ngọc trai nước ngọt baroque\' đã mua kèm \'Vòng tay dây da charm hoa\' (Lift 25,0x)', 0.04),
(19, 13, 1, 14, '2026-11-29 08:47:48.956886', 5, '100% khách hàng mua \'Vòng tay chỉ đỏ may mắn charm tỳ hưu\' đã mua kèm \'Dây chuyền bạc 925 cỏ 4 lá may mắn\' (Lift 5,0x)', 0.12),
(20, 14, 0.6, 13, '2026-11-29 08:47:48.957859', 5, '60% khách hàng mua \'Dây chuyền bạc 925 cỏ 4 lá may mắn\' đã mua kèm \'Vòng tay chỉ đỏ may mắn charm tỳ hưu\' (Lift 5,0x)', 0.12),
(21, 17, 1, 18, '2026-11-29 08:47:48.957859', 12.5, '100% khách hàng mua \'Gấu bông len móc thỏ tai dài pastel\' đã mua kèm \'Móc khóa gấu bông len mini dễ thương\' (Lift 12,5x)', 0.08),
(22, 18, 1, 17, '2026-11-29 08:47:48.958872', 12.5, '100% khách hàng mua \'Móc khóa gấu bông len mini dễ thương\' đã mua kèm \'Gấu bông len móc thỏ tai dài pastel\' (Lift 12,5x)', 0.08),
(23, 4, 0.39999999999999997, 9, '2026-11-29 08:47:48.959860', 4.999999999999999, '40% khách hàng mua \'Lắc chân chuông bạc handmade mạ vàng\' đã mua kèm \'Lắc chân biển vỏ ốc & chuông đồng\' (Lift 5,0x)', 0.08),
(24, 9, 1, 4, '2026-11-29 08:47:48.960862', 5, '100% khách hàng mua \'Lắc chân biển vỏ ốc & chuông đồng\' đã mua kèm \'Lắc chân chuông bạc handmade mạ vàng\' (Lift 5,0x)', 0.08);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `cart_items`
--

DROP TABLE IF EXISTS `cart_items`;
CREATE TABLE IF NOT EXISTS `cart_items` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `custom_notes` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `quantity` int NOT NULL,
  `product_id` bigint DEFAULT NULL,
  `user_id` bigint NOT NULL,
  PRIMARY KEY (`id`),
  KEY `FK1re40cjegsfvw58xrkdp6bac6` (`product_id`),
  KEY `FK709eickf3kc0dujx3ub9i7btf` (`user_id`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `cart_items`
--

INSERT INTO `cart_items` (`id`, `custom_notes`, `quantity`, `product_id`, `user_id`) VALUES
(1, '', 1, 2, 9),
(2, '', 1, 1, 9);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `cart_sessions`
--

DROP TABLE IF EXISTS `cart_sessions`;
CREATE TABLE IF NOT EXISTS `cart_sessions` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `created_at` datetime(6) DEFAULT NULL,
  `last_activity_at` datetime(6) DEFAULT NULL,
  `order_id` bigint DEFAULT NULL,
  `status` varchar(30) COLLATE utf8mb4_unicode_ci NOT NULL,
  `user_id` bigint NOT NULL,
  PRIMARY KEY (`id`),
  KEY `FKiodoiiwwxjamio9cyxe3xpuki` (`user_id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `cart_sessions`
--

INSERT INTO `cart_sessions` (`id`, `created_at`, `last_activity_at`, `order_id`, `status`, `user_id`) VALUES
(1, '2026-11-22 19:30:00.000000', '2026-11-22 20:00:00.000000', NULL, 'ABANDONED', 7),
(2, '2026-11-23 20:45:00.000000', '2026-11-23 21:15:00.000000', NULL, 'ABANDONED', 8),
(3, '2026-11-24 17:30:00.000000', '2026-11-24 18:00:00.000000', NULL, 'ABANDONED', 7),
(4, '2026-11-29 08:43:00.236180', '2026-11-29 08:43:42.531207', NULL, 'ACTIVE', 9);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `cart_session_items`
--

DROP TABLE IF EXISTS `cart_session_items`;
CREATE TABLE IF NOT EXISTS `cart_session_items` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `added_at` datetime(6) DEFAULT NULL,
  `quantity` int NOT NULL,
  `cart_session_id` bigint NOT NULL,
  `product_id` bigint NOT NULL,
  PRIMARY KEY (`id`),
  KEY `FKj1rl09qs25jnj9or90wk9wble` (`cart_session_id`),
  KEY `FKmcsqvgp4em4hnixp0lxmkgiri` (`product_id`)
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `cart_session_items`
--

INSERT INTO `cart_session_items` (`id`, `added_at`, `quantity`, `cart_session_id`, `product_id`) VALUES
(1, '2026-11-22 19:31:00.000000', 1, 1, 19),
(2, '2026-11-22 19:32:00.000000', 1, 1, 20),
(3, '2026-11-23 20:46:00.000000', 1, 2, 7),
(4, '2026-11-23 20:47:00.000000', 1, 2, 12),
(5, '2026-11-24 17:31:00.000000', 1, 3, 15),
(6, '2026-11-24 17:32:00.000000', 1, 3, 4),
(8, '2026-11-29 08:43:42.537205', 1, 4, 2),
(9, '2026-11-29 08:43:42.539203', 1, 4, 1);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `categories`
--

DROP TABLE IF EXISTS `categories`;
CREATE TABLE IF NOT EXISTS `categories` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `slug` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UK_oul14ho7bctbefv8jywp5v3i2` (`slug`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `categories`
--

INSERT INTO `categories` (`id`, `name`, `slug`) VALUES
(1, 'Vòng tay & Lắc', 'vong-tay-lac'),
(2, 'Gấu bông & Đồ len', 'gau-bong-do-len'),
(3, 'Dây chuyền & Mặt đá', 'day-chuyen-mat-da'),
(4, 'Phụ kiện Handmade', 'phu-kien-handmade');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `orders`
--

DROP TABLE IF EXISTS `orders`;
CREATE TABLE IF NOT EXISTS `orders` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `created_at` datetime(6) DEFAULT NULL,
  `order_code` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `payment_method` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `payment_status` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `recipient_name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `recipient_phone` varchar(20) COLLATE utf8mb4_unicode_ci NOT NULL,
  `shipping_address` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `status` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `total_amount` decimal(12,2) NOT NULL,
  `buyer_id` bigint NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UK_dhk2umg8ijjkg4njg6891trit` (`order_code`),
  KEY `FKhtx3insd5ge6w486omk4fnk54` (`buyer_id`)
) ENGINE=InnoDB AUTO_INCREMENT=23 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `orders`
--

INSERT INTO `orders` (`id`, `created_at`, `order_code`, `payment_method`, `payment_status`, `recipient_name`, `recipient_phone`, `shipping_address`, `status`, `total_amount`, `buyer_id`) VALUES
(1, '2026-11-12 10:20:00.000000', 'ORD-20261010-01', 'VNPAY', 'PAID', 'Hoàng Khang', '0987654321', 'Số 45, Đường 3/2, Quận 10, TP.HCM', 'COMPLETED', 330000.00, 7),
(2, '2026-11-13 11:45:00.000000', 'ORD-20261011-01', 'VNPAY', 'PAID', 'Mai Thị Lan', '0978123456', '12 Nguyễn Trãi, Quận 5, TP.HCM', 'COMPLETED', 570000.00, 8),
(3, '2026-11-14 15:30:00.000000', 'ORD-20261013-01', 'COD', 'PAID', 'Hoàng Khang', '0987654321', 'Số 45, Đường 3/2, Quận 10, TP.HCM', 'COMPLETED', 210000.00, 7),
(4, '2026-11-15 09:10:00.000000', 'ORD-20261014-01', 'VNPAY', 'PAID', 'Mai Thị Lan', '0978123456', '88 Cầu Giấy, Hà Nội', 'COMPLETED', 1000000.00, 8),
(5, '2026-11-16 14:00:00.000000', 'ORD-20261015-01', 'VNPAY', 'PAID', 'Hoàng Khang', '0987654321', 'Số 45, Đường 3/2, Quận 10, TP.HCM', 'COMPLETED', 420000.00, 7),
(6, '2026-11-17 16:50:00.000000', 'ORD-20261016-01', 'COD', 'PAID', 'Mai Thị Lan', '0978123456', '24 Lý Tự Trọng, Quận 1, TP.HCM', 'COMPLETED', 410000.00, 8),
(7, '2026-11-18 11:15:00.000000', 'ORD-20261017-01', 'VNPAY', 'PAID', 'Hoàng Khang', '0987654321', 'Số 45, Đường 3/2, Quận 10, TP.HCM', 'COMPLETED', 649000.00, 7),
(8, '2026-11-19 13:40:00.000000', 'ORD-20261019-01', 'VNPAY', 'PAID', 'Mai Thị Lan', '0978123456', '50 Hùng Vương, Đà Nẵng', 'COMPLETED', 330000.00, 8),
(9, '2026-11-20 10:05:00.000000', 'ORD-20261021-01', 'VNPAY', 'PAID', 'Hoàng Khang', '0987654321', 'Số 45, Đường 3/2, Quận 10, TP.HCM', 'SHIPPING', 415000.00, 7),
(10, '2026-11-21 09:30:00.000000', 'ORD-20261121-01', 'VNPAY', 'PAID', 'Mai Thị Lan', '0978123456', '12 Nguyễn Trãi, Quận 5, TP.HCM', 'COMPLETED', 325000.00, 8),
(11, '2026-11-21 14:20:00.000000', 'ORD-20261121-02', 'MOMO', 'PAID', 'Hoàng Khang', '0987654321', 'Số 45, Đường 3/2, Quận 10, TP.HCM', 'COMPLETED', 275000.00, 7),
(12, '2026-11-22 10:15:00.000000', 'ORD-20261122-01', 'VNPAY', 'PAID', 'Mai Thị Lan', '0978123456', '88 Cầu Giấy, Hà Nội', 'COMPLETED', 390000.00, 8),
(13, '2026-11-22 17:45:00.000000', 'ORD-20261122-02', 'BANKING', 'PAID', 'Hoàng Khang', '0987654321', 'Số 45, Đường 3/2, Quận 10, TP.HCM', 'COMPLETED', 649000.00, 7),
(14, '2026-11-23 11:00:00.000000', 'ORD-20261123-01', 'VNPAY', 'PAID', 'Mai Thị Lan', '0978123456', '24 Lý Tự Trọng, Quận 1, TP.HCM', 'COMPLETED', 1000000.00, 8),
(15, '2026-11-23 19:20:00.000000', 'ORD-20261123-02', 'MOMO', 'PAID', 'Hoàng Khang', '0987654321', 'Số 45, Đường 3/2, Quận 10, TP.HCM', 'COMPLETED', 325000.00, 7),
(16, '2026-11-24 08:45:00.000000', 'ORD-20261124-01', 'VNPAY', 'PAID', 'Mai Thị Lan', '0978123456', '50 Hùng Vương, Đà Nẵng', 'COMPLETED', 250000.00, 8),
(17, '2026-11-24 15:10:00.000000', 'ORD-20261124-02', 'COD', 'PAID', 'Hoàng Khang', '0987654321', 'Số 45, Đường 3/2, Quận 10, TP.HCM', 'CRAFTING', 570000.00, 7),
(18, '2026-11-25 10:30:00.000000', 'ORD-20261125-01', 'VNPAY', 'PAID', 'Mai Thị Lan', '0978123456', '12 Nguyễn Trãi, Quận 5, TP.HCM', 'COMPLETED', 410000.00, 8),
(19, '2026-11-25 16:00:00.000000', 'ORD-20261125-02', 'MOMO', 'PAID', 'Hoàng Khang', '0987654321', 'Số 45, Đường 3/2, Quận 10, TP.HCM', 'COMPLETED', 175000.00, 7),
(20, '2026-11-25 20:15:00.000000', 'ORD-20261125-03', 'VNPAY', 'PAID', 'Mai Thị Lan', '0978123456', '88 Cầu Giấy, Hà Nội', 'COMPLETED', 275000.00, 8),
(21, '2026-11-26 09:00:00.000000', 'ORD-20261126-01', 'VNPAY', 'PAID', 'Hoàng Khang', '0987654321', 'Số 45, Đường 3/2, Quận 10, TP.HCM', 'PENDING', 649000.00, 7),
(22, '2026-11-26 11:30:00.000000', 'ORD-20261126-02', 'BANKING', 'PAID', 'Mai Thị Lan', '0978123456', '24 Lý Tự Trọng, Quận 1, TP.HCM', 'CRAFTING', 390000.00, 8);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `order_items`
--

DROP TABLE IF EXISTS `order_items`;
CREATE TABLE IF NOT EXISTS `order_items` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `custom_notes` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `quantity` int NOT NULL,
  `unit_price` decimal(12,2) NOT NULL,
  `order_id` bigint NOT NULL,
  `product_id` bigint DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `FKbioxgbv59vetrxe0ejfubep1w` (`order_id`),
  KEY `FKocimc7dtr037rh4ls4l95nlfi` (`product_id`)
) ENGINE=InnoDB AUTO_INCREMENT=45 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `order_items`
--

INSERT INTO `order_items` (`id`, `custom_notes`, `quantity`, `unit_price`, `order_id`, `product_id`) VALUES
(1, 'Charm hoa cúc Ý', 2, 120000.00, 1, 1),
(2, 'Tặng kèm bạn gái', 1, 90000.00, 1, 7),
(3, 'Dây dài 45cm', 1, 350000.00, 2, 3),
(4, 'Lắc chân chuông bạc', 1, 220000.00, 2, 4),
(5, 'Gỗ trầm thơm tự nhiên', 1, 120000.00, 3, 1),
(6, 'Dây đeo pastel', 1, 90000.00, 3, 7),
(7, 'Thạch anh khói', 1, 450000.00, 4, 8),
(8, 'Cỏ 4 lá may mắn', 1, 550000.00, 4, 14),
(9, 'Khắc chữ Khang', 2, 120000.00, 5, 1),
(10, 'Dây đeo điện thoại đôi', 2, 90000.00, 5, 7),
(11, 'Lắc chuông vintage', 1, 220000.00, 6, 4),
(12, 'Lắc vỏ ốc biển', 1, 190000.00, 6, 9),
(13, 'Vòng chỉ đỏ tỳ hưu', 1, 99000.00, 7, 13),
(14, 'Cỏ 4 lá may mắn', 1, 550000.00, 7, 14),
(15, 'Vòng tay charm bạc', 2, 120000.00, 8, 1),
(16, 'Dây treo điện thoại', 1, 90000.00, 8, 7),
(17, 'Dây da charm hoa', 1, 95000.00, 9, 2),
(18, 'Ngọc trai baroque', 1, 320000.00, 9, 16),
(19, 'Thỏ len pastel', 1, 250000.00, 10, 17),
(20, 'Móc khóa gấu len', 1, 75000.00, 10, 18),
(21, 'Vòng bụng hạt cườm', 1, 130000.00, 11, 6),
(22, 'Vòng bụng ngọc trai', 1, 145000.00, 11, 11),
(23, 'Armlet Bohemian', 1, 180000.00, 12, 5),
(24, 'Armlet xoắn ốc', 1, 210000.00, 12, 10),
(25, 'Chỉ đỏ may mắn', 1, 99000.00, 13, 13),
(26, 'Dây chuyền cỏ 4 lá', 1, 550000.00, 13, 14),
(27, 'Thạch anh khói', 1, 450000.00, 14, 8),
(28, 'Dây chuyền bạc 925', 1, 550000.00, 14, 14),
(29, 'Gấu len thỏ', 1, 250000.00, 15, 17),
(30, 'Móc khóa gấu mini', 1, 75000.00, 15, 18),
(31, 'Hoa hướng dương len', 1, 185000.00, 16, 19),
(32, 'Kẹp tóc hoa len', 1, 65000.00, 16, 20),
(33, 'Mặt trăng thạch anh', 1, 350000.00, 17, 3),
(34, 'Lắc chân chuông bạc', 1, 220000.00, 17, 4),
(35, 'Lắc chân chuông bạc', 1, 220000.00, 18, 4),
(36, 'Lắc chân vỏ ốc', 1, 190000.00, 18, 9),
(37, 'Dây đeo pastel', 1, 90000.00, 19, 7),
(38, 'Dây đeo ngôi sao', 1, 85000.00, 19, 12),
(39, 'Vòng bụng Beachy', 1, 130000.00, 20, 6),
(40, 'Vòng bụng ngọc trai', 1, 145000.00, 20, 11),
(41, 'Chỉ đỏ may mắn', 1, 99000.00, 21, 13),
(42, 'Dây chuyền cỏ 4 lá', 1, 550000.00, 21, 14),
(43, 'Armlet Bohemian', 1, 180000.00, 22, 5),
(44, 'Armlet xoắn ốc', 1, 210000.00, 22, 10);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `products`
--

DROP TABLE IF EXISTS `products`;
CREATE TABLE IF NOT EXISTS `products` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `category_id` int NOT NULL,
  `color` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` datetime(6) DEFAULT NULL,
  `description` text COLLATE utf8mb4_unicode_ci,
  `is_customizable` bit(1) NOT NULL,
  `name` varchar(200) COLLATE utf8mb4_unicode_ci NOT NULL,
  `old_price` decimal(12,2) DEFAULT NULL,
  `price` decimal(12,2) NOT NULL,
  `status` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `stock_quantity` int NOT NULL,
  `thumbnail_url` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `artisan_id` bigint NOT NULL,
  PRIMARY KEY (`id`),
  KEY `FKmccqkuxfs3co4bp0fwbmo0w7x` (`artisan_id`)
) ENGINE=InnoDB AUTO_INCREMENT=21 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `products`
--

INSERT INTO `products` (`id`, `category_id`, `color`, `created_at`, `description`, `is_customizable`, `name`, `old_price`, `price`, `status`, `stock_quantity`, `thumbnail_url`, `artisan_id`) VALUES
(1, 1, 'Nâu gỗ', '2026-10-01 08:30:00.000000', 'Vòng tay làm thủ công từ hạt gỗ trầm thơm tự nhiên, phối cùng charm bạc 925.', b'1', 'Vòng tay hạt gỗ thơm & Charm bạc', 150000.00, 120000.00, 'ACTIVE', 25, 'assets/img/products/bracelet_01.jpg', 2),
(2, 1, 'Nâu pastel', '2026-10-03 09:15:00.000000', 'Dây da bò thật phối charm hoa mini, dễ phối đồ hằng ngày phong cách vintage.', b'0', 'Vòng tay dây da charm hoa', NULL, 95000.00, 'ACTIVE', 30, 'assets/img/products/bracelet_02.jpg', 2),
(3, 3, 'Bạc sáng', '2026-10-05 10:00:00.000000', 'Mặt trăng khuyết bạc Ý 925 đính đá thạch anh tự nhiên thanh khiết.', b'1', 'Dây chuyền mặt trăng thạch anh', 390000.00, 350000.00, 'ACTIVE', 15, 'assets/img/products/necklace_02.jpg', 2),
(4, 1, 'Vàng kim', '2026-10-06 11:30:00.000000', 'Lắc chân vintage đính chuông bạc phong thủy kêu leng keng vui tai.', b'1', 'Lắc chân chuông bạc handmade mạ vàng', 260000.00, 220000.00, 'ACTIVE', 20, 'assets/img/products/anket_01.jpg', 2),
(5, 1, 'Đồng cổ', '2026-10-07 09:15:00.000000', 'Vòng đeo bắp tay phong cách Bohemian cá tính, chế tác từ đồng cổ uốn lượn sắc sảo.', b'0', 'Armlet Bohemian Vintage bắp tay', 210000.00, 180000.00, 'ACTIVE', 18, 'assets/img/products/armlet_01.jpg', 4),
(6, 1, 'Pastel', '2026-10-08 14:20:00.000000', 'Vòng bụng hạt cườm sắc màu rực rỡ, thích hợp cho các chuyến du lịch biển mùa hè.', b'1', 'Vòng bụng hạt cườm đi biển Beachy', 160000.00, 130000.00, 'ACTIVE', 30, 'assets/img/products/belly_01.jpg', 2),
(7, 4, 'Hồng kem', '2026-10-09 16:45:00.000000', 'Dây strap treo điện thoại đính hạt cườm hoa cúc và trái tim pastel siêu dễ thương.', b'1', 'Dây đeo điện thoại handmade pastel', 110000.00, 90000.00, 'ACTIVE', 50, 'assets/img/products/phoneStrap_01.jpg', 4),
(8, 3, 'Nâu khói', '2026-10-10 13:10:00.000000', 'Dây chuyền bạc 925 đính đá quý thạch anh khói chế tác đa giác cắt lấp lánh.', b'1', 'Dây chuyền đá quý thạch anh khói', 500000.00, 450000.00, 'ACTIVE', 10, 'assets/img/products/necklace_03.jpg', 2),
(9, 1, 'Nâu vỏ ốc', '2026-10-10 14:00:00.000000', 'Lắc chân bện sợi chống nước phối vỏ ốc tự nhiên và chuông đồng vintage đi biển.', b'0', 'Lắc chân biển vỏ ốc & chuông đồng', 220000.00, 190000.00, 'ACTIVE', 22, 'assets/img/products/anket_02.jpg', 2),
(10, 1, 'Vàng cổ', '2026-10-11 15:30:00.000000', 'Armlet xoắn ốc phong cách Hy Lạp cổ đại Bohemian, điều chỉnh độ rộng linh hoạt.', b'0', 'Vòng tay bắp cá tính mạ vàng cổ', 250000.00, 210000.00, 'ACTIVE', 16, 'assets/img/products/armlet_02.jpg', 4),
(11, 1, 'Trắng kem', '2026-10-12 16:15:00.000000', 'Chuỗi vòng bụng ngọc trai nhỏ duyên dáng tôn vòng eo phái đẹp đi biển.', b'1', 'Vòng bụng đi biển ngọc trai nhân tạo', 170000.00, 145000.00, 'ACTIVE', 25, 'assets/img/products/belly_02.jpg', 2),
(12, 4, 'Xanh pastel', '2026-10-13 17:00:00.000000', 'Dây treo điện thoại đính hạt cườm ngôi sao dạ quang pastel phát sáng nhẹ ban đêm.', b'0', 'Dây đeo điện thoại hạt cườm ngôi sao', 100000.00, 85000.00, 'ACTIVE', 35, 'assets/img/products/phoneStrap_02.jpg', 4),
(13, 1, 'Đỏ ruby', '2026-10-14 09:20:00.000000', 'Vòng chỉ đỏ may mắn tết thủ công cầu bình an tài lộc, đính charm tỳ hưu bạc 925.', b'1', 'Vòng tay chỉ đỏ may mắn charm tỳ hưu', 120000.00, 99000.00, 'ACTIVE', 40, 'assets/img/products/bracelet_03.jpg', 2),
(14, 3, 'Bạc sáng', '2026-10-15 10:45:00.000000', 'Dây chuyền sợi mảnh thanh lịch, mặt cỏ bốn lá may mắn xoay tròn đính đá zircon lấp lánh.', b'1', 'Dây chuyền bạc 925 cỏ 4 lá may mắn', 620000.00, 550000.00, 'ACTIVE', 15, 'assets/img/products/necklace_04.jpg', 2),
(15, 1, 'Bạc mờ', '2026-10-16 11:10:00.000000', 'Lắc chân bạc phong cách mộc mạc nhẹ nhàng, tôn dáng cổ chân thon thả.', b'0', 'Lắc chân vintage đính chuông gió', 190000.00, 160000.00, 'ACTIVE', 19, 'assets/img/products/anket_03.jpg', 2),
(16, 1, 'Trắng ngọc', '2026-10-17 14:00:00.000000', 'Vòng tay chuỗi ngọc trai nuôi nước ngọt dáng baroque tự nhiên độc bản, khóa bạc 925.', b'1', 'Vòng tay ngọc trai nước ngọt baroque', 380000.00, 320000.00, 'ACTIVE', 11, 'assets/img/products/bracelet_04.jpg', 2),
(17, 2, 'Kem sữa', '2026-10-18 09:00:00.000000', 'Thú bông đan móc thủ công bằng len milk cotton mềm mịn an toàn cho da, quà tặng sinh nhật.', b'1', 'Gấu bông len móc thỏ tai dài pastel', 290000.00, 250000.00, 'ACTIVE', 20, 'assets/img/products/bracelet_05.jpg', 3),
(18, 2, 'Nâu sữa', '2026-10-19 10:00:00.000000', 'Móc khóa thú len móc tay hình gấu nhỏ xinh treo balo, túi xách, quà tặng bạn thân.', b'0', 'Móc khóa gấu bông len mini dễ thương', 95000.00, 75000.00, 'ACTIVE', 45, 'assets/img/products/phoneStrap_03.jpg', 3),
(19, 2, 'Vàng nâu', '2026-10-20 11:00:00.000000', 'Hoa hướng dương đan móc len thủ công bền đẹp mãi mãi, gói giấy kraft vintage tặng người thương.', b'1', 'Bó hoa len hướng dương móc tay', 220000.00, 185000.00, 'ACTIVE', 18, 'assets/img/products/necklace_05.jpg', 3),
(20, 4, 'Hồng pastel', '2026-10-21 12:00:00.000000', 'Bộ kẹp tóc hoa cúc đan len nhiều màu pastel nhẹ nhàng phong cách Hàn Quốc.', b'0', 'Kẹp tóc hoa len móc pastel handmade', 80000.00, 65000.00, 'ACTIVE', 60, 'assets/img/products/belly_03.jpg', 3);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `product_images`
--

DROP TABLE IF EXISTS `product_images`;
CREATE TABLE IF NOT EXISTS `product_images` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `image_url` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `is_primary` bit(1) NOT NULL,
  `product_id` bigint NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `users`
--

DROP TABLE IF EXISTS `users`;
CREATE TABLE IF NOT EXISTS `users` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `avatar_url` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` datetime(6) DEFAULT NULL,
  `email` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `full_name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `introduction` text COLLATE utf8mb4_unicode_ci,
  `otp_attempts` int NOT NULL,
  `password` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `phone` varchar(20) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `portfolio_url` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `reset_token` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `reset_token_expiry` datetime(6) DEFAULT NULL,
  `role` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `status` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `updated_at` datetime(6) DEFAULT NULL,
  `username` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UK_6dotkott2kjsp8vw4d0m25fb7` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `users`
--

INSERT INTO `users` (`id`, `avatar_url`, `created_at`, `email`, `full_name`, `introduction`, `otp_attempts`, `password`, `phone`, `portfolio_url`, `reset_token`, `reset_token_expiry`, `role`, `status`, `updated_at`, `username`) VALUES
(1, NULL, '2026-11-29 14:44:27.000000', 'admin@auracraft.vn', 'Quản Trị Viên', 'Quản trị viên hệ thống sàn thủ công AuraCraft.', 0, '$2a$10$WJwoxip.dLnk3Fs9dy15ae2AzwzbeHzMVy6Ojp1MZHCtW.C/vj8Vm', '0901234567', NULL, NULL, NULL, 'ROLE_ADMIN', 'ACTIVE', NULL, 'admin'),
(2, NULL, '2026-11-29 14:44:27.000000', 'anna@auracraft.vn', 'Anna Nguyễn', 'Chuyên chế tác Resin và Charm bạc thủ công Ý 925.', 0, '$2a$10$WJwoxip.dLnk3Fs9dy15ae2AzwzbeHzMVy6Ojp1MZHCtW.C/vj8Vm', '0912345678', 'https://instagram.com/annacraft', NULL, NULL, 'ROLE_ARTISAN', 'ACTIVE', NULL, 'anna'),
(3, NULL, '2026-11-29 14:44:27.000000', 'bao@auracraft.vn', 'Trần Bảo', 'Nghệ nhân Resin Art Đà Nẵng, chuyên mặt dây chuyền phong cảnh đại dương.', 0, '$2a$10$WJwoxip.dLnk3Fs9dy15ae2AzwzbeHzMVy6Ojp1MZHCtW.C/vj8Vm', '0923456789', 'https://facebook.com/resinart', NULL, NULL, 'ROLE_ARTISAN', 'ACTIVE', NULL, 'bao'),
(4, NULL, '2026-11-29 14:44:27.000000', 'huy@craft.vn', 'Phạm Quang Huy', 'Thợ chạm khắc gỗ nghệ thuật Vintage phong cách mộc mạc.', 0, '$2a$10$WJwoxip.dLnk3Fs9dy15ae2AzwzbeHzMVy6Ojp1MZHCtW.C/vj8Vm', '0934567890', 'https://instagram.com/huywood', NULL, NULL, 'ROLE_ARTISAN', 'PENDING', NULL, 'huy'),
(5, NULL, '2026-11-29 14:44:27.000000', 'trang@craft.vn', 'Đỗ Thảo Trang', 'Nghệ nhân gốm thủ công vuốt tay Bát Tràng, nhận nặn cốc và lọ vẽ hoa văn custom.', 0, '$2a$10$WJwoxip.dLnk3Fs9dy15ae2AzwzbeHzMVy6Ojp1MZHCtW.C/vj8Vm', '0934567891', 'https://behance.net/trangpottery', NULL, NULL, 'ROLE_ARTISAN', 'PENDING', NULL, 'trang'),
(6, NULL, '2026-11-29 14:44:27.000000', 'minh@artisan.vn', 'Vũ Đức Minh', 'Thợ đan len thủ công và thú bông len móc theo yêu cầu.', 0, '$2a$10$WJwoxip.dLnk3Fs9dy15ae2AzwzbeHzMVy6Ojp1MZHCtW.C/vj8Vm', '0945678901', NULL, NULL, NULL, 'ROLE_ARTISAN', 'SUSPENDED', NULL, 'minh'),
(7, NULL, '2026-11-29 14:44:27.000000', 'khang@gmail.com', 'Hoàng Khang', 'Khách hàng thân thiết thích tự phối vòng tay.', 0, '$2a$10$WJwoxip.dLnk3Fs9dy15ae2AzwzbeHzMVy6Ojp1MZHCtW.C/vj8Vm', '0987654321', NULL, NULL, NULL, 'ROLE_BUYER', 'ACTIVE', NULL, 'khang'),
(8, NULL, '2026-11-29 14:44:27.000000', 'lan@gmail.com', 'Mai Thị Lan', 'Khách mua thích sưu tầm đồ len móc thủ công.', 0, '$2a$10$WJwoxip.dLnk3Fs9dy15ae2AzwzbeHzMVy6Ojp1MZHCtW.C/vj8Vm', '0978123456', NULL, NULL, NULL, 'ROLE_BUYER', 'ACTIVE', NULL, 'lan'),
(9, NULL, '2026-11-29 08:42:50.195757', 'pvu012354@gmail.com', 'Phong', NULL, 0, '$2a$10$d8eQNcIRHMJORHGuZwWMFOgU8fpDwSsaMGRgBr/9hTQAv7msMYhWK', NULL, NULL, NULL, NULL, 'ROLE_BUYER', 'ACTIVE', '2026-11-29 08:42:50.195757', 'pvu012354');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `user_refresh_tokens`
--

DROP TABLE IF EXISTS `user_refresh_tokens`;
CREATE TABLE IF NOT EXISTS `user_refresh_tokens` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `expires_at` datetime(6) NOT NULL,
  `token_hash` varchar(64) COLLATE utf8mb4_unicode_ci NOT NULL,
  `user_id` bigint NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UK_ejy2lratdo5uuqu1te1pxdcuu` (`token_hash`),
  KEY `idx_refresh_token_user` (`user_id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `user_refresh_tokens`
--

INSERT INTO `user_refresh_tokens` (`id`, `expires_at`, `token_hash`, `user_id`) VALUES
(1, '2026-12-06 08:42:50.220268', '1615fb8ec3cbc8ed19a4d943bf5841df4fd267354731d8650d8381e2d3bd67ea', 9);

--
-- Ràng buộc đối với các bảng kết xuất
--

--
-- Ràng buộc cho bảng `cart_items`
--
ALTER TABLE `cart_items`
  ADD CONSTRAINT `FK1re40cjegsfvw58xrkdp6bac6` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`),
  ADD CONSTRAINT `FK709eickf3kc0dujx3ub9i7btf` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`);

--
-- Ràng buộc cho bảng `cart_sessions`
--
ALTER TABLE `cart_sessions`
  ADD CONSTRAINT `FKiodoiiwwxjamio9cyxe3xpuki` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`);

--
-- Ràng buộc cho bảng `cart_session_items`
--
ALTER TABLE `cart_session_items`
  ADD CONSTRAINT `FKj1rl09qs25jnj9or90wk9wble` FOREIGN KEY (`cart_session_id`) REFERENCES `cart_sessions` (`id`),
  ADD CONSTRAINT `FKmcsqvgp4em4hnixp0lxmkgiri` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`);

--
-- Ràng buộc cho bảng `orders`
--
ALTER TABLE `orders`
  ADD CONSTRAINT `FKhtx3insd5ge6w486omk4fnk54` FOREIGN KEY (`buyer_id`) REFERENCES `users` (`id`);

--
-- Ràng buộc cho bảng `order_items`
--
ALTER TABLE `order_items`
  ADD CONSTRAINT `FKbioxgbv59vetrxe0ejfubep1w` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`),
  ADD CONSTRAINT `FKocimc7dtr037rh4ls4l95nlfi` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`);

--
-- Ràng buộc cho bảng `products`
--
ALTER TABLE `products`
  ADD CONSTRAINT `FKmccqkuxfs3co4bp0fwbmo0w7x` FOREIGN KEY (`artisan_id`) REFERENCES `users` (`id`);

--
-- Ràng buộc cho bảng `user_refresh_tokens`
--
ALTER TABLE `user_refresh_tokens`
  ADD CONSTRAINT `FKkhknsfl0u6m4ocx8k2p6b4hkr` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
