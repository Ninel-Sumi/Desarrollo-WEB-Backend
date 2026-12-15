-- MariaDB dump 10.19  Distrib 10.4.32-MariaDB, for Win64 (AMD64)
--
-- Host: localhost    Database: dulces_tentaciones
-- ------------------------------------------------------
-- Server version	10.4.32-MariaDB

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `log_accesos`
--

DROP TABLE IF EXISTS `log_accesos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `log_accesos` (
  `id_log` int(11) NOT NULL AUTO_INCREMENT,
  `id_usuario` int(11) NOT NULL,
  `usuario` varchar(50) NOT NULL,
  `ip` varchar(50) NOT NULL,
  `evento` enum('ingreso','salida') NOT NULL,
  `browser` varchar(255) NOT NULL,
  `fecha_hora` datetime DEFAULT current_timestamp(),
  PRIMARY KEY (`id_log`)
) ENGINE=InnoDB AUTO_INCREMENT=90 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `log_accesos`
--

LOCK TABLES `log_accesos` WRITE;
/*!40000 ALTER TABLE `log_accesos` DISABLE KEYS */;
INSERT INTO `log_accesos` VALUES (1,9,'AlejandroNN','::1','ingreso','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36','2026-06-09 22:37:17'),(2,9,'AlejandroNN','::1','ingreso','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36','2026-06-09 23:39:59'),(3,10,'Geraldine26','::1','ingreso','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36','2026-06-09 23:43:24'),(4,10,'Geraldine26','::1','ingreso','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36','2026-06-09 23:54:22'),(5,11,'migatitio34','::1','ingreso','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36','2026-06-09 23:56:33'),(6,11,'migatitio34','::1','ingreso','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36','2026-06-10 00:10:39'),(7,11,'migatitio34','::1','ingreso','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36','2026-06-10 00:17:39'),(8,12,'ManuelS2','::1','ingreso','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36','2026-06-10 05:22:06'),(9,10,'Geraldine26','::1','ingreso','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36','2026-06-10 12:36:52'),(10,9,'AlejandroNN','::1','ingreso','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36','2026-06-10 12:37:20'),(11,9,'AlejandroNN','::1','ingreso','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36','2026-06-10 12:38:19'),(12,13,'Maria23','::1','ingreso','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36','2026-06-10 13:26:43'),(13,13,'Maria23','::1','ingreso','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36','2026-06-10 13:28:19'),(14,10,'Geraldine26','::1','ingreso','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36','2026-06-10 13:29:10'),(15,14,'Carol','::1','ingreso','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36 Edg/149.0.0.0','2026-06-10 13:43:39'),(16,10,'Geraldine26','::1','ingreso','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36','2026-06-12 19:05:53'),(17,10,'Geraldine26','::1','salida','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36','2026-06-12 19:18:39'),(18,11,'migatitio34','::1','ingreso','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36','2026-06-12 19:18:57'),(19,11,'migatitio34','::1','salida','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36','2026-06-12 19:46:06'),(20,11,'migatitio34','::1','ingreso','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36','2026-06-12 19:46:22'),(21,11,'migatitio34','::1','salida','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36','2026-06-12 19:46:35'),(22,10,'Geraldine26','::1','ingreso','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36','2026-06-12 19:46:42'),(23,10,'Geraldine26','::1','salida','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36','2026-06-12 19:47:49'),(24,15,'Gabriela','::1','ingreso','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36','2026-06-12 19:50:11'),(25,15,'Gabriela','::1','salida','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36','2026-06-12 20:00:30'),(26,16,'CarolV','::1','ingreso','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36','2026-06-12 20:01:41'),(27,16,'CarolV','::1','salida','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36','2026-06-12 20:03:15'),(28,16,'CarolV','::1','ingreso','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36','2026-06-12 20:03:19'),(29,16,'CarolV','::1','salida','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36','2026-06-12 23:26:54'),(30,15,'Gabriela','::1','ingreso','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36','2026-06-12 23:27:30'),(31,15,'Gabriela','::1','salida','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36','2026-06-12 23:29:57'),(32,16,'CarolV','::1','ingreso','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36','2026-06-12 23:30:05'),(33,16,'CarolV','::1','salida','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36','2026-06-12 23:32:10'),(34,10,'Geraldine26','::1','ingreso','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36','2026-06-12 23:38:35'),(35,10,'Geraldine26','::1','salida','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36','2026-06-13 00:07:35'),(36,10,'Geraldine26','::1','ingreso','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36','2026-06-13 00:08:56'),(37,10,'Geraldine26','::1','salida','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36','2026-06-13 00:09:00'),(38,13,'Maria23','::1','ingreso','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36','2026-06-13 00:09:07'),(39,13,'Maria23','::1','salida','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36','2026-06-13 00:09:20'),(40,16,'CarolV','::1','ingreso','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36','2026-06-13 00:09:31'),(41,16,'CarolV','::1','salida','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36','2026-06-13 00:12:23'),(42,18,'Juanita','::1','ingreso','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36','2026-06-13 00:15:00'),(43,18,'Juanita','::1','salida','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36','2026-06-13 00:22:58'),(44,16,'CarolV','::1','ingreso','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36','2026-06-13 00:23:05'),(45,16,'CarolV','::1','salida','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36','2026-06-13 08:27:47'),(46,15,'Gabriela','::1','ingreso','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36','2026-06-13 08:27:56'),(47,15,'Gabriela','::1','salida','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36','2026-06-13 08:34:52'),(48,18,'Juanita','::1','ingreso','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36','2026-06-13 08:36:36'),(49,18,'Juanita','::1','salida','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36','2026-06-13 08:36:47'),(50,16,'CarolV','::1','ingreso','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36','2026-06-13 08:36:54'),(51,16,'CarolV','::1','salida','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36','2026-06-13 08:38:38'),(52,16,'CarolV','::1','ingreso','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36','2026-06-13 08:49:38'),(53,16,'CarolV','::1','salida','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36','2026-06-13 08:50:22'),(54,16,'CarolV','::1','ingreso','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36','2026-06-13 08:50:30'),(55,16,'CarolV','::1','salida','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36','2026-06-13 08:56:00'),(56,9,'AlejandroNN','::1','ingreso','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36','2026-06-13 08:56:06'),(57,9,'AlejandroNN','::1','salida','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36','2026-06-13 08:56:24'),(58,11,'migatitio34','::1','ingreso','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36','2026-06-13 08:57:32'),(59,11,'migatitio34','::1','salida','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36','2026-11-10 17:35:09'),(60,11,'migatitio34','::1','ingreso','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36','2026-11-10 17:35:15'),(61,11,'migatitio34','::1','salida','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36','2026-11-13 16:18:31'),(62,10,'Geraldine26','::1','ingreso','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36','2026-11-13 16:19:07'),(65,10,'Geraldine26','::1','ingreso','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36','2026-11-17 11:35:46'),(66,10,'Geraldine26','::1','salida','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36','2026-11-17 12:02:58'),(67,10,'Geraldine26','::1','ingreso','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36','2026-11-17 12:03:15'),(68,10,'Geraldine26','::1','salida','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36','2026-11-23 10:51:51'),(69,10,'Geraldine26','::1','ingreso','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36','2026-11-23 10:53:33'),(70,10,'Geraldine26','::1','salida','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36','2026-11-25 20:09:16'),(71,10,'Geraldine26','::1','ingreso','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36','2026-11-25 20:09:28'),(72,10,'Geraldine26','::1','salida','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36','2026-11-25 20:11:08'),(73,10,'Geraldine26','::1','ingreso','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36','2026-11-25 20:11:15'),(74,10,'Geraldine26','::1','salida','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36','2026-12-09 17:24:34'),(75,9,'AlejandroNN','::1','ingreso','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36','2026-12-09 17:39:33'),(76,9,'AlejandroNN','::1','salida','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36','2026-12-09 17:50:54'),(77,10,'Geraldine26','::1','ingreso','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36','2026-12-09 18:48:34'),(78,10,'Geraldine26','::1','salida','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36','2026-12-09 18:48:41'),(79,10,'Geraldine26','::1','ingreso','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36','2026-12-13 15:24:33'),(80,10,'Geraldine26','::1','salida','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36','2026-12-13 15:35:19'),(81,18,'Juanita','::1','ingreso','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36','2026-12-13 15:42:11'),(82,18,'Juanita','::1','salida','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36','2026-12-13 16:14:59'),(83,18,'Juanita','::1','ingreso','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36','2026-12-13 17:07:24'),(84,18,'Juanita','::1','salida','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36','2026-12-13 17:07:32'),(85,22,'JuanPerez','::1','ingreso','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36','2026-12-13 17:12:40'),(86,22,'JuanPerez','::1','salida','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36','2026-12-13 17:12:44'),(87,9,'AlejandroNN','::1','ingreso','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36','2026-12-13 22:26:53'),(88,9,'AlejandroNN','::1','salida','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36','2026-12-14 19:43:55'),(89,10,'Geraldine26','::1','ingreso','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36','2026-12-14 19:45:02');
/*!40000 ALTER TABLE `log_accesos` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `paquete`
--

DROP TABLE IF EXISTS `paquete`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `paquete` (
  `id_paquete` int(11) NOT NULL AUTO_INCREMENT,
  `nombre_paquete` varchar(100) NOT NULL,
  `descripcion` text DEFAULT NULL,
  `precio` decimal(10,2) NOT NULL,
  `imagen` varchar(255) NOT NULL,
  PRIMARY KEY (`id_paquete`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `paquete`
--

LOCK TABLES `paquete` WRITE;
/*!40000 ALTER TABLE `paquete` DISABLE KEYS */;
INSERT INTO `paquete` VALUES (1,'Boda','Paquete de boda premium diseñado para eventos elegantes y completos. Incluye pastel de boda de varios pisos con decoración personalizada, cupcakes decorados, macarons gourmet, mesa de postres con variedad de dulces, cake pops, galletas decoradas y postres individuales. Además, se incluye montaje completo de mesa dulce, decoración temática elegante, detalles personalizados para invitados y presentación profesional para un evento inolvidable.',7500.00,'boda.jpg'),(2,'Cumpleaños','Paquete de cumpleaños completo ideal para celebraciones familiares o infantiles. Incluye pastel personalizado con diseño temático, cupcakes decorados, galletas artesanales, mesa de postres con variedad de dulces, gelatinas, cake pops y macarons. Se complementa con decoración básica del evento y montaje de mesa dulce para crear una experiencia divertida y colorida.',3000.00,'cumpleaños.jpg'),(3,'Bautizo','Paquete de bautizo elegante con enfoque delicado y temático. Incluye pastel personalizado de bautizo, cupcakes decorados, galletas temáticas, mesa de dulces con postres suaves, gelatinas de sabores variados, mini tartaletas y detalles comestibles para invitados. También incluye decoración suave y armoniosa para ceremonia y mesa principal.',2800.00,'bautizo.jpg'),(4,'15 años','Paquete especial de 15 años diseñado para una celebración elegante y memorable. Incluye pastel temático de varios niveles, cupcakes decorados con estilo glamuroso, macarons, mesa de postres gourmet, mousse, cheesecake, chocolates decorados y cake pops. También incluye montaje de mesa principal, decoración temática sofisticada y detalles personalizados para una celebración única.',7200.00,'quince.jpg'),(5,'Graduación','Paquete de graduación pensado para celebraciones académicas especiales. Incluye pastel temático de graduación, cupcakes decorados, tartaletas, trufas artesanales, chocolates rellenos, mesa de postres variada y detalles comestibles personalizados. Se complementa con decoración temática académica y montaje de mesa dulce elegante.',5000.00,'graduacion.jpg'),(6,'Baby Shower','Paquete de baby shower con diseño tierno y personalizado. Incluye pastel 3D decorado, cupcakes temáticos, macarons, cake pops, mini gelatinas, galletas decoradas, mesa de dulces variada y postres individuales. También incluye decoración temática completa para celebración de bienvenida del bebé y montaje de mesa principal.',3200.00,'baby.jpg');
/*!40000 ALTER TABLE `paquete` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `pedido`
--

DROP TABLE IF EXISTS `pedido`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `pedido` (
  `id_pedido` int(11) NOT NULL AUTO_INCREMENT,
  `nombre` varchar(100) DEFAULT NULL,
  `email` varchar(100) DEFAULT NULL,
  `celular` varchar(20) DEFAULT NULL,
  `producto` varchar(100) DEFAULT NULL,
  `cantidad` int(11) DEFAULT NULL,
  `paquete` varchar(100) DEFAULT NULL,
  `comprobante` varchar(255) DEFAULT NULL,
  `fecha` datetime DEFAULT current_timestamp(),
  PRIMARY KEY (`id_pedido`)
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `pedido`
--

LOCK TABLES `pedido` WRITE;
/*!40000 ALTER TABLE `pedido` DISABLE KEYS */;
INSERT INTO `pedido` VALUES (1,'Ninel Sumi','ninelsumi06@gmail.com','73730201','Brownie',2,'','1780882822618.jpg','2026-06-07 21:40:22'),(2,'Ronald Pacosillo','Aarrftf3@gmail.com','63141548','',1,'15 años','1780883005763.jpg','2026-06-07 21:43:25'),(3,'Alejandro Nina','ninelsumi06@gmail.com','7863278','Galletas',5,'Graduación','1781112144142.jpg','2026-06-10 13:22:24'),(4,'Benito Juarez','beniju@gmail.com','32456415','Cheesecake',2,'','1781113558323.jpg','2026-06-10 13:45:58'),(5,'Juancito pinto','juan@gmail.com','78236786','Pastel de Frutos Rojos',7,'','1781324306549.jpg','2026-06-13 00:18:26'),(6,'Fernando','fer@gmail.com','662646424','Macarons',5,'','1781324370850.jpg','2026-06-13 00:19:30'),(7,'Klever Colque','klever@gmail.com','672354765','Cake Pop',10,'','1781324438116.jpg','2026-06-13 00:20:38'),(8,'Gael Cruz','gael@gmail.com','655376573','Cake Pop',3,'Baby Shower','1781324507874.jpg','2026-06-13 00:21:47'),(9,'Arturo Malo','malo@gmail.com','5738537825','Galletas',16,'Cumpleaños','1781324570789.jpg','2026-06-13 00:22:50'),(10,'Ninel Sumi','ninelsumi06@gmail.com','73730201','Pastel de Frutos Rojos',4,'Graduación','1794881033146.png','2026-11-16 22:03:53'),(11,'Ninel Sumi','ninelsumi06@gmail.com','73730201','1x Galletas, 1x Muffin, 3x Brownie',5,NULL,'1797292124567.jpeg','2026-12-14 19:48:44');
/*!40000 ALTER TABLE `pedido` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `productos`
--

DROP TABLE IF EXISTS `productos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `productos` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `nombre` varchar(100) DEFAULT NULL,
  `descripcion` text DEFAULT NULL,
  `precio` decimal(10,2) DEFAULT NULL,
  `imagen` varchar(255) DEFAULT NULL,
  `estado` tinyint(4) DEFAULT 1,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=44 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `productos`
--

LOCK TABLES `productos` WRITE;
/*!40000 ALTER TABLE `productos` DISABLE KEYS */;
INSERT INTO `productos` VALUES (32,'Brownie','Brownie de chocolate suave y húmedo',15.00,'brownie.jpg',1),(33,'Cake Pop','Cake pops cubiertos de chocolate',10.00,'cakepop.jpg',1),(34,'Cupcake','Cupcake decorado con crema y toppings',12.00,'cupcake.jpg',1),(35,'Pastel de Frutos Rojos','Pastel artesanal con frutos rojos frescos',80.00,'frutosrojos.jpg',1),(36,'Galletas','Galletas caseras con chispas de chocolate',8.00,'galletas.jpg',1),(37,'Muffin','Muffin esponjoso sabor vainilla y chocolate',14.00,'muffin.jpg',1),(38,'Queque Marmolado','Queque marmolado artesanal',35.00,'marmolado.jpg',1),(39,'Cheesecake','Cheesecake cremoso con salsa de fresa',45.00,'cheesecake.webp',1),(40,'Macarons','Macarons franceses de colores y sabores variados',25.00,'macaron.jfif',1);
/*!40000 ALTER TABLE `productos` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `referencia`
--

DROP TABLE IF EXISTS `referencia`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `referencia` (
  `id_referencia` int(11) NOT NULL AUTO_INCREMENT,
  `nombre` varchar(100) DEFAULT NULL,
  `comentario` text DEFAULT NULL,
  `estrellas` int(11) DEFAULT NULL,
  `imagen` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id_referencia`)
) ENGINE=InnoDB AUTO_INCREMENT=18 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `referencia`
--

LOCK TABLES `referencia` WRITE;
/*!40000 ALTER TABLE `referencia` DISABLE KEYS */;
INSERT INTO `referencia` VALUES (1,'Esteban Quito','Muy bueno el servicio, el brownie estuvo delicioso y perfecto en textura.',5,'cinco.jpg'),(2,'Armando Paredes','Las galletas llegaron bien pero algunas estaban rotas, deben mejorar delivery.',2,'dos.jpg'),(3,'Soyla Vaca','Precios muy altos y porción muy pequeña de torta.',0,'cero.jpg'),(4,'Alan Brito','Deberían vender más productos individuales.',3,'tres.jpg'),(5,'Elvis Cocho','Hermosa mesa para baby shower, aunque demoraron en llegar.',4,'cuatro.jpg'),(6,'Alejandro','El paquete de boda fue elegante y muy bien presentado.',5,'cinco.jpg'),(7,'','',5,'cinco.jpg'),(8,'Ronald','muy buena',4,'cuatro.jpg'),(9,'Rodrigo gg','pesimo servicio, no me gusto para nada',5,'cinco.jpg'),(10,'Carol Villan','Me encanto, ameee ',5,'cinco.jpg'),(11,'Elvis Cioso','Muy linda, aunque tardaron en hacer la entrega',3,'tres.jpg'),(13,'Pepitp eperez','No le gusto',1,'uno.jpg'),(14,'Maria','muy lindo',4,'cuatro.jpg'),(15,'Ronald','qwer32vfxvvdf',4,'cuatro.jpg'),(16,'Carol Villan','muy buena',5,'cinco.jpg'),(17,'Ratoncito','Está bien peo deberían aumentar el tamaño de sus porciones',4,'cuatro.jpg');
/*!40000 ALTER TABLE `referencia` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `usuarios`
--

DROP TABLE IF EXISTS `usuarios`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `usuarios` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `usuario` varchar(50) NOT NULL,
  `password_hash` varchar(255) NOT NULL,
  `rol` varchar(20) DEFAULT 'usuario',
  `estado` tinyint(4) DEFAULT 1,
  `fecha_creacion` timestamp NOT NULL DEFAULT current_timestamp(),
  `correo` varchar(100) DEFAULT NULL,
  `intentos_fallidos` int(11) NOT NULL DEFAULT 0,
  `bloqueado_hasta` datetime DEFAULT NULL,
  `token_recuperacion` varchar(255) DEFAULT NULL,
  `token_recuperacion_expira` datetime DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `usuario` (`usuario`)
) ENGINE=InnoDB AUTO_INCREMENT=23 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `usuarios`
--

LOCK TABLES `usuarios` WRITE;
/*!40000 ALTER TABLE `usuarios` DISABLE KEYS */;
INSERT INTO `usuarios` VALUES (1,'carol123','$2b$10$o2CydtM0yxD7lVjgSuy8Pegu8gcnNzphmlPyjJuhksQrHOBL4Lpbe','admin',1,'2026-05-08 20:56:48',NULL,0,NULL,NULL,NULL),(2,'ninel123','$2b$10$em3a9CEe20RiFhRg0l2JxefgW6A8XXhg8FYM8zRITu4tBbtDowgjK','usuario',1,'2026-05-08 21:05:54',NULL,0,NULL,NULL,NULL),(3,'gatito23','$2b$10$OTWKpyGVvUhKX9k1dHs3JO5qDLgtL/SHcPgcoAHTRTSzaR8OsER9m','usuario',1,'2026-05-08 21:13:38',NULL,0,NULL,NULL,NULL),(4,'jose123','$2b$10$OldDQ05uIhdbuEnOACAIUe1tA.nNjEY.ENGNR9ilfNsGFD/AKJ5xa','usuario',1,'2026-05-08 21:22:20',NULL,0,NULL,NULL,NULL),(5,'afssev','$2b$10$Ieow3vCBlruS60bnv5hj6OyKdKKnBazZiAYTMvuKzmO5HobUTGKOu','usuario',1,'2026-05-08 21:26:11',NULL,0,NULL,NULL,NULL),(6,'ysgvdyu','$2b$10$tIQZ6CMr5EpQ0Xt2ZKMEjeG/ptR3i8BaZYc81fKkv2T8IkzrrReEW','usuario',1,'2026-05-08 21:28:35',NULL,0,NULL,NULL,NULL),(7,'hgyua','$2b$10$NMjjFk80G2nIeHiFpJd2XOeWoxd4c59xUWdv8MCXMx08Z7d/bJHMm','usuario',1,'2026-05-08 21:31:22',NULL,0,NULL,NULL,NULL),(8,'gwdydg','$2b$10$/Y8x.vrXXAYiVF883zMf3OmTTLy4YtsWeV9fq/95dyQO.Nyfapdhy','usuario',1,'2026-06-08 02:46:00','sgayi54@gmail.com',0,NULL,NULL,NULL),(9,'AlejandroNN','$2b$10$4fp8eKrXGLBrytmcGP7QrOtclpLZ0ho/usmVOagmrNh.igv8VqdeS','usuario',1,'2026-06-10 02:37:09','aler432A@gmail.com',0,NULL,NULL,NULL),(10,'Geraldine26','$2b$10$kHFfhMlw.AoGREXxEKKUQ.ahpYDx6oAf7pDuiIGc4YRdekAAouJF2','admin',1,'2026-06-10 03:43:15','ninelsumi06@gmail.com',0,NULL,NULL,NULL),(11,'migatitio34','$2b$10$ZPg2qLX72pmimCX1SfKGEO8LIuBQ7i.G17RAPdj81KxVjXIHp5RTe','usuario',1,'2026-06-10 03:56:23','gatito34@gmail.com',0,NULL,NULL,NULL),(12,'ManuelS2','$2b$10$n.oaZHiZX1wYpMXxLjVaU.QPqYqkHqbczfVJv3Ce64SqtoeJfKSTO','usuario',1,'2026-06-10 09:21:46','mnurr@gmail.com',0,NULL,NULL,NULL),(13,'Maria23','$2b$10$cOOHROewtJcNfafNglIHNe2a3Ec5AZNu0DQ0/1YK95SNkWL.1oJG.','usuario',1,'2026-06-10 17:26:35','asgt35t@gmail.com',0,NULL,NULL,NULL),(14,'Carol','$2b$10$iGqV1MzfLT33hzjyV75Tf.NSIVkeaBjg8XWuqzOXDD.D4ySVnSzm2','usuario',1,'2026-06-10 17:43:30','carolgg@gmail.com',0,NULL,NULL,NULL),(15,'Gabriela','$2b$10$NJ/7F0FfVwBCz5NOVnanfOIIPHYqzI5N52g5rECvcecoukgajCu0u','usuario',1,'2026-06-12 23:48:43','gabi@gmail.com',0,NULL,NULL,NULL),(16,'CarolV','$2b$10$Ym2eeMYqnQEtsnRJnUdFGOpiAJcouQkP.Dl6cvcGRs8Cx74sEePZS','admin',1,'2026-06-13 00:01:31','CarolVillan@gmail.com',0,NULL,NULL,NULL),(17,'Pepito','$2b$10$PhwOtePHBRCqWKeQfUWEwehgav10gSgNYDJhmtzGZk17AOKW43cSi','usuario',1,'2026-06-13 03:33:03','pepito@gmail.com',0,NULL,NULL,NULL),(18,'Juanita','$2b$10$3GGTg80pe.9xw1Q8LY97zOhgmsnEs04ryU9VK.D6Kh.8DhWYwMLLO','usuario',1,'2026-06-13 03:33:48','juanita@gmail.com',0,NULL,NULL,NULL),(19,'Mario','$2b$10$Gm3q1P75HDp5hBm81kODNekP/ytneTpq1JY0OtWK0cb66LsfumRhe','usuario',1,'2026-06-13 03:37:44','mario@gmail.com',0,NULL,NULL,NULL),(21,'Alecito','$2b$10$kwTeTtfK.nOId2p2ej0srubrRBn1joLkYwn0i.x2uNqhMXdUABEmC','usuario',1,'2026-12-09 21:28:51','raton23@gmail.com',0,NULL,NULL,NULL),(22,'JuanPerez','$2b$10$ikLSlynNlHwT0.UlZNcKo.dUcbLYlv5aqB69drltbysmK/lixueSq','usuario',1,'2026-12-13 21:12:06','juanperez23b23@gmail.com',0,NULL,'953f708ce17fb67c9bf8cde831efdd9e1688f691c40d4b5768ec48de0c12e55f','2026-12-13 17:28:08');
/*!40000 ALTER TABLE `usuarios` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-14 21:21:57
