"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import svgPaths from "./imports/svg-o0gfh1a7uk";
import svgPathsHeader from "./imports/svg-yswrdxwp3i";
import svgPathsBenefits from "./imports/svg-wo732pan04";
import svgPathsCatalog from "./imports/svg-5vz86kapa3";
import svgPathsCta from "./imports/svg-6fbm2j0w3u";
import svgPathsHero from "./imports/svg-z23x92zz4a";
import svgPathsFooter from "./imports/svg-p1jprukbqz";
import svgPathsWhatsApp from "./imports/svg-w8qooanw96";
import svgPathsBrands from "./imports/svg-whuvpog90k";
import imgFrame9 from "figma:asset/9d7a16a2f50b35a7eec50c6398a1c479c8bb9879.png";
import imgHeroBackground from "figma:asset/ec68fcf913e8f6a1ad904a97bee61b6d957a16a2.png";
import imgProductCatalog from "figma:asset/bf863a98946fc8bfb80f20f95ac3b9851a5e6e35.png";
import imgProductCatalog1 from "figma:asset/3442cd59a1dcb26e1c0a2d8b06618946d3bc3104.png";
import imgProductCatalog2 from "figma:asset/c414e3d4b22127835a36240c09f91ba173c305db.png";
import imgImageWithFallback from "figma:asset/59479596bd363009c4e6e06c2088f183abe68abd.png";
import imgMacGold1200 from "figma:asset/bf863a98946fc8bfb80f20f95ac3b9851a5e6e35.png";
import {
  imgVector,
  imgVector1,
  imgVector2,
  imgVector3,
} from "./imports/svg-88lww";
import { ImageWithFallback } from "./components/figma/ImageWithFallback";

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const categories = [
    { icon: "🚗", label: "Todas" },
    { icon: "🔋", label: "Arranque" },
    { icon: "💰", label: "Económicas" },
    { icon: "⚡", label: "Premium" },
  ];

  // 43 Baterías MAC reales
  const macBatteries = [
    {
      id: 1,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764452783/Mac_1_mhlsub.png",
      brand: "MAC",
      name: "Mac Silver 700 / Caja NS40HDL",
      model: "",
     
      voltage: "12V",
      cca: "350",
      warranty: "18 meses",
      price: "$320.000",
      dimensions: {
        largo: "23.6",
        ancho: "12.7",
        alto: "22.3",
      },
      polarity: "Derecha",
      reserveCapacity: "55",
    },
    {
      id: 2,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764452783/Mac_2_xhabix.png",
      brand: "MAC",
      name: "Mac Silver 700 / Caja NS40L",
      model: "",
     
      voltage: "12V",
      cca: "350",
      warranty: "18 meses",
      price: "$320.000",
      dimensions: {
        largo: "23.6",
        ancho: "12.7",
        alto: "22.3",
      },
      polarity: "Derecha",
      reserveCapacity: "55",
    },
    {
      id: 3,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764717419/a_lphly9.png",
      brand: "MAC",
      name: "Batería power taxi  / Caja NS40HDL670",
      model: "",
     
      voltage: "12V",
      cca: "320",
      warranty: "18 meses",
      price: "$310.000",
      dimensions: {
        largo: "23.6",
        ancho: "12.7",
        alto: "22.3",
      },
      polarity: "Derecha",
      reserveCapacity: "55",
    },
    {
      id: 4,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764717419/a_lphly9.png",
      brand: "MAC",
      name: "Batería power taxi / Caja NS40L670",
      model: "",
      
      voltage: "12V",
      cca: "320",
      warranty: "18 meses",
      price: "$310.000",
      dimensions: {
        largo: "23.6",
        ancho: "12.7",
        alto: "22.3",
      },
      polarity: "Derecha",
      reserveCapacity: "55",
    },
    {
      id: 5,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764452783/mac_5_y_6_gqk5zp.png",
      brand: "MAC",
      name: "Mac Silver 700 / Caja NS60L",
      model: "",
      
      voltage: "12V",
      cca: "410",
      warranty: "18 meses",
      price: "$350.000",
      dimensions: {
        largo: "23.6",
        ancho: "12.7",
        alto: "22.3",
      },
      polarity: "Derecha",
      reserveCapacity: "70",
    },
    {
      id: 6,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764452783/mac_5_y_6_gqk5zp.png",
      brand: "MAC",
      name: "Mac Silver 700 / Caja NS60S",
      model: "",
    
      voltage: "12V",
      cca: "410",
      warranty: "18 meses",
      price: "$350.000",
      dimensions: {
        largo: "23.6",
        ancho: "12.7",
        alto: "22.3",
      },
      polarity: "Izquierda",
      reserveCapacity: "70",
    },
    {
      id: 7,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764452785/mac_7_bc3csy.png",
      brand: "MAC",
      name: "Mac Silver 750 / Caja 36IST",
      model: "",
      voltage: "12V",
      cca: "420",
      warranty: "18 meses",
      price: "$360.000",
      dimensions: {
        largo: "24.2",
        ancho: "17.5",
        alto: "17.5",
      },
      polarity: "Derecha",
      reserveCapacity: "63",
    },
    {
      id: 8,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764452784/mac_8_ealnah.png",
      brand: "MAC",
      name: "Mac Silver 850 / Caja 42IST",
      model: "",
      voltage: "12V",
      cca: "520",
      warranty: "18 meses",
      price: "$390.000",
      dimensions: {
        largo: "24.2",
        ancho: "17.5",
        alto: "17.5",
      },
      polarity: "Derecha",
      reserveCapacity: "78",
    },
    {
      id: 9,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764452784/mac_9_axldqq.png",
      brand: "MAC",
      name: "Mac Silver 950 / Caja 47950",
      model: "caja 47950",
      voltage: "12V",
      cca: "550",
      warranty: "18 meses",
      price: "$420.000",
      dimensions: {
        largo: "24.2",
        ancho: "17.5",
        alto: "19.0",
      },
      polarity: "Derecha",
      reserveCapacity: "100",
    },
    {
      id: 10,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764452784/mac_10_cjrona.png",
      brand: "MAC",
      name: "Mac Silver 800 / Caja 35800",
      model: "caja 35800",
      voltage: "12V",
      cca: "555",
      warranty: "18 meses",
      price: "$400.000",
      dimensions: {
        largo: "23.0",
        ancho: "17.3",
        alto: "22.5",
      },
      polarity: "Derecha",
      reserveCapacity: "105",
    },
    {
      id: 11,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764452784/mac_11_n2r7q0.png",
      brand: "MAC",
      name: "Mac Silver 950 / Caja 42IST950",
      model: "caja 42IST950",
      voltage: "12V",
      cca: "550",
      warranty: "18 meses",
      price: "$420.000",
      dimensions: {
        largo: "24.2",
        ancho: "17.5",
        alto: "17.5",
      },
      polarity: "Derecha",
      reserveCapacity: "91",
    },
    {
      id: 12,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764452784/mac_12_hv4w4m.png",
      brand: "MAC",
      name: "Mac ME 750 / Caja 42IST750",
      model: "caja 42IST750",
      voltage: "12V",
      cca: "470",
      warranty: "18 meses",
      price: "$380.000",
      dimensions: {
        largo: "24.2",
        ancho: "17.5",
        alto: "17.5",
      },
      polarity: "Derecha",
      reserveCapacity: "80",
    },
    {
      id: 13,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764452784/mac_13_y14_s5fh0r.png",
      brand: "MAC",
      name: "Mac Silver 1000 / Caja 48IST",
      model: "caja 48",
      voltage: "12V",
      cca: "550",
      warranty: "18 meses",
      price: "$440.000",
      dimensions: {
        largo: "27.8",
        ancho: "17.5",
        alto: "17.5",
      },
      polarity: "Derecha",
      reserveCapacity: "100",
    },
    {
      id: 14,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764452784/mac_13_y14_s5fh0r.png",
      brand: "MAC",
      name: "Mac Silver 1000 / Caja 48ST",
      model: "caja 48ST",
      voltage: "12V",
      cca: "550",
      warranty: "18 meses",
      price: "$440.000",
      dimensions: {
        largo: "27.8",
        ancho: "17.5",
        alto: "17.5",
      },
      polarity: "Izquierda",
      reserveCapacity: "100",
    },
    {
      id: 15,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764452784/mac_15_y_16_fzjpuc.png",
      brand: "MAC",
      name: "Mac Silver 1250 / Caja 48IST",
      model: "caja 48",
      voltage: "12V",
      cca: "660",
      warranty: "18 meses",
      price: "$480.000",
      dimensions: {
        largo: "27.8",
        ancho: "17.5",
        alto: "17.5",
      },
      polarity: "Derecha",
      reserveCapacity: "118",
    },
    {
      id: 16,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764452784/mac_15_y_16_fzjpuc.png",
      brand: "MAC",
      name: "Mac Silver 1250 / Caja 48ST",
      model: "caja 48ST",
      voltage: "12V",
      cca: "660",
      warranty: "18 meses",
      price: "$480.000",
      dimensions: {
        largo: "27.8",
        ancho: "17.5",
        alto: "17.5",
      },
      polarity: "Izquierda",
      reserveCapacity: "118",
    },
    {
      id: 17,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764452785/mac_17y_18_tq9mca.png",
      brand: "MAC",
      name: "Mac Silver 950 / Caja 34RST",
      model: "caja 34RST",
      voltage: "12V",
      cca: "550",
      warranty: "18 meses",
      price: "$420.000",
      dimensions: {
        largo: "26.0",
        ancho: "17.3",
        alto: "20.0",
      },
      polarity: "Derecha",
      reserveCapacity: "100",
    },
    {
      id: 18,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764452785/mac_17y_18_tq9mca.png",
      brand: "MAC",
      name: "Mac Silver 950 / Caja 34ST",
      model: "caja 34ST",
      voltage: "12V",
      cca: "550",
      warranty: "18 meses",
      price: "$420.000",
      dimensions: {
        largo: "26.0",
        ancho: "17.3",
        alto: "20.0",
      },
      polarity: "Izquierda",
      reserveCapacity: "100",
    },
    {
      id: 19,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764452784/mac_19_y_20_qnmsgl.png",
      brand: "MAC",
      name: "Mac Silver 1100 / Caja 34RST",
      model: "caja 34RST",
      voltage: "12V",
      cca: "650",
      warranty: "18 meses",
      price: "$460.000",
      dimensions: {
        largo: "26.0",
        ancho: "17.3",
        alto: "20.0",
      },
      polarity: "Derecha",
      reserveCapacity: "120",
    },
    {
      id: 20,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764452784/mac_19_y_20_qnmsgl.png",
      brand: "MAC",
      name: "Mac Silver 1100 / Caja 34ST",
      model: "caja 34ST",
      voltage: "12V",
      cca: "650",
      warranty: "18 meses",
      price: "$460.000",
      dimensions: {
        largo: "26.0",
        ancho: "17.3",
        alto: "20.0",
      },
      polarity: "Izquierda",
      reserveCapacity: "120",
    },
    {
      id: 21,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764452784/mac_21_qisi1b.png",
      brand: "MAC",
      name: "Mac Silver 950 / Caja LN2-950",
      model: "caja LN2950",
      voltage: "12V",
      cca: "520",
      warranty: "18 meses",
      price: "$420.000",
      dimensions: {
        largo: "27.8",
        ancho: "17.5",
        alto: "17.5",
      },
      polarity: "Derecha",
      reserveCapacity: "100",
    },
    {
      id: 22,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764452785/mac_22_q3b5ue.png",
      brand: "MAC",
      name: "Mac Silver 1100 / Caja 651100",
      model: "caja 651100",
      voltage: "12V",
      cca: "600",
      warranty: "18 meses",
      price: "$460.000",
      dimensions: {
        largo: "28.6",
        ancho: "19.0",
        alto: "19.2",
      },
      polarity: "Derecha",
      reserveCapacity: "115",
    },
    {
      id: 23,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764452785/mac_23_y_24_jqdsk7.png",
      brand: "MAC",
      name: "Mac Silver 900 / Caja 85900",
      model: "caja 85900",
      voltage: "12V",
      cca: "520",
      warranty: "18 meses",
      price: "$430.000",
      dimensions: {
        largo: "23.0",
        ancho: "17.3",
        alto: "20.0",
      },
      polarity: "Derecha",
      reserveCapacity: "86",
    },
    {
      id: 24,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764452785/mac_23_y_24_jqdsk7.png",
      brand: "MAC",
      name: "Mac Silver 900 / Caja 86900",
      model: "caja 86900",
      voltage: "12V",
      cca: "520",
      warranty: "18 meses",
      price: "$430.000",
      dimensions: {
        largo: "23.0",
        ancho: "17.3",
        alto: "20.0",
      },
      polarity: "Izquierda",
      reserveCapacity: "86",
    },
    {
      id: 25,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764452785/mac_25_h6cl21.png",
      brand: "MAC",
      name: "Mac Silver 1200 / Caja 94R",
      model: "caja 94R",
      voltage: "12V",
      cca: "800",
      warranty: "18 meses",
      price: "$500.000",
      dimensions: {
        largo: "31.5",
        ancho: "17.5",
        alto: "19.0",
      },
      polarity: "Derecha",
      reserveCapacity: "140",
    },
    {
      id: 26,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764452785/mac_26_y_27_pkki4i.png",
      brand: "MAC",
      name: "Mac Silver 1150 / Caja 27R",
      model: "caja 27R",
      voltage: "12V",
      cca: "710",
      warranty: "18 meses",
      price: "$490.000",
      dimensions: {
        largo: "30.5",
        ancho: "17.3",
        alto: "22.5",
      },
      polarity: "Derecha",
      reserveCapacity: "150",
    },
    {
      id: 27,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764452785/mac_26_y_27_pkki4i.png",
      brand: "MAC",
      name: "Mac Silver 1150 / Caja 271150",
      model: "caja 271150",
      voltage: "12V",
      cca: "710",
      warranty: "18 meses",
      price: "$490.000",
      dimensions: {
        largo: "30.5",
        ancho: "17.3",
        alto: "22.5",
      },
      polarity: "Izquierda",
      reserveCapacity: "150",
    },
    {
      id: 28,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764452785/mac_28_drahr9.png",
      brand: "MAC",
      name: "Mac Silver 1250 / Caja 31H Poste",
      model: "caja 31H Poste",
      voltage: "12V",
      cca: "800",
      warranty: "18 meses",
      price: "$510.000",
      dimensions: {
        largo: "32.9",
        ancho: "17.1",
        alto: "23.8",
      },
      polarity: "Izquierda",
      reserveCapacity: "150",
    },
    {
      id: 29,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764452786/mac_29_xxt6bg.png",
      brand: "MAC",
      name: "Mac Silver 1250 / Caja 31H Tornillo",
      model: "caja 31H Tornillo",
      voltage: "12V",
      cca: "800",
      warranty: "18 meses",
      price: "$520.000",
      dimensions: {
        largo: "32.9",
        ancho: "17.1",
        alto: "23.8",
      },
      polarity: "Izquierda",
      reserveCapacity: "180",
    },
    {
      id: 30,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764452786/mac_30_g6uwcm.png",
      brand: "MAC",
      name: "Mac Gold 800 / Caja L1",
      model: "caja L1ST",
      voltage: "12V",
      cca: "420",
      warranty: "24 meses",
      price: "$450.000",
      dimensions: {
        largo: "20.7",
        ancho: "17.5",
        alto: "19.0",
      },
      polarity: "Derecha",
      reserveCapacity: "75",
    },
    {
      id: 31,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764452786/mac_31_y32_hptr2w.png",
      brand: "MAC",
      name: "Mac Gold 750 / Caja NS60ZL",
      model: "caja NS60ZL",
      voltage: "12V",
      cca: "490",
      warranty: "24 meses",
      price: "$480.000",
      dimensions: {
        largo: "23.6",
        ancho: "12.7",
        alto: "22.3",
      },
      polarity: "Derecha",
      reserveCapacity: "85",
    },
    {
      id: 32,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764452786/mac_31_y32_hptr2w.png",
      brand: "MAC",
      name: "Mac Gold 750 / Caja NS60Z",
      model: "caja NS60Z",
      voltage: "12V",
      cca: "490",
      warranty: "24 meses",
      price: "$480.000",
      dimensions: {
        largo: "23.6",
        ancho: "12.7",
        alto: "22.3",
      },
      polarity: "Izquierda",
      reserveCapacity: "85",
    },
    {
      id: 33,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764452786/mac_33_gv7uwz.png",
      brand: "MAC",
      name: "Mac Gold 900 / Caja 42IST",
      model: "caja 42",
      voltage: "12V",
      cca: "550",
      warranty: "24 meses",
      price: "$520.000",
      dimensions: {
        largo: "24.2",
        ancho: "17.5",
        alto: "17.5",
      },
      polarity: "Derecha",
      reserveCapacity: "100",
    },
    {
      id: 34,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764452787/mac_34_x8svbr.png",
      brand: "MAC",
      name: "Mac Gold 1300 / Caja 48IST",
      model: "caja 48",
      voltage: "12V",
      cca: "660",
      warranty: "24 meses",
      price: "$580.000",
      dimensions: {
        largo: "27.8",
        ancho: "17.5",
        alto: "17.5",
      },
      polarity: "Derecha",
      reserveCapacity: "118",
    },
    {
      id: 35,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764452786/mac_35_y_36_zsfzz1.png",
      brand: "MAC",
      name: "Mac Gold 1200 / Caja 34RST",
      model: "caja 34RST",
      voltage: "12V",
      cca: "680",
      warranty: "24 meses",
      price: "$560.000",
      dimensions: {
        largo: "26.0",
        ancho: "17.3",
        alto: "20.0",
      },
      polarity: "Derecha",
      reserveCapacity: "135",
    },
    {
      id: 36,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764452786/mac_35_y_36_zsfzz1.png",
      brand: "MAC",
      name: "Mac Gold 1200 / Caja 34ST",
      model: "caja 34ST",
      voltage: "12V",
      cca: "680",
      warranty: "24 meses",
      price: "$560.000",
      dimensions: {
        largo: "26.0",
        ancho: "17.3",
        alto: "20.0",
      },
      polarity: "Izquierda",
      reserveCapacity: "135",
    },
    {
      id: 37,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764452794/mac_37_y_38_zpznkh.png",
      brand: "MAC",
      name: "Mac Gold 1250 / Caja 27R",
      model: "caja 27R",
      voltage: "12V",
      cca: "710",
      warranty: "24 meses",
      price: "$600.000",
      dimensions: {
        largo: "30.5",
        ancho: "17.3",
        alto: "22.5",
      },
      polarity: "Derecha",
      reserveCapacity: "150",
    },
    {
      id: 38,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764452794/mac_37_y_38_zpznkh.png",
      brand: "MAC",
      name: "Mac Gold 1250 / Caja 27",
      model: "caja 27",
      voltage: "12V",
      cca: "710",
      warranty: "24 meses",
      price: "$600.000",
      dimensions: {
        largo: "30.5",
        ancho: "17.3",
        alto: "22.5",
      },
      polarity: "Izquierda",
      reserveCapacity: "150",
    },
    {
      id: 39,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764452794/mac_39_jwwkyb.png",
      brand: "MAC",
      name: "Mac Gold 1400 / Caja LN3",
      model: "caja LN31",
      voltage: "12V",
      cca: "730",
      warranty: "24 meses",
      price: "$620.000",
      dimensions: {
        largo: "27.8",
        ancho: "17.5",
        alto: "19.0",
      },
      polarity: "Derecha",
      reserveCapacity: "115",
    },
    {
      id: 40,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764452793/mac_40_tspiyr.png",
      brand: "MAC",
      name: "Mac Silver AGM / Caja LN2",
      model: "caja LN2A",
      voltage: "12V",
      cca: "680",
      warranty: "18 meses",
      price: "$680.000",
      dimensions: {
        largo: "24.2",
        ancho: "17.5",
        alto: "19.0",
      },
      polarity: "Derecha",
      reserveCapacity: "N/A",
    },
    {
      id: 41,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764452794/mac_41_hix7uk.png",
      brand: "MAC",
      name: "Mac Silver AGM 760 / Caja LN3",
      model: "caja LN3A",
      voltage: "12V",
      cca: "760",
      warranty: "18 meses",
      price: "$720.000",
      dimensions: {
        largo: "27.8",
        ancho: "17.5",
        alto: "19.0",
      },
      polarity: "Derecha",
      reserveCapacity: "N/A",
    },
    {
      id: 42,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764452794/mac_42_wxscrb.png",
      brand: "MAC",
      name: "Mac Silver AGM / Caja LN4",
      model: "caja LN4",
      voltage: "12V",
      cca: "800",
      warranty: "18 meses",
      price: "$760.000",
      dimensions: {
        largo: "31.5",
        ancho: "17.5",
        alto: "19.0",
      },
      polarity: "Derecha",
      reserveCapacity: "N/A",
    },
    {
      id: 43,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764452783/43_tdvccv.png",
      brand: "MAC",
      name: "SILVER AGM caja LN5",
      model: "caja LN5",
      voltage: "12V",
      cca: "900",
      warranty: "18 meses",
      price: "$820.000",
      dimensions: {
        largo: "35.3",
        ancho: "17.5",
        alto: "19.0",
      },
      polarity: "Derecha",
      reserveCapacity: "N/A",
    },
  ];

  // 19 Baterías Willard reales
  const willardBatteries = [
    {
      id: 101,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764456127/w_1_kvomwe.png",
      brand: "WILLARD",
      name: "EXTREMA 560/ Caja NS40D560PD",
      model: "560",
      caja: "NS40",
      voltage: "12V",
      cca: "310",
      warranty: "18 meses",
      price: "$380.000",
      dimensions: { largo: "18.7", ancho: "12.7", alto: "22.3" },
      polarity: "Derecha",
      reserveCapacity: "60"
    },
    {
      id: 102,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764456127/w_2_gcqksu.png",
      brand: "WILLARD",
      name: "EXTREMA 670 / Caja NS40D670K",
      model: "670",
      caja: "NS40",
      voltage: "12V",
      cca: "310",
      warranty: "18 meses",
      price: "$420.000",
      dimensions: { largo: "18.7", ancho: "12.7", alto: "22.3" },
      polarity: "Derecha",
      reserveCapacity: "60"
    },
    {
      id: 103,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764456129/w_3_prn2r1.png",
      brand: "WILLARD",
      name: "EXTREMA 850 / Caja 24BD850",
      model: "850",
      caja: "24",
      voltage: "12V",
      cca: "500",
      warranty: "18 meses",
      price: "$440.000",
      dimensions: { largo: "24.2", ancho: "17.5", alto: "19.0" },
      polarity: "Derecha",
      reserveCapacity: "90"
    },
    {
      id: 104,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764456129/w_4_pcql1c.png",
      brand: "WILLARD",
      name: "EXTREMA 850/ Caja 42BD850",
      model: "850",
      caja: "42",
      voltage: "12V",
      cca: "500",
      warranty: "18 meses",
      price: "$440.000",
      dimensions: { largo: "24.2", ancho: "17.5", alto: "17.5" },
      polarity: "Derecha",
      reserveCapacity: "90"
    },
    {
      id: 105,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764456131/w_5_ozcs7a.png",
      brand: "WILLARD",
      name: "EXTREMA 1000/ Caja 34D/I-1000",
      model: "1000",
      caja: "34",
      voltage: "12V",
      cca: "550",
      warranty: "18 meses",
      price: "$480.000",
      dimensions: { largo: "25.9", ancho: "17.0", alto: "20.3" },
      polarity: "Derecha",
      reserveCapacity: "96"
    },
    {
      id: 106,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764721197/o_vdoifq.png",
      brand: "WILLARD",
      name: "CAMBIO INMEDIATO 950 / Caja 24BD950",
      model: "950",
      caja: "24",
      voltage: "12V",
      cca: "500",
      warranty: "12 meses",
      price: "$400.000",
      dimensions: { largo: "24.2", ancho: "17.5", alto: "19.0" },
      polarity: "Derecha",
      reserveCapacity: "92"
    },
    {
      id: 107,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764456133/w_7_bxw0pt.png",
      brand: "WILLARD",
      name: "CAMBIO INMEDIATO 1000/ Caja 24BD1000",
      model: "1000",
      caja: "24",
      voltage: "12V",
      cca: "550",
      warranty: "12 meses",
      price: "$420.000",
      dimensions: { largo: "24.2", ancho: "17.5", alto: "19.0" },
      polarity: "Derecha",
      reserveCapacity: "95"
    },
    {
      id: 108,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764456134/w_8_csgw9w.png",
      brand: "WILLARD",
      name: "CAMBIO INMEDIATO 1000/ Caja 42D1000",
      model: "1000",
      caja: "42",
      voltage: "12V",
      cca: "550",
      warranty: "12 meses",
      price: "$420.000",
      dimensions: { largo: "24.2", ancho: "17.5", alto: "17.5" },
      polarity: "Derecha",
      reserveCapacity: "95"
    },
    {
      id: 109,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764456136/w_9_hs2zn8.png",
      brand: "WILLARD",
      name: "CAMBIO INMEDIATO 800 / Caja 35800",
      model: "800",
      caja: "35",
      voltage: "12V",
      cca: "525",
      warranty: "12 meses",
      price: "$380.000",
      dimensions: { largo: "23.0", ancho: "17.3", alto: "22.5" },
      polarity: "Derecha",
      reserveCapacity: "105"
    },
    {
      id: 110,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764456137/w_10_benmz7.png",
      brand: "WILLARD",
      name: "CAMBIO INMEDIATO 1100/ Caja 34D/I-1100",
      model: "1100",
      caja: "34",
      voltage: "12V",
      cca: "645",
      warranty: "12 meses",
      price: "$450.000",
      dimensions: { largo: "26.0", ancho: "17.3", alto: "20.0" },
      polarity: "Derecha",
      reserveCapacity: "120"
    },
    {
      id: 111,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764456138/w_11_garobn.png",
      brand: "WILLARD",
      name: "EXTREMA 1150/ Caja 31H1150",
      model: "1150",
      caja: "31H",
      voltage: "12V",
      cca: "700",
      warranty: "18 meses",
      price: "$520.000",
      dimensions: { largo: "32.9", ancho: "17.1", alto: "23.8" },
      polarity: "Derecha",
      reserveCapacity: "170"
    },
    {
      id: 112,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764456139/w_12_jefsoj.png",
      brand: "WILLARD",
      name: "CAMBIO INMEDIATO 1150/ Caja 27AD/AI-1150",
      model: "1150",
      caja: "27",
      voltage: "12V",
      cca: "700",
      warranty: "12 meses",
      price: "$490.000",
      dimensions: { largo: "30.5", ancho: "17.3", alto: "22.5" },
      polarity: "Derecha",
      reserveCapacity: "145"
    },
    {
      id: 113,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764456143/w_13_fk1sac.png",
      brand: "WILLARD",
      name: "CAMBIO INMEDIATO 1000/ Caja 48D1000",
      model: "1000",
      caja: "48",
      voltage: "12V",
      cca: "600",
      warranty: "12 meses",
      price: "$420.000",
      dimensions: { largo: "27.8", ancho: "17.5", alto: "19.0" },
      polarity: "Derecha",
      reserveCapacity: "105"
    },
    {
      id: 114,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764456144/w_14_uciiq2.png",
      brand: "WILLARD Caja 42D680 ESBIC",
      name: "WILLARD ESBIC 680 /Caja 42D",
      model: "680",
      caja: "42",
      voltage: "12V",
      cca: "370",
      warranty: "18 meses",
      price: "$420.000",
      dimensions: { largo: "24.2", ancho: "17.5", alto: "19.0" },
      polarity: "Derecha",
      reserveCapacity: "60"
    },
    {
      id: 115,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764456148/w_15_xoez9t.png",
      brand: "WILLARD",
      name: "CAMBIO INMEDIATO 850/ Caja NS60D/I-850",
      model: "850",
      caja: "NS60",
      voltage: "12V",
      cca: "470",
      warranty: "12 meses",
      price: "$400.000",
      dimensions: { largo: "23.6", ancho: "12.7", alto: "22.3" },
      polarity: "Derecha",
      reserveCapacity: "85"
    },
    {
      id: 116,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764456149/w_16_xjnyi5.png",
      brand: "WILLARD",
      name: "CAMBIO INMEDIATO 850/ Caja 36D850",
      model: "850",
      caja: "36",
      voltage: "12V",
      cca: "400",
      warranty: "12 meses",
      price: "$400.000",
      dimensions: { largo: "20.7", ancho: "17.5", alto: "17.5" },
      polarity: "Derecha",
      reserveCapacity: "65"
    },
    {
      id: 117,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764456150/w_17_wzzfrc.png",
      brand: "WILLARD",
      name: "CAMBIO INMEDIATO L1/ Caja L1-850",
      model: "L1",
      caja: "L1",
      voltage: "12V",
      cca: "400",
      warranty: "12 meses",
      price: "$400.000",
      dimensions: { largo: "20.6", ancho: "17.5", alto: "17.4" },
      polarity: "Derecha",
      reserveCapacity: "65"
    },
    {
      id: 118,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764456152/w_18_saus48.png",
      brand: "WILLARD",
      name: "CAMBIO INMEDIATO/Caja 47-60",
      model: "47-60",
      caja: "",
      voltage: "12V",
      cca: "640",
      warranty: "12 meses",
      price: "$360.000",
      dimensions: { largo: "26.8", ancho: "17.3", alto: "18.8" },
      polarity: "Derecha",
      reserveCapacity: "90"
    },
    {
      id: 119,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764456152/w_19_h1cvkg.png",
      brand: "WILLARD",
      name: "CAMBIO INMEDIATO EFB/ Caja 48-70",
      model: "48-70",
      caja: "48-70",
      voltage: "12V",
      cca: "740",
      warranty: "12 meses",
      price: "$390.000",
      dimensions: { largo: "26.8", ancho: "17.3", alto: "18.8" },
      polarity: "Derecha",
      reserveCapacity: "132"
    },
    {
      id: 120,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764456127/w_1_kvomwe.png",
      brand: "WILLARD",
      name: "EXTREMA/ Caja NS40D560K",
      model: "560",
      caja: "NS40D560K",
      voltage: "12V",
      cca: "310",
      warranty: "18 meses",
      price: "$420.000",
      dimensions: { largo: "18.7", ancho: "12.7", alto: "22.3" },
      polarity: "Derecha",
      reserveCapacity: "60"
    }
  ];

  // 21 Baterías Duncan reales
  const duncanBatteries = [
    {
      id: 201,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764470583/d_1_hqpgap.png",
      brand: "DUNCAN",
      name: "Duncan 670/ Caja NS40R",
      model: "NS40R670",
      caja: "NS40R",
      voltage: "12V",
      cca: "350",
      warranty: "12 meses",
      price: "$280.000",
      dimensions: { largo: "17.7", ancho: "12.7", alto: "22.3" },
      polarity: "Derecha",
      reserveCapacity: "65"
    },
    {
      id: 202,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764470583/d_2_gipq6i.png",
      brand: "DUNCAN",
      name: "Duncan 700/ Caja N40R",
      model: "N40R700",
      caja: "N40R",
      voltage: "12V",
      cca: "350",
      warranty: "12 meses",
      price: "$290.000",
      dimensions: { largo: "19.9", ancho: "13.1", alto: "22.6" },
      polarity: "Derecha",
      reserveCapacity: "65"
    },
    {
      id: 203,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764470583/d_3_y_4_cduup8.png",
      brand: "DUNCAN",
      name: "Duncan 750 / Caja N60",
      model: "N60750",
      caja: "N60",
      voltage: "12V",
      cca: "400",
      warranty: "12 meses",
      price: "$320.000",
      dimensions: { largo: "26.0", ancho: "17.6", alto: "22.2" },
      polarity: "Izquierda",
      reserveCapacity: "80"
    },
    {
      id: 204,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764470583/d_3_y_4_cduup8.png",
      brand: "DUNCAN",
      name: "Duncan 750 Caja N60R",
      model: "N60R750",
      caja: "N60R",
      voltage: "12V",
      cca: "400",
      warranty: "12 meses",
      price: "$320.000",
      dimensions: { largo: "26.0", ancho: "17.6", alto: "22.2" },
      polarity: "Derecha",
      reserveCapacity: "80"
    },
    {
      id: 205,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764470583/d_5_nesqv4.png",
      brand: "DUNCAN",
      name: "Duncan 750 / Caja 36R",
      model: "36R750",
      caja: "36R",
      voltage: "12V",
      cca: "350",
      warranty: "12 meses",
      price: "$300.000",
      dimensions: { largo: "20.7", ancho: "17.5", alto: "17.9" },
      polarity: "Derecha",
      reserveCapacity: "60"
    },
    {
      id: 206,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764470583/d_6_yyxnwv.png",
      brand: "DUNCAN",
      name: "Duncan 850 / Caja 42R",
      model: "42R850",
      caja: "42R",
      voltage: "12V",
      cca: "500",
      warranty: "12 meses",
      price: "$340.000",
      dimensions: { largo: "24.0", ancho: "17.4", alto: "17.4" },
      polarity: "Derecha",
      reserveCapacity: "85"
    },
    {
      id: 207,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764470583/d_7_qhhfyg.png",
      brand: "DUNCAN",
      name: "Duncan 950 / Caja 42R",
      model: "42R950",
      caja: "42R",
      voltage: "12V",
      cca: "600",
      warranty: "12 meses",
      price: "$380.000",
      dimensions: { largo: "24.0", ancho: "17.4", alto: "17.4" },
      polarity: "Derecha",
      reserveCapacity: "100"
    },
    {
      id: 208,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764470583/d_8_f4yubm.png",
      brand: "DUNCAN",
      name: "Duncan 850 / Caja 22R",
      model: "22R850",
      caja: "22R",
      voltage: "12V",
      cca: "500",
      warranty: "12 meses",
      price: "$340.000",
      dimensions: { largo: "22.9", ancho: "17.5", alto: "20.5" },
      polarity: "Derecha",
      reserveCapacity: "85"
    },
    {
      id: 209,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764470583/d_8_f4yubm.png",
      brand: "DUNCAN",
      name: "Duncan 850 / Caja 22",
      model: "22850",
      caja: "22",
      voltage: "12V",
      cca: "500",
      warranty: "12 meses",
      price: "$340.000",
      dimensions: { largo: "22.9", ancho: "17.5", alto: "20.5" },
      polarity: "Izquierda",
      reserveCapacity: "85"
    },
    {
      id: 210,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764470583/d_10_emck6p.png",
      brand: "DUNCAN",
      name: "Duncan 1200 / Caja 48R",
      model: "48R1200",
      caja: "48R",
      voltage: "12V",
      cca: "650",
      warranty: "12 meses",
      price: "$450.000",
      dimensions: { largo: "24.0", ancho: "17.4", alto: "20.5" },
      polarity: "Derecha",
      reserveCapacity: "120"
    },
    {
      id: 211,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764470583/d_11_jz1bks.png",
      brand: "DUNCAN",
      name: "Duncan 1000 / Caja 34R",
      model: "34R1000",
      caja: "34R",
      voltage: "12V",
      cca: "600",
      warranty: "12 meses",
      price: "$400.000",
      dimensions: { largo: "26.0", ancho: "17.4", alto: "20.7" },
      polarity: "Derecha",
      reserveCapacity: "100"
    },
    {
      id: 212,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764470583/d_12_w9aw2t.png",
      brand: "DUNCAN",
      name: "Duncan 1000 / Caja 34",
      model: "341000",
      caja: "34",
      voltage: "12V",
      cca: "600",
      warranty: "12 meses",
      price: "$400.000",
      dimensions: { largo: "26.1", ancho: "17.3", alto: "20.7" },
      polarity: "Izquierda",
      reserveCapacity: "100"
    },
    {
      id: 213,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764470583/d_13_nsxne5.png",
      brand: "DUNCAN",
      name: "Duncan 1000 / Caja 35R",
      model: "35R1000",
      caja: "35R",
      voltage: "12V",
      cca: "570",
      warranty: "12 meses",
      price: "$390.000",
      dimensions: { largo: "22.9", ancho: "17.1", alto: "22.4" },
      polarity: "Derecha",
      reserveCapacity: "115"
    },
    {
      id: 214,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764470584/d_14_y_15_qqv7sv.png",
      brand: "DUNCAN",
      name: "Duncan 1150 Caja 24R",
      model: "24R1150",
      caja: "24R",
      voltage: "12V",
      cca: "650",
      warranty: "12 meses",
      price: "$460.000",
      dimensions: { largo: "26.1", ancho: "17.3", alto: "22.4" },
      polarity: "Derecha",
      reserveCapacity: "135"
    },
    {
      id: 215,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764470584/d_14_y_15_qqv7sv.png",
      brand: "DUNCAN",
      name: "Duncan 1150 / Caja 24",
      model: "241150",
      caja: "24",
      voltage: "12V",
      cca: "650",
      warranty: "12 meses",
      price: "$460.000",
      dimensions: { largo: "26.1", ancho: "17.3", alto: "22.4" },
      polarity: "Izquierda",
      reserveCapacity: "135"
    },
    {
      id: 216,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764470584/d_16_y_17_uk5wfj.png",
      brand: "DUNCAN",
      name: "Duncan 1100 / Caja 27R",
      model: "27R1100",
      caja: "27R",
      voltage: "12V",
      cca: "600",
      warranty: "12 meses",
      price: "$440.000",
      dimensions: { largo: "30.7", ancho: "17.2", alto: "22.8" },
      polarity: "Derecha",
      reserveCapacity: "120"
    },
    {
      id: 217,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764470584/d_16_y_17_uk5wfj.png",
      brand: "DUNCAN",
      name: "Duncan 1100 / Caja 27",
      model: "271100",
      caja: "27",
      voltage: "12V",
      cca: "600",
      warranty: "12 meses",
      price: "$440.000",
      dimensions: { largo: "30.7", ancho: "17.2", alto: "22.8" },
      polarity: "Izquierda",
      reserveCapacity: "120"
    },
    {
      id: 218,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764470584/d_18_xdyjzd.png",
      brand: "DUNCAN",
      name: "Duncan 1300 / Caja 49R",
      model: "49R1300",
      caja: "49R",
      voltage: "12V",
      cca: "680",
      warranty: "12 meses",
      price: "$520.000",
      dimensions: { largo: "35.3", ancho: "17.4", alto: "19.0" },
      polarity: "Derecha",
      reserveCapacity: "170"
    },
    {
      id: 219,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764470584/d_19_wbngix.png",
      brand: "DUNCAN",
      name: "Duncan 1250/ Caja 30H Postes ",
      model: "30H1250 POSTE",
      caja: "30H Postes",
      voltage: "12V",
      cca: "700",
      warranty: "12 meses",
      price: "$500.000",
      dimensions: { largo: "33.2", ancho: "17.3", alto: "24.2" },
      polarity: "Izquierda",
      reserveCapacity: "175"
    },
    {
      id: 220,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764470591/d_20_ohyfq5.png",
      brand: "DUNCAN",
      name: "Duncan 1250 31H tornillo",
      model: "31H1250 TORNILLO",
      caja: "31H Tornillo",
      voltage: "12V",
      cca: "700",
      warranty: "12 meses",
      price: "$520.000",
      dimensions: { largo: "33.2", ancho: "17.3", alto: "24.2" },
      polarity: "Izquierda",
      reserveCapacity: "175"
    },
    {
      id: 221,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764470591/d_21_acacg6.png",
      brand: "DUNCAN",
      name: "Duncan 1500/ Caja 4D",
      model: "4D1500",
      caja: "4D",
      voltage: "12V",
      cca: "825",
      warranty: "12 meses",
      price: "$680.000",
      dimensions: { largo: "52.6", ancho: "21.7", alto: "25.7" },
      polarity: "Derecha",
      reserveCapacity: "250"
    }
  ];

  // 2 Baterías Coéxito reales
  const coexitoBatteries = [
    {
      id: 301,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764444224/Bater%C3%ADa_Co%C3%A9xito_650_-_42_bbhg0h.png",
      brand: "COÉXITO",
      name: "COÉXITO 650 / Cajas 42IST",
      model: "42IST650",
      caja: "42IST650",
      voltage: "12V",
      cca: "315",
      warranty: "12 meses",
      price: "$250.000",
      dimensions: { largo: "24.0", ancho: "17.0", alto: "17.0" },
      polarity: "Derecha",
      reserveCapacity: "50"
    },
    {
      id: 302,
      image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764444223/Bater%C3%ADa_Co%C3%A9xito_730_-_42_qvbfxm.png",
      brand: "COÉXITO",
      name: "COÉXITO 730 /Cajas 42IST",
      model: "42IST730",
      caja: "42IST730",
      voltage: "12V",
      cca: "470",
      warranty: "12 meses",
      price: "$300.000",
      dimensions: { largo: "24.0", ancho: "17.0", alto: "17.0" },
      polarity: "Derecha",
      reserveCapacity: "80"
    }
  ];

  // Combinar todas las baterías
  const allBatteries = [...macBatteries, ...willardBatteries, ...duncanBatteries, ...coexitoBatteries];

  // Filtrar productos según la categoría seleccionada
  const getFilteredProducts = () => {
    switch(selectedCategory) {
      case 0: // Todas
        return allBatteries;
      case 1: // Mac
        return macBatteries;
      case 2: // Willard
        return willardBatteries;
      case 3: // Duncan
        return duncanBatteries;
      case 4: // Coéxito
        return coexitoBatteries;
      default:
        return allBatteries;
    }
  };

  const products = getFilteredProducts();

  // Obtener nombre de categoría para el contador
  const getCategoryName = () => {
    switch(selectedCategory) {
      case 0:
        return `${allBatteries.length} referencias de baterías disponibles`;
      case 1:
        return `${macBatteries.length} referencias de baterías disponibles Mac`;
      case 2:
        return `${willardBatteries.length} referencias de baterías disponibles Willard`;
      case 3:
        return `${duncanBatteries.length} referencias de baterías disponibles Duncan`;
      case 4:
        return `${coexitoBatteries.length} referencias de baterías disponibles Coéxito`;
      default:
        return `${allBatteries.length} referencias de baterías disponibles`;
    }
  };

  const faqs = [
    {
      question: "¿Cuánto tiempo dura una batería de auto?",
      answer:
        "En promedio, una batería de auto dura entre 3 y 5 años, dependiendo del uso, mantenimiento y condiciones climáticas.",
    },
    {
      question: "¿Qué significa CCA en una batería?",
      answer:
        "CCA (Cold Cranking Amps) es la medida de la capacidad de arranque en frío. Indica la corriente que puede entregar la batería a 0°F durante 30 segundos.",
    },
    {
      question: "¿Ofrecen servicio de instalación?",
      answer:
        "Sí, ofrecemos servicio de instalación profesional completamente gratuito con la compra de cualquier batería.",
    },
    {
      question: "¿Qué garantía tienen las baterías?",
      answer:
        "Nuestras baterías incluyen garantía de 12 a 24 meses según el modelo, cubriendo defectos de fabricación.",
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(
      "¡Gracias por tu mensaje! Nos pondremos en contacto pronto.",
    );
    setFormData({ name: "", email: "", message: "" });
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const headerHeight = 86; // Height of fixed header
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className="bg-white w-full min-h-screen">
      {/* Header */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        className="fixed top-0 left-0 right-0 z-50 bg-black shadow-lg"
      >
        <div className="max-w-[1152px] mx-auto px-4 sm:px-6 md:px-10 lg:px-20 h-[70px] sm:h-[80px] md:h-[86px] flex items-center justify-between">
          {/* Logo con batería de Figma */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 sm:gap-3 cursor-pointer relative h-[45px] sm:h-[55px] md:h-[62px]"
          >
            {/* Battery Logo SVG from Figma */}
            <div className="w-[80px] sm:w-[95px] md:w-[110px] h-[45px] sm:h-[55px] md:h-[62px] relative overflow-clip">
              <div className="absolute inset-[13.89%_13.39%_13.88%_13.39%]">
                <svg
                  className="block size-full"
                  fill="none"
                  preserveAspectRatio="none"
                  viewBox="0 0 81 45"
                >
                  <path
                    d={svgPathsHeader.p3c98b0f0}
                    fill="url(#paint0_linear_header)"
                  />
                  <defs>
                    <linearGradient
                      gradientUnits="userSpaceOnUse"
                      id="paint0_linear_header"
                      x1="0"
                      x2="80.5512"
                      y1="22.3875"
                      y2="22.3875"
                    >
                      <stop offset="0.03" stopColor="#A6A6A6" />
                      <stop offset="0.07" stopColor="#7E7E7E" />
                      <stop offset="0.1" stopColor="#5B5B5A" />
                      <stop offset="0.14" stopColor="#40403E" />
                      <stop offset="0.17" stopColor="#2C2C2A" />
                      <stop offset="0.21" stopColor="#20201E" />
                      <stop offset="0.25" stopColor="#1D1D1B" />
                      <stop offset="0.34" stopColor="#60605F" />
                      <stop offset="0.42" stopColor="#929292" />
                      <stop offset="0.46" stopColor="#A6A6A6" />
                      <stop offset="0.55" stopColor="#F4E70B" />
                    </linearGradient>
                  </defs>
                </svg>

                {/* Battery details */}
                <div className="absolute inset-[80.07%_34.66%_15.08%_34.34%]">
                  <svg
                    className="block size-full"
                    fill="none"
                    preserveAspectRatio="none"
                    viewBox="0 0 35 3"
                  >
                    <path
                      d={svgPathsHeader.pb4e400}
                      fill="url(#paint0_linear_detail1)"
                    />
                    <defs>
                      <linearGradient
                        gradientUnits="userSpaceOnUse"
                        id="paint0_linear_detail1"
                        x1="0"
                        x2="34.0929"
                        y1="1.5049"
                        y2="1.5049"
                      >
                        <stop
                          offset="0.02"
                          stopColor="#FAFAFA"
                        />
                        <stop
                          offset="0.55"
                          stopColor="#F6F6F6"
                        />
                        <stop
                          offset="0.83"
                          stopColor="#F6F6F6"
                        />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>

                <div className="absolute inset-[45.53%_34.42%_45.53%_34.59%]">
                  <svg
                    className="block size-full"
                    fill="none"
                    preserveAspectRatio="none"
                    viewBox="0 0 35 6"
                  >
                    <path
                      d={svgPathsHeader.p3f678d00}
                      fill="url(#paint0_linear_detail2)"
                    />
                    <defs>
                      <linearGradient
                        gradientUnits="userSpaceOnUse"
                        id="paint0_linear_detail2"
                        x1="0"
                        x2="34.0929"
                        y1="2.7728"
                        y2="2.7728"
                      >
                        <stop
                          offset="0.02"
                          stopColor="#FAFAFA"
                        />
                        <stop
                          offset="0.55"
                          stopColor="#F6F6F6"
                        />
                        <stop
                          offset="0.83"
                          stopColor="#F6F6F6"
                        />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>

                <svg
                  className="absolute inset-[55.83%_50.44%_21.14%_34.67%]"
                  fill="none"
                  preserveAspectRatio="none"
                  viewBox="0 0 17 15"
                >
                  <path
                    d={svgPathsHeader.p3b117300}
                    fill="#E5201C"
                  />
                </svg>

                <svg
                  className="absolute inset-[55.82%_34.98%_21.14%_46.37%]"
                  fill="none"
                  preserveAspectRatio="none"
                  viewBox="0 0 21 15"
                >
                  <path
                    d={svgPathsHeader.p1d843900}
                    fill="#CAC9C9"
                  />
                </svg>

                <svg
                  className="absolute inset-[55.82%_46.07%_21.14%_46.04%]"
                  fill="none"
                  preserveAspectRatio="none"
                  viewBox="0 0 9 15"
                >
                  <path
                    d={svgPathsHeader.pf550900}
                    fill="#EFE51E"
                  />
                </svg>

                <svg
                  className="absolute inset-[65.58%_57.22%_30.91%_36.73%]"
                  fill="none"
                  preserveAspectRatio="none"
                  viewBox="0 0 7 3"
                >
                  <path
                    d={svgPathsHeader.p28bba530}
                    fill="black"
                  />
                </svg>

                <svg
                  className="absolute inset-[62.43%_37.35%_27.75%_57.4%]"
                  fill="none"
                  preserveAspectRatio="none"
                  viewBox="0 0 6 7"
                >
                  <path
                    d={svgPathsHeader.p3f7ec900}
                    fill="black"
                  />
                </svg>
              </div>
            </div>

            {/* Text */}
            <div className="flex flex-col h-[32px] sm:h-[38px] md:h-[44px] w-auto">
              <div className="flex-1 relative">
                <p className="font-['Poppins:Bold',sans-serif] text-[18px] sm:text-[22px] md:text-[28px] text-[rgba(250,250,250,0.98)] tracking-[-0.5px] uppercase">
                  BATERIAS
                </p>
              </div>
              <div className="relative">
                <p className="font-['Poppins:Regular',sans-serif] text-[11px] sm:text-[13px] md:text-[15px] text-[rgba(250,250,250,0.98)]">
                  DEL CARIBE
                </p>
              </div>
            </div>
          </motion.div>

          {/* Navigation - Desktop */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
            {[
              { name: "Inicio", id: "hero" },
              { name: "Productos", id: "catalogo" },
              { name: "Marcas", id: "servicios" },
            ].map((item) => (
              <motion.button
                key={item.name}
                whileHover={{ scale: 1.1, color: "#ffb000" }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection(item.id)}
                className="text-white text-[14px] xl:text-[16px] font-['Poppins:Regular',sans-serif] transition-colors relative"
              >
                {item.name}
              </motion.button>
            ))}
          </nav>

          {/* CTA Button - Desktop */}
          <motion.button
            whileHover={{
              scale: 1.05,
              backgroundColor: "#e8ba33",
            }}
            whileTap={{ scale: 0.95 }}
            onClick={() => scrollToSection("contacto")}
            className="hidden lg:block bg-[#fac840] text-black px-3 xl:px-4 py-2 rounded-lg font-['Poppins:Bold',sans-serif] text-[12px] xl:text-[14px] h-[32px] xl:h-[36px]"
          >
            Contáctanos
          </motion.button>

          {/* Mobile Menu Button */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden text-white p-2"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </motion.button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-black border-t border-gray-800"
            >
              <div className="px-4 py-4 space-y-3">
                {[
                  { name: "Inicio", id: "hero" },
                  { name: "Productos", id: "catalogo" },
                  { name: "Marcas", id: "marcas" },
                ].map((item) => (
                  <motion.button
                    key={item.name}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      scrollToSection(item.id);
                      setTimeout(() => setMobileMenuOpen(false), 300);
                    }}
                    className="block w-full text-left text-white text-[16px] font-['Poppins:Regular',sans-serif] py-2 px-4 hover:bg-gray-800 rounded transition-colors"
                  >
                    {item.name}
                  </motion.button>
                ))}
                <motion.a
                  href="https://wa.link/wx5dcm"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block w-full bg-[#fac840] text-black px-4 py-3 rounded-lg font-['Poppins:Bold',sans-serif] text-[14px] text-center"
                >
                  Contáctanos
                </motion.a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Hero Section */}
      <section
        id="hero"
        className="relative min-h-screen bg-black overflow-hidden pt-[70px] sm:pt-[80px] md:pt-[86px]"
      >
        {/* Background Image */}
        <div className="absolute inset-0">
          {/* Gradient overlay for better text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 sm:from-black/80 sm:via-black/50 to-transparent z-10" />
          {/* Full background image */}
          <img
            src={imgHeroBackground}
            alt="MAC Battery Background"
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* Content Container */}
        <div className="relative z-20 max-w-[1152px] mx-auto px-4 sm:px-6 md:px-10 lg:px-20 h-full min-h-[calc(100vh-70px)] sm:min-h-[calc(100vh-80px)] md:min-h-[calc(100vh-86px)] flex items-center bg-[rgba(0,0,0,0)]">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-2xl w-full"
          >
            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="mb-4 sm:mb-6 leading-tight"
            >
              <span className="block font-['Poppins:Bold',sans-serif] text-[32px] sm:text-[42px] md:text-[52px] lg:text-[64px] text-[#f8c842] leading-[1.2]">
                Potencia
              </span>
              <span className="block font-['Poppins:Bold',sans-serif] text-[32px] sm:text-[42px] md:text-[52px] lg:text-[64px] text-white leading-[1.2]">
                Imparable para tu vehículo.
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="mb-6 sm:mb-8 md:mb-10"
            >
              <p className="font-['Poppins:Regular',sans-serif] text-[14px] sm:text-[16px] md:text-[18px] lg:text-[20px] text-[rgba(255,255,255,0.9)] leading-[1.5]">
                Descubre nuestra gama de baterías de{" "}
                <span className="text-[#ff4444]">alto rendimiento</span>,
                <br className="hidden sm:block" />
                diseñadas para ofrecer durabilidad y confiabilidad
                <br className="hidden sm:block" />
                sin igual en cada viaje.
              </p>
            </motion.div>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-stretch sm:items-center"
            >
              <motion.button
                whileHover={{
                  scale: 1.05,
                  backgroundColor: "#e0b838",
                }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection("catalogo")}
                className="bg-[#f8c842] rounded-[12px] h-[48px] sm:h-[52px] md:h-[56px] px-6 sm:px-8 flex items-center justify-center w-full sm:w-auto"
              >
                <span className="font-['Poppins:SemiBold',sans-serif] text-[14px] sm:text-[15px] md:text-[16px] text-black">
                  Ver Catalogo Ahora
                </span>
              </motion.button>

              <motion.a
                href="https://wa.link/wx5dcm"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{
                  scale: 1.05,
                }}
                whileTap={{ scale: 0.95 }}
                className="content-stretch flex flex-col items-start relative cursor-pointer w-full sm:w-auto"
              >
                <div className="box-border content-stretch flex flex-col h-[47px] items-start p-[2.4px] relative rounded-[2.68435e+07px] shrink-0 w-full sm:w-[193.225px]">
                  <div aria-hidden="true" className="absolute border-[2.4px] border-solid border-white inset-0 pointer-events-none rounded-[2.68435e+07px]" />
                  <div className="relative shrink-0 w-full">
                    <div className="flex flex-row items-center size-full">
                      <div className="box-border content-stretch flex gap-[10px] items-center px-[17px] py-[6px] relative w-full">
                        {/* WhatsApp Icon */}
                        <div className="content-stretch flex flex-col items-start relative shrink-0 size-[30px]">
                          <div className="h-[30px] overflow-clip relative shrink-0 w-full">
                            <div className="absolute contents inset-[8.33%_8.54%]">
                              <div className="absolute inset-[8.33%_8.54%]">
                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25 25">
                                  <path d={svgPathsWhatsApp.p26509e00} fill="white" />
                                </svg>
                              </div>
                            </div>
                          </div>
                        </div>
                        {/* Text */}
                        <div className="h-[24px] relative shrink-0 w-[87.425px]">
                          <p className="absolute font-['Poppins:Bold',sans-serif] leading-[24px] left-0 not-italic text-[16px] text-nowrap text-white top-[0.8px] whitespace-pre">WhatsApp</p>
                        </div>
                        {/* Arrow Icon */}
                        <div className="flex items-center justify-center relative shrink-0 size-[21px]" style={{ "--transform-inner-width": "21", "--transform-inner-height": "21" } as React.CSSProperties}>
                          <div className="flex-none rotate-[90deg]">
                            <div className="content-stretch flex flex-col items-start relative size-[21px]">
                              <div className="h-[21px] overflow-clip relative shrink-0 w-full">
                                <div className="absolute contents inset-[6.25%_24.88%_6.25%_25.06%]">
                                  <div className="absolute inset-[6.25%_24.88%_6.25%_25.06%]">
                                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 19">
                                      <path clipRule="evenodd" d={svgPathsWhatsApp.p9a98300} fill="white" fillRule="evenodd" />
                                    </svg>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Marcas de autos */}
      <section id="marcas" className="py-12 sm:py-16 md:py-20 lg:py-24 bg-black">
        <div className="max-w-[1152px] mx-auto px-4 sm:px-6 md:px-10 lg:px-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-8 sm:mb-10 md:mb-12 lg:mb-16"
          >
            <h2 className="text-[24px] sm:text-[28px] md:text-[36px] lg:text-[48px] font-semibold text-white mb-3 sm:mb-4 px-4 leading-tight">
              Venta de baterías para todas las marcas de carros
            </h2>
            <p className="text-[14px] sm:text-[16px] md:text-[18px] lg:text-[20px] text-gray-400 px-4">
              Disponemos de baterías para todas las marcas de
              vehículos en el mercado colombiano
            </p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 md:gap-5 lg:gap-6">
            {/* Toyota */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0 * 0.08, duration: 0.5 }}
              whileHover={{ scale: 1.1, y: -8, backgroundColor: "rgba(255,176,0,0.1)" }}
              className="bg-[#1a1a1a] rounded-[14px] flex items-center justify-center cursor-pointer transition-all border border-transparent hover:border-[#ffb000]/30 h-[100px]"
            >
              <div className="relative shrink-0 size-[107px]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 107 107">
                  <path d={svgPathsBrands.p3c6fd600} fill="white" />
                </svg>
              </div>
            </motion.div>

            {/* Nissan */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1 * 0.08, duration: 0.5 }}
              whileHover={{ scale: 1.1, y: -8, backgroundColor: "rgba(255,176,0,0.1)" }}
              className="bg-[#1a1a1a] rounded-[14px] flex items-center justify-center cursor-pointer transition-all border border-transparent hover:border-[#ffb000]/30 h-[100px]"
            >
              <div className="relative shrink-0 size-[72px]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 72 72">
                  <path d={svgPathsBrands.p39700ab0} fill="white" />
                </svg>
              </div>
            </motion.div>

            {/* Suzuki */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 2 * 0.08, duration: 0.5 }}
              whileHover={{ scale: 1.1, y: -8, backgroundColor: "rgba(255,176,0,0.1)" }}
              className="bg-[#1a1a1a] rounded-[14px] flex items-center justify-center cursor-pointer transition-all border border-transparent hover:border-[#ffb000]/30 h-[100px]"
            >
              <div className="relative shrink-0 size-[70px]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 70 70">
                  <g clipPath="url(#clip0_suzuki)">
                    <path d={svgPathsBrands.p14acf480} fill="white" />
                    <path d={svgPathsBrands.p27e80040} fill="white" />
                    <path d={svgPathsBrands.p39992e00} fill="white" />
                    <path d={svgPathsBrands.p2b769980} fill="white" />
                    <path d={svgPathsBrands.p36eeeac0} fill="white" />
                    <path d={svgPathsBrands.pe799780} fill="white" />
                    <path d={svgPathsBrands.p33ea6a00} fill="white" />
                  </g>
                  <defs>
                    <clipPath id="clip0_suzuki">
                      <rect fill="white" height="70" width="70" />
                    </clipPath>
                  </defs>
                </svg>
              </div>
            </motion.div>

            {/* Renault */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 3 * 0.08, duration: 0.5 }}
              whileHover={{ scale: 1.1, y: -8, backgroundColor: "rgba(255,176,0,0.1)" }}
              className="bg-[#1a1a1a] rounded-[14px] flex items-center justify-center cursor-pointer transition-all border border-transparent hover:border-[#ffb000]/30 h-[100px]"
            >
              <div className="h-[48px] relative shrink-0 w-[118px]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 118 48">
                  <g clipPath="url(#clip0_renault)">
                    <path d={svgPathsBrands.pc537280} fill="white" />
                    <path d={svgPathsBrands.p193a4800} fill="white" />
                    <path d={svgPathsBrands.p38c9cb00} fill="white" />
                    <path d={svgPathsBrands.p3337af00} fill="white" />
                    <path d={svgPathsBrands.p362a072} fill="white" />
                    <path d={svgPathsBrands.p2edb0900} fill="white" />
                    <path d={svgPathsBrands.p94a2500} fill="white" />
                    <path d={svgPathsBrands.p1fa1df0} fill="white" />
                    <path d={svgPathsBrands.p1831df40} fill="white" />
                  </g>
                  <defs>
                    <clipPath id="clip0_renault">
                      <rect fill="white" height="48" width="118" />
                    </clipPath>
                  </defs>
                </svg>
              </div>
            </motion.div>

            {/* Kia */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 4 * 0.08, duration: 0.5 }}
              whileHover={{ scale: 1.1, y: -8, backgroundColor: "rgba(255,176,0,0.1)" }}
              className="bg-[#1a1a1a] rounded-[14px] flex items-center justify-center cursor-pointer transition-all border border-transparent hover:border-[#ffb000]/30 h-[100px]"
            >
              <div className="relative shrink-0 size-[82px]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 82 82">
                  <path d={svgPathsBrands.p1cbaf500} fill="white" />
                </svg>
              </div>
            </motion.div>

            {/* Hyundai */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 5 * 0.08, duration: 0.5 }}
              whileHover={{ scale: 1.1, y: -8, backgroundColor: "rgba(255,176,0,0.1)" }}
              className="bg-[#1a1a1a] rounded-[14px] flex items-center justify-center cursor-pointer transition-all border border-transparent hover:border-[#ffb000]/30 h-[100px]"
            >
              <div className="h-[114px] relative shrink-0 w-[115px]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 115 114">
                  <path d={svgPathsBrands.p2543b180} fill="white" />
                </svg>
              </div>
            </motion.div>

            {/* Audi */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 6 * 0.08, duration: 0.5 }}
              whileHover={{ scale: 1.1, y: -8, backgroundColor: "rgba(255,176,0,0.1)" }}
              className="bg-[#1a1a1a] rounded-[14px] flex items-center justify-center cursor-pointer transition-all border border-transparent hover:border-[#ffb000]/30 h-[100px]"
            >
              <div className="relative shrink-0 size-[88px]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 88 88">
                  <path clipRule="evenodd" d={svgPathsBrands.p16a7180} fill="white" fillRule="evenodd" />
                </svg>
              </div>
            </motion.div>

            {/* Mazda */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 7 * 0.08, duration: 0.5 }}
              whileHover={{ scale: 1.1, y: -8, backgroundColor: "rgba(255,176,0,0.1)" }}
              className="bg-[#1a1a1a] rounded-[14px] flex items-center justify-center cursor-pointer transition-all border border-transparent hover:border-[#ffb000]/30 h-[100px]"
            >
              <div className="h-[56px] relative shrink-0 w-[52px]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 52 56">
                  <g clipPath="url(#clip0_mazda)">
                    <path d={svgPathsBrands.p33e69500} fill="white" />
                    <path d={svgPathsBrands.p248d6100} fill="white" />
                    <path d={svgPathsBrands.p35a26380} fill="white" />
                    <path d={svgPathsBrands.pcd17ec0} fill="white" />
                    <path d={svgPathsBrands.p72ce980} fill="white" />
                    <path d={svgPathsBrands.p24db7e80} fill="white" />
                  </g>
                  <defs>
                    <clipPath id="clip0_mazda">
                      <rect fill="white" height="56" width="52" />
                    </clipPath>
                  </defs>
                </svg>
              </div>
            </motion.div>

            {/* Volkswagen */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 8 * 0.08, duration: 0.5 }}
              whileHover={{ scale: 1.1, y: -8, backgroundColor: "rgba(255,176,0,0.1)" }}
              className="bg-[#1a1a1a] rounded-[14px] flex items-center justify-center cursor-pointer transition-all border border-transparent hover:border-[#ffb000]/30 h-[100px]"
            >
              <div className="h-[60px] relative shrink-0 w-[98px]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 98 60">
                  <g clipPath="url(#clip0_vw)">
                    <path d={svgPathsBrands.p202dd6f0} fill="white" />
                    <path d={svgPathsBrands.pc6d4e80} fill="white" />
                    <path d={svgPathsBrands.p3eea5000} fill="white" />
                    <path d={svgPathsBrands.p20030780} fill="white" />
                    <path d={svgPathsBrands.p35a56f00} fill="white" />
                    <path d={svgPathsBrands.p3a304e80} fill="white" />
                    <path d={svgPathsBrands.p2fd85a80} fill="white" />
                    <path d={svgPathsBrands.p2448c080} fill="white" />
                    <path d={svgPathsBrands.p262ea800} fill="white" />
                    <path d={svgPathsBrands.p371b6480} fill="white" />
                    <path d={svgPathsBrands.p1042f000} fill="white" />
                    <path d={svgPathsBrands.pacb100} fill="white" />
                    <path d={svgPathsBrands.p23689d80} fill="white" />
                    <path d={svgPathsBrands.p35256c80} fill="white" />
                    <path d={svgPathsBrands.p1d350300} fill="white" />
                    <path d={svgPathsBrands.p3c627280} fill="white" />
                  </g>
                  <defs>
                    <clipPath id="clip0_vw">
                      <rect fill="white" height="60" width="98" />
                    </clipPath>
                  </defs>
                </svg>
              </div>
            </motion.div>

            {/* Ford */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 9 * 0.08, duration: 0.5 }}
              whileHover={{ scale: 1.1, y: -8, backgroundColor: "rgba(255,176,0,0.1)" }}
              className="bg-[#1a1a1a] rounded-[14px] flex items-center justify-center cursor-pointer transition-all border border-transparent hover:border-[#ffb000]/30 h-[100px]"
            >
              <svg className="block size-full max-w-[120px] max-h-[80px]" fill="none" preserveAspectRatio="none" viewBox="0 0 180 100">
                <path clipRule="evenodd" d={svgPathsBrands.p1f33fe00} fill="white" fillRule="evenodd" />
              </svg>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Beneficios */}
      <section id="servicios" className="py-12 sm:py-16 md:py-20 lg:py-24 bg-black">
        <div className="max-w-[1152px] mx-auto px-4 sm:px-6 md:px-10 lg:px-20">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8 sm:mb-10 md:mb-12 lg:mb-16"
          >
            <h2 className="font-['Poppins:Regular',sans-serif] text-[24px] sm:text-[28px] md:text-[32px] lg:text-[36px] text-center text-white mb-2">
              ¿Por Qué Elegirnos?
            </h2>
            <p className="font-['Poppins:Regular',sans-serif] text-[14px] sm:text-[16px] md:text-[18px] lg:text-[20px] text-[#99a1af] text-center max-w-[672px] mx-auto px-4">
              Ofrecemos más que solo baterías, brindamos una
              experiencia completa de servicio
            </p>
          </motion.div>

          {/* Benefits Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
            {/* Entrega a Domicilio */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              whileHover={{
                scale: 1.03,
                borderColor: "#ffb000",
              }}
              className="bg-[#2a2a2a] border-[#ffb000] border-[1.6px] border-solid rounded-[12px] md:rounded-[16px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] p-5 sm:p-6 md:p-8 relative cursor-pointer transition-all"
            >
              {/* Icon */}
              <div className="bg-gradient-to-b from-[#ffb000] via-[#ffc740] to-[#ffb000] rounded-[12px] md:rounded-[14px] shadow-[0px_0px_20px_0px_rgba(255,176,0,0.5)] w-[48px] h-[48px] sm:w-[52px] sm:h-[52px] md:w-[56px] md:h-[56px] flex items-center justify-center mb-4 sm:mb-5 md:mb-6">
                <svg
                  className="w-[28px] h-[28px]"
                  fill="none"
                  viewBox="0 0 28 28"
                >
                  <path
                    d={svgPathsBenefits.p310b3f00}
                    stroke="black"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.33333"
                  />
                  <path
                    d="M17.5 21H10.5"
                    stroke="black"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.33333"
                  />
                  <path
                    d={svgPathsBenefits.p3a5ba480}
                    stroke="black"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.33333"
                  />
                  <path
                    d={svgPathsBenefits.pa689e00}
                    stroke="black"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.33333"
                  />
                  <path
                    d={svgPathsBenefits.p2d80ee00}
                    stroke="black"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.33333"
                  />
                </svg>
              </div>

              {/* Title */}
              <h3 className="font-['Poppins:Regular',sans-serif] text-[#ffb000] text-[17px] sm:text-[18px] md:text-[20px] mb-2 sm:mb-3">
                Entrega a Domicilio
              </h3>

              {/* Description */}
              <p className="font-['Poppins:Regular',sans-serif] text-[#d1d5dc] text-[14px] sm:text-[15px] md:text-[16px] leading-relaxed">
                Gratis solo a los servicios en la ciudad de
                Barranquilla
              </p>
            </motion.div>

            {/* Instalación Gratis */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              whileHover={{
                scale: 1.03,
                borderColor: "#ffb000",
              }}
              className="bg-[#2a2a2a] border-[#ffb000] border-[1.6px] border-solid rounded-[12px] md:rounded-[16px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] p-5 sm:p-6 md:p-8 relative cursor-pointer transition-all"
            >
              {/* Icon */}
              <div className="bg-gradient-to-b from-[#ffb000] via-[#ffc740] to-[#ffb000] rounded-[12px] md:rounded-[14px] shadow-[0px_0px_20px_0px_rgba(255,176,0,0.5)] w-[48px] h-[48px] sm:w-[52px] sm:h-[52px] md:w-[56px] md:h-[56px] flex items-center justify-center mb-4 sm:mb-5 md:mb-6">
                <svg
                  className="w-[28px] h-[28px]"
                  fill="none"
                  viewBox="0 0 28 28"
                >
                  <path
                    d={svgPathsBenefits.pe386d00}
                    stroke="black"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.33333"
                  />
                </svg>
              </div>

              {/* Title */}
              <h3 className="font-['Poppins:Regular',sans-serif] text-[#ffb000] text-[17px] sm:text-[18px] md:text-[20px] mb-2 sm:mb-3">
                Instalación Gratis
              </h3>

              {/* Description */}
              <p className="font-['Poppins:Regular',sans-serif] text-[#d1d5dc] text-[14px] sm:text-[15px] md:text-[16px] leading-relaxed">
                Nuestros técnicos certificados instalan tu
                batería sin cargo extra
              </p>
            </motion.div>

            {/* Asesoría Experta */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              whileHover={{
                scale: 1.03,
                borderColor: "#ffb000",
              }}
              className="bg-[#2a2a2a] border-[#ffb000] border-[1.6px] border-solid rounded-[12px] md:rounded-[16px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] p-5 sm:p-6 md:p-8 relative cursor-pointer transition-all"
            >
              {/* Icon */}
              <div className="bg-gradient-to-b from-[#ffb000] via-[#ffc740] to-[#ffb000] rounded-[12px] md:rounded-[14px] shadow-[0px_0px_20px_0px_rgba(255,176,0,0.5)] w-[48px] h-[48px] sm:w-[52px] sm:h-[52px] md:w-[56px] md:h-[56px] flex items-center justify-center mb-4 sm:mb-5 md:mb-6">
                <svg
                  className="w-[28px] h-[28px]"
                  fill="none"
                  viewBox="0 0 28 28"
                >
                  <path
                    d={svgPathsBenefits.p199a5520}
                    stroke="black"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.33333"
                  />
                </svg>
              </div>

              {/* Title */}
              <h3 className="font-['Poppins:Regular',sans-serif] leading-[28px] text-[#ffb000] text-[20px] mb-3">
                Asesoría Experta
              </h3>

              {/* Description */}
              <p className="font-['Poppins:Regular',sans-serif] text-[#d1d5dc] text-[14px] sm:text-[15px] md:text-[16px] leading-relaxed">
                Ayuda profesional para elegir la batería
                perfecta para tu vehículo
              </p>
            </motion.div>

            {/* Pagos Flexibles */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              whileHover={{
                scale: 1.03,
                borderColor: "#ffb000",
              }}
              className="bg-[#2a2a2a] border-[#ffb000] border-[1.6px] border-solid rounded-[12px] md:rounded-[16px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] p-5 sm:p-6 md:p-8 relative cursor-pointer transition-all"
            >
              {/* Icon */}
              <div className="bg-gradient-to-b from-[#ffb000] via-[#ffc740] to-[#ffb000] rounded-[12px] md:rounded-[14px] shadow-[0px_0px_20px_0px_rgba(255,176,0,0.5)] w-[48px] h-[48px] sm:w-[52px] sm:h-[52px] md:w-[56px] md:h-[56px] flex items-center justify-center mb-4 sm:mb-5 md:mb-6">
                <svg
                  className="w-[28px] h-[28px]"
                  fill="none"
                  viewBox="0 0 28 28"
                >
                  <path
                    d={svgPathsBenefits.p16ba480}
                    stroke="black"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.33333"
                  />
                  <path
                    d="M2.33333 11.6667H25.6667"
                    stroke="black"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.33333"
                  />
                </svg>
              </div>

              {/* Title */}
              <h3 className="font-['Poppins:Regular',sans-serif] text-[#ffb000] text-[17px] sm:text-[18px] md:text-[20px] mb-2 sm:mb-3">
                Pagos Flexibles
              </h3>

              {/* Description */}
              <p className="font-['Poppins:Regular',sans-serif] text-[#d1d5dc] text-[14px] sm:text-[15px] md:text-[16px] leading-relaxed">
                Múltiples opciones de pago
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Catálogo de Productos */}
      <section id="catalogo" className="py-12 sm:py-16 md:py-20 lg:py-24 bg-black">
        <div className="max-w-[1152px] mx-auto px-4 sm:px-6 md:px-10 lg:px-20">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-8 sm:mb-10 md:mb-12"
          >
            <h2 className="font-['Poppins:Regular',sans-serif] text-[24px] sm:text-[28px] md:text-[32px] lg:text-[36px] text-white mb-2">
              Catálogo de Productos
            </h2>
            <p className="font-['Poppins:Regular',sans-serif] text-[14px] sm:text-[16px] md:text-[18px] lg:text-[20px] text-[#99a1af]">
              Selecciona la marca de batería que necesitas
            </p>
          </motion.div>

          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-8 sm:mb-10 md:mb-12">
            {[
              { image: null, label: "Todas", icon: "car" },
              { image: imgProductCatalog2, label: "Mac" },
              { image: imgProductCatalog1, label: "Willard" },
              { image: imgProductCatalog, label: "Duncan" },
              { image: "https://res.cloudinary.com/dmqnhkeg7/image/upload/v1764694508/Adobe_Express_-_file_izi5xv.png", label: "Coéxito" },
            ].map((category, index) => (
              <motion.button
                key={index}
                whileHover={{ scale: 1.05, y: -4 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setSelectedCategory(index);
                  setCurrentPage(1);
                }}
                className={`w-[120px] sm:w-[140px] md:w-[150px] lg:w-[160px] h-[140px] sm:h-[156px] md:h-[166px] lg:h-[176px] rounded-[12px] md:rounded-[16px] overflow-hidden transition-all border ${
                  selectedCategory === index
                    ? "border-[rgba(150,110,22,0.8)] shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.1),0px_2px_4px_-2px_rgba(0,0,0,0.1)]"
                    : "border-[rgba(150,110,22,0.5)] shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.1),0px_2px_4px_-2px_rgba(0,0,0,0.1)]"
                }`}
              >
                <div className="h-[100px] sm:h-[116px] md:h-[123px] lg:h-[128px] bg-[#2d2d2d] flex items-center justify-center rounded-tl-[12px] md:rounded-tl-[16px] rounded-tr-[12px] md:rounded-tr-[16px]">
                  {category.icon === "car" ? (
                    <svg
                      className="w-[60px] h-[60px] sm:w-[75px] sm:h-[75px] md:w-[85px] md:h-[85px] lg:w-[92px] lg:h-[92px]"
                      fill="none"
                      viewBox="0 0 92 92"
                    >
                      <path
                        d={svgPathsCatalog.p3ecd4300}
                        fill="white"
                      />
                    </svg>
                  ) : (
                    <img
                      src={category.image}
                      alt={category.label}
                      className="w-full h-full object-contain p-2"
                    />
                  )}
                </div>
                <div className="h-[40px] sm:h-[40px] md:h-[43px] lg:h-[48px] bg-[#2d2d2d] flex items-center justify-center">
                  <p className="font-['Poppins:Regular',sans-serif] text-[12px] sm:text-[13px] md:text-[14px] text-center text-white tracking-[0.35px] uppercase">
                    {category.label}
                  </p>
                </div>
              </motion.button>
            ))}
          </div>

          {/* Results Counter */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            key={selectedCategory}
            className="font-['Poppins:Regular',sans-serif] text-[#99a1af] text-[14px] sm:text-[15px] md:text-[16px] text-center mb-6 sm:mb-7 md:mb-8"
          >
            {getCategoryName()}
          </motion.p>

          {/* Products Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`${selectedCategory}-${currentPage}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8"
            >
              {products
                .slice((currentPage - 1) * 9, currentPage * 9)
                .map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      delay: index * 0.1,
                      duration: 0.5,
                    }}
                    whileHover={{ y: -8, scale: 1.02 }}
                    className="bg-[#1a1a1a] rounded-[12px] md:rounded-[16px] overflow-hidden border-[0.8px] border-[rgba(255,176,0,0.5)] hover:border-[rgba(255,176,0,0.8)] transition-all cursor-pointer shadow-lg"
                  >
                    {/* Product Image */}
                    <div className="relative h-[200px] sm:h-[250px] md:h-[280px] lg:h-[313px] bg-[rgb(0,0,0)] flex items-center justify-center p-4 sm:p-6 md:p-8">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-contain"
                      />
                    </div>

                    {/* Product Details */}
                    <div className="p-4 sm:p-5 md:p-6">
                      {/* Product Title */}
                      <h3 className="font-['Poppins:Regular',sans-serif] text-[#ffb000] text-[16px] sm:text-[18px] md:text-[20px] mb-3 sm:mb-4 leading-tight">
                        {product.brand === "WILLARD" ? "Baterías Willard " : "Batería "}{product.name}
                      </h3>

                      {/* Ficha Técnica Section */}
                      <div className="mb-4 sm:mb-5 md:mb-6">
                        <p className="font-['Poppins:SemiBold',sans-serif] text-[#ffb000] text-[13px] sm:text-[14px] mb-2">
                          Ficha técnica:
                        </p>
                        <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
                          <p className="font-['Poppins:Regular',sans-serif] text-[#d1d5dc] text-[11px] sm:text-[12px]">
                            • Largo: {product.dimensions.largo}{" "}
                            cm
                          </p>
                          <p className="font-['Poppins:Regular',sans-serif] text-[#d1d5dc] text-[11px] sm:text-[12px]">
                            • Ancho: {product.dimensions.ancho}{" "}
                            cm
                          </p>
                          <p className="font-['Poppins:Regular',sans-serif] text-[#d1d5dc] text-[11px] sm:text-[12px]">
                            • Alto: {product.dimensions.alto} cm
                          </p>
                          <p className="font-['Poppins:Regular',sans-serif] text-[#d1d5dc] text-[11px] sm:text-[12px]">
                            • Polaridad: {product.polarity}
                          </p>
                        </div>
                        <p className="font-['Poppins:Regular',sans-serif] text-[#d1d5dc] text-[11px] sm:text-[12px] mt-1.5 sm:mt-2">
                          • Arranque -18°: {product.cca}{" "}
                          amperios
                        </p>
                        <p className="font-['Poppins:Regular',sans-serif] text-[#d1d5dc] text-[11px] sm:text-[12px]">
                          • Capacidad reserva:{" "}
                          {product.reserveCapacity} minutos
                        </p>
                      </div>

                      {/* CTA Button */}
                      <motion.a
                        href="https://wa.link/wx5dcm"
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{
                          scale: 1.02,
                          backgroundColor: "#e09f00",
                        }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full bg-[#ffb000] h-[32px] sm:h-[34px] md:h-[36px] rounded-[8px] md:rounded-[10px] flex items-center justify-center"
                      >
                        <p className="font-['Poppins:Medium',sans-serif] text-[13px] sm:text-[14px] text-black text-center">
                          Cotizar ahora
                        </p>
                      </motion.a>
                    </div>
                  </motion.div>
                ))}
            </motion.div>
          </AnimatePresence>

          {/* Pagination */}
          {products.length > 0 && (
            <div className="flex items-center justify-center gap-2 sm:gap-3 md:gap-4 mt-8 sm:mt-10 md:mt-12">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() =>
                  setCurrentPage(Math.max(1, currentPage - 1))
                }
                disabled={currentPage === 1}
                className={`w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full ${
                  currentPage === 1
                    ? "bg-[#2d2d2d] text-gray-600 cursor-not-allowed"
                    : "bg-[#ffb000] text-black"
                } font-bold flex items-center justify-center text-sm sm:text-base`}
              >
                ←
              </motion.button>
              <div className="flex gap-1.5 sm:gap-2">
                {Array.from({ length: Math.ceil(products.length / 9) }, (_, i) => i + 1).map((page) => (
                  <motion.button
                    key={page}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setCurrentPage(page)}
                    className={`w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full ${
                      page === currentPage
                        ? "bg-[#ffb000] text-black"
                        : "bg-[#2d2d2d] text-white hover:bg-[#3d3d3d]"
                    } font-bold flex items-center justify-center transition-colors text-sm sm:text-base`}
                  >
                    {page}
                  </motion.button>
                ))}
              </div>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() =>
                  setCurrentPage(Math.min(Math.ceil(products.length / 9), currentPage + 1))
                }
                disabled={currentPage === Math.ceil(products.length / 9)}
                className={`w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full ${
                  currentPage === Math.ceil(products.length / 9)
                    ? "bg-[#2d2d2d] text-gray-600 cursor-not-allowed"
                    : "bg-[#ffb000] text-black"
                } font-bold flex items-center justify-center text-sm sm:text-base`}
              >
                →
              </motion.button>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-black relative overflow-hidden" id="contacto">
        {/* Background blur effects */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute bg-white blur-3xl filter left-0 rounded-full w-64 h-64 top-0" />
          <div className="absolute bg-white blur-3xl filter left-[768px] rounded-full w-96 h-96 top-[345px]" />
        </div>

        <div className="relative z-10 max-w-[896px] mx-auto px-4 sm:px-6 md:px-10 lg:px-20">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-4 sm:gap-5 md:gap-6 mb-8 sm:mb-10 md:mb-12 text-center"
          >
            <h2 className="text-[24px] sm:text-[32px] md:text-[40px] lg:text-[48px] font-bold text-white leading-tight">
              ¿Listo para Potenciar tu Vehículo?
            </h2>
            <p className="text-[14px] sm:text-[16px] md:text-[18px] lg:text-[20px] text-white/90 leading-relaxed">
              Contáctanos ahora y recibe asesoría gratuita de nuestros expertos
            </p>
          </motion.div>

          {/* Contact Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
            {/* Phone Card */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              whileHover={{ scale: 1.05, y: -8 }}
              className="bg-[#1a1a1a] border border-white/20 rounded-xl sm:rounded-2xl p-5 sm:p-6 flex flex-col items-center gap-2 sm:gap-3 cursor-pointer"
            >
              <div className="w-7 h-7 sm:w-8 sm:h-8">
                <svg className="w-full h-full" fill="none" viewBox="0 0 32 32">
                  <path 
                    d={svgPathsCta.p1efd0200} 
                    stroke="white" 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth="2.66667" 
                  />
                </svg>
              </div>
              <h3 className="text-white text-[14px] sm:text-[15px] md:text-[16px]">Llámanos</h3>
              <p className="text-white/90 text-[12px] sm:text-[13px] md:text-[14px]">+57 301 1015245</p>
            </motion.div>

            {/* Email Card */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              whileHover={{ scale: 1.05, y: -8 }}
              className="bg-[#1a1a1a] border border-white/20 rounded-xl sm:rounded-2xl p-5 sm:p-6 flex flex-col items-center gap-2 sm:gap-3 cursor-pointer"
            >
              <div className="w-7 h-7 sm:w-8 sm:h-8">
                <svg className="w-full h-full" fill="none" viewBox="0 0 32 32">
                  <path 
                    d={svgPathsCta.pd243c80} 
                    stroke="white" 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth="2.66667" 
                  />
                  <path 
                    d={svgPathsCta.p3cc2c7f0} 
                    stroke="white" 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth="2.66667" 
                  />
                </svg>
              </div>
              <h3 className="text-white text-[14px] sm:text-[15px] md:text-[16px]">Email</h3>
              <p className="text-white/90 text-[11px] sm:text-[12px] md:text-[13px] lg:text-[14px] break-all text-center">bateriasdelcaribe2024@gmail.com</p>
            </motion.div>

            {/* WhatsApp Card */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              whileHover={{ scale: 1.05, y: -8 }}
              className="bg-[#1a1a1a] border border-white/20 rounded-xl sm:rounded-2xl p-5 sm:p-6 flex flex-col items-center gap-2 sm:gap-3 cursor-pointer sm:col-span-2 lg:col-span-1"
            >
              <div className="w-7 h-7 sm:w-8 sm:h-8">
                <svg className="w-full h-full" fill="none" viewBox="0 0 32 32">
                  <path 
                    d={svgPathsCta.p1806000} 
                    stroke="white" 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth="2.66667" 
                  />
                </svg>
              </div>
              <h3 className="text-white text-base">WhatsApp</h3>
              <h3 className="text-white text-[14px] sm:text-[15px] md:text-[16px]">WhatsApp</h3>
              <p className="text-white/90 text-[12px] sm:text-[13px] md:text-[14px]">Chat en vivo</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-12 sm:py-16 md:py-20 lg:py-24 bg-black">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 md:px-10 lg:px-20">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[28px] sm:text-[32px] md:text-[40px] lg:text-[48px] font-bold text-white text-center mb-8 sm:mb-10 md:mb-12 lg:mb-16"
          >
            Preguntas Frecuentes
          </motion.h2>

          <div className="space-y-3 sm:space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.1,
                  duration: 0.5,
                }}
                className="bg-[#1a1a1a] rounded-xl sm:rounded-2xl overflow-hidden border border-gray-800 hover:border-[#ffb000]/30 transition-all"
              >
                <motion.button
                  whileHover={{
                    backgroundColor: "rgba(255,176,0,0.05)",
                  }}
                  onClick={() =>
                    setOpenFAQ(openFAQ === index ? null : index)
                  }
                  className="w-full px-4 sm:px-6 md:px-8 py-4 sm:py-5 md:py-6 flex items-center justify-between text-left"
                >
                  <span className="text-white font-semibold text-[14px] sm:text-[15px] md:text-[16px] lg:text-[18px] pr-4 sm:pr-6 md:pr-8 leading-snug">
                    {faq.question}
                  </span>
                  <motion.div
                    animate={{
                      rotate: openFAQ === index ? 180 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                    className="text-[#ffb000] text-lg sm:text-xl font-bold flex-shrink-0"
                  >
                    ▼
                  </motion.div>
                </motion.button>

                <motion.div
                  initial={false}
                  animate={{
                    height: openFAQ === index ? "auto" : 0,
                    opacity: openFAQ === index ? 1 : 0,
                  }}
                  transition={{
                    duration: 0.3,
                    ease: "easeInOut",
                  }}
                  className="overflow-hidden"
                >
                  <div className="px-4 sm:px-6 md:px-8 pb-4 sm:pb-5 md:pb-6 text-gray-400 text-[13px] sm:text-[14px] md:text-[15px] lg:text-[16px] leading-relaxed">
                    {faq.answer}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#020202] relative w-full" id="footer">
        <div className="w-full">
          <div className="box-border content-stretch flex flex-col gap-[32px] sm:gap-[40px] md:gap-[48px] items-start px-4 sm:px-6 md:px-10 lg:px-20 xl:px-[80px] py-8 sm:py-10 md:py-12 lg:py-16 xl:py-[64px] relative w-full">
            {/* Main Content Grid */}
            <div className="gap-6 sm:gap-8 md:gap-10 lg:gap-12 xl:gap-[48px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 relative shrink-0 w-full">
              
              {/* Column 1: Logo + Description + Social */}
              <div className="content-stretch flex flex-col gap-[16px] sm:gap-[20px] md:gap-[24px] items-start relative shrink-0">
                {/* Logo */}
                <div className="content-stretch flex gap-[6px] sm:gap-[8px] items-center relative shrink-0 w-full max-w-[200px] sm:max-w-[241.163px]">
                  <div className="h-[45px] sm:h-[55px] md:h-[62px] relative shrink-0 w-auto">
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-full relative w-auto flex items-center gap-2 sm:gap-3">
                      {/* Battery Logo */}
                      <div className="absolute content-stretch flex flex-col h-[62px] items-start left-0 top-0 w-[110px]">
                        <div className="h-[62px] overflow-clip relative shrink-0 w-full">
                          <div className="absolute contents inset-[13.89%_13.39%_13.88%_13.39%]">
                            <div className="absolute inset-[13.89%_13.39%_13.88%_13.39%]">
                              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 81 45">
                                <path d={svgPathsFooter.p3c98b0f0} fill="url(#paint0_linear_footer)" />
                                <defs>
                                  <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_footer" x1="0" x2="80.5512" y1="22.3875" y2="22.3875">
                                    <stop offset="0.03" stopColor="#A6A6A6" />
                                    <stop offset="0.07" stopColor="#7E7E7E" />
                                    <stop offset="0.1" stopColor="#5B5B5A" />
                                    <stop offset="0.14" stopColor="#40403E" />
                                    <stop offset="0.17" stopColor="#2C2C2A" />
                                    <stop offset="0.21" stopColor="#20201E" />
                                    <stop offset="0.25" stopColor="#1D1D1B" />
                                    <stop offset="0.34" stopColor="#60605F" />
                                    <stop offset="0.42" stopColor="#929292" />
                                    <stop offset="0.46" stopColor="#A6A6A6" />
                                    <stop offset="0.55" stopColor="#F4E70B" />
                                  </linearGradient>
                                </defs>
                              </svg>
                            </div>
                          </div>
                        </div>
                      </div>
                      {/* Text */}
                      <div className="absolute content-stretch flex flex-col h-[44px] items-start left-[110px] top-[9px] w-[131.163px]">
                        <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-[131.163px]">
                          <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-full relative w-[131.163px]">
                            <p className="absolute font-['Poppins:Bold',sans-serif] leading-[28px] left-0 not-italic text-[20px] text-[rgba(250,250,250,0.98)] text-nowrap top-[1.4px] tracking-[-0.5px] uppercase whitespace-pre">BATERIAS</p>
                          </div>
                        </div>
                        <div className="h-[16px] relative shrink-0 w-[131.163px]">
                          <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[16px] relative w-[131.163px]">
                            <p className="absolute font-['Poppins:Regular',sans-serif] leading-[16px] left-0 not-italic text-[15px] text-[rgba(250,250,250,0.98)] text-nowrap top-[0.8px] whitespace-pre">DEL CARIBE</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div className="relative shrink-0 w-full">
                  <p className="font-['Poppins:Regular',sans-serif] text-[#99a1af] text-[13px] sm:text-[14px] md:text-[15px] lg:text-[16px] text-justify leading-relaxed">La mejor opción en baterías para carro, con precios competitivos. Calidad, confianza y servicio rápido. ¡Contáctanos!</p>
                </div>

                {/* Social Icons */}
                <div className="content-stretch flex gap-[10px] sm:gap-[12px] items-start relative shrink-0 w-full">
                  {/* Facebook */}
                  <a href="https://www.facebook.com/p/Baterias-del-Caribe-61550978576277/" target="_blank" rel="noopener noreferrer" className="bg-[#2d2d2d] relative rounded-[8px] sm:rounded-[10px] shrink-0 size-[36px] sm:size-[40px]">
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center relative size-[36px] sm:size-[40px]">
                      <div className="relative shrink-0 size-[18px] sm:size-[20px]">
                        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                          <path d={svgPathsFooter.p30c8d680} stroke="#FFB000" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                        </svg>
                      </div>
                    </div>
                  </a>
                  {/* Instagram */}
                  <a href="https://www.instagram.com/bateriasdelcaribebq?igsh=bnVvMzh1cXFlOGtw" target="_blank" rel="noopener noreferrer" className="bg-[#2d2d2d] relative rounded-[8px] sm:rounded-[10px] shrink-0 size-[36px] sm:size-[40px]">
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center relative size-[36px] sm:size-[40px]">
                      <div className="relative shrink-0 size-[18px] sm:size-[20px]">
                        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                          <g clipPath="url(#clip0_74_186)">
                            <path d={svgPathsFooter.p4b98700} stroke="#FFB000" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                            <path d={svgPathsFooter.p175a2e00} stroke="#FFB000" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                            <path d="M14.5833 5.41667H14.5917" stroke="#FFB000" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                          </g>
                          <defs>
                            <clipPath id="clip0_74_186">
                              <rect fill="white" height="20" width="20" />
                            </clipPath>
                          </defs>
                        </svg>
                      </div>
                    </div>
                  </a>
                  {/* TikTok */}
                  <a href="https://www.tiktok.com/@baterias_del_caribe?_r=1&_t=ZS-91tJGn4yCXQ" target="_blank" rel="noopener noreferrer" className="bg-[#2d2d2d] relative rounded-[8px] sm:rounded-[10px] shrink-0 size-[36px] sm:size-[40px]">
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center relative size-[36px] sm:size-[40px]">
                      <div className="relative shrink-0 size-[20px] sm:size-[24px]">
                        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
                          <path d={svgPathsFooter.p22443790} fill="#FFB000" />
                        </svg>
                      </div>
                    </div>
                  </a>
                  {/* WhatsApp */}
                  <a href="https://api.whatsapp.com/send?phone=573011015245&text=Hola%20me%20gustaria%20mas%20informacion" target="_blank" rel="noopener noreferrer" className="bg-[#2d2d2d] relative rounded-[8px] sm:rounded-[10px] shrink-0 size-[36px] sm:size-[40px]">
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center relative size-[36px] sm:size-[40px]">
                      <div className="relative shrink-0 size-[20px] sm:size-[24px]">
                        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
                          <path d={svgPathsFooter.p93fc700} fill="#FFB000" />
                        </svg>
                      </div>
                    </div>
                  </a>
                </div>
              </div>

              {/* Column 2: Enlaces Rápidos */}
              <div className="content-stretch flex flex-col gap-[16px] sm:gap-[20px] md:gap-[24px] items-start place-self-stretch relative shrink-0">
                <div className="relative shrink-0 w-full">
                  <p className="font-['Poppins:Medium',sans-serif] text-white text-[16px] sm:text-[17px] md:text-[18px]">Enlaces Rápidos</p>
                </div>
                <div className="content-stretch flex flex-col gap-[8px] sm:gap-[10px] md:gap-[12px] items-start relative shrink-0 w-full">
                  <motion.button
                    onClick={() => scrollToSection("hero")}
                    whileHover={{ x: 4, color: "#ffffff" }}
                    whileTap={{ scale: 0.95 }}
                    className="relative shrink-0 w-full text-left transition-colors"
                  >
                    <p className="font-['Poppins:Regular',sans-serif] text-[#99a1af] text-[13px] sm:text-[14px] md:text-[15px] lg:text-[16px] hover:text-white transition-colors">Sobre Nosotros</p>
                  </motion.button>
                  <motion.button
                    onClick={() => scrollToSection("catalogo")}
                    whileHover={{ x: 4, color: "#ffffff" }}
                    whileTap={{ scale: 0.95 }}
                    className="relative shrink-0 w-full text-left transition-colors"
                  >
                    <p className="font-['Poppins:Regular',sans-serif] text-[#99a1af] text-[13px] sm:text-[14px] md:text-[15px] lg:text-[16px] hover:text-white transition-colors">Productos</p>
                  </motion.button>

                  <motion.button
                    onClick={() => scrollToSection("servicios")}
                    whileHover={{ x: 4, color: "#ffffff" }}
                    whileTap={{ scale: 0.95 }}
                    className="relative shrink-0 w-full text-left transition-colors"
                  >
                    <p className="font-['Poppins:Regular',sans-serif] text-[#99a1af] text-[13px] sm:text-[14px] md:text-[15px] lg:text-[16px] hover:text-white transition-colors">Marcas</p>
                  </motion.button>
                  <motion.button
                    onClick={() => scrollToSection("faq")}
                    whileHover={{ x: 4, color: "#ffffff" }}
                    whileTap={{ scale: 0.95 }}
                    className="relative shrink-0 w-full text-left transition-colors"
                  >
                    <p className="font-['Poppins:Regular',sans-serif] text-[#99a1af] text-[13px] sm:text-[14px] md:text-[15px] lg:text-[16px] hover:text-white transition-colors">Preguntas Frecuentes</p>
                  </motion.button>
                </div>
              </div>

              {/* Column 3: Servicios */}
              <div className="content-stretch flex flex-col gap-[16px] sm:gap-[20px] md:gap-[24px] items-start place-self-stretch relative shrink-0">
                <div className="relative shrink-0 w-full">
                  <p className="font-['Poppins:Medium',sans-serif] text-white text-[16px] sm:text-[17px] md:text-[18px]">Servicios</p>
                </div>
                <div className="content-stretch flex flex-col gap-[8px] sm:gap-[10px] md:gap-[12px] items-start relative shrink-0 w-full">
                  <div className="relative shrink-0 w-full">
                    <p className="font-['Poppins:Regular',sans-serif] text-[#99a1af] text-[13px] sm:text-[14px] md:text-[15px] lg:text-[16px]">Venta de Baterías</p>
                  </div>
                  <div className="relative shrink-0 w-full">
                    <p className="font-['Poppins:Regular',sans-serif] text-[#99a1af] text-[13px] sm:text-[14px] md:text-[15px] lg:text-[16px]">Instalación Gratis</p>
                  </div>
                  <div className="relative shrink-0 w-full">
                    <p className="font-['Poppins:Regular',sans-serif] text-[#99a1af] text-[13px] sm:text-[14px] md:text-[15px] lg:text-[16px]">Entrega a Domicilio</p>
                  </div>
                  <div className="h-[24px] relative shrink-0 w-full">
                    <div className="absolute content-stretch flex h-[22.4px] items-start left-0 top-[0.8px]">
                      <p className="font-['Poppins:Regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#99a1af] text-[16px] text-nowrap whitespace-pre">Diagnóstico Vehicular</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Column 4: Contacto */}
              <div className="content-stretch flex flex-col gap-[16px] sm:gap-[20px] md:gap-[24px] items-start relative shrink-0">
                <div className="relative shrink-0 w-full">
                  <p className="font-['Poppins:Medium',sans-serif] text-white text-[16px] sm:text-[17px] md:text-[18px]">Contacto</p>
                </div>
                <div className="content-stretch flex flex-col gap-[12px] sm:gap-[14px] md:gap-[16px] items-start relative shrink-0 w-full">
                  {/* Dirección */}
                  <div className="flex gap-3 items-start w-full">
                    <div className="flex-shrink-0 size-[18px] sm:size-[20px] mt-1">
                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                        <path d={svgPathsFooter.p26ddc800} stroke="#FFB000" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                        <path d={svgPathsFooter.p35ba4680} stroke="#FFB000" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <p className="font-['Poppins:Regular',sans-serif] text-[#99a1af] text-[13px] sm:text-[14px] md:text-[15px] lg:text-[16px] leading-relaxed">Cra 42b #84-36, Nte. Centro Historico, Barranquilla</p>
                    </div>
                  </div>
                  {/* Teléfono */}
                  <div className="flex gap-3 items-start w-full">
                    <div className="flex-shrink-0 size-[18px] sm:size-[20px] mt-1">
                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                        <g clipPath="url(#clip0_74_191)">
                          <path d={svgPathsFooter.p24c7c480} stroke="#FFB000" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                        </g>
                        <defs>
                          <clipPath id="clip0_74_191">
                            <rect fill="white" height="20" width="20" />
                          </clipPath>
                        </defs>
                      </svg>
                    </div>
                    <div className="flex-1">
                      <p className="font-['Poppins:Regular',sans-serif] text-[#99a1af] text-[13px] sm:text-[14px] md:text-[15px] lg:text-[16px]">301 1015245</p>
                    </div>
                  </div>
                  {/* Email */}
                  <div className="flex gap-3 items-start w-full">
                    <div className="flex-shrink-0 size-[18px] sm:size-[20px] mt-1">
                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                        <path d={svgPathsFooter.p24d83580} stroke="#FFB000" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                        <path d={svgPathsFooter.pd919a80} stroke="#FFB000" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <p className="font-['Poppins:Regular',sans-serif] text-[#99a1af] text-[13px] sm:text-[14px] md:text-[15px] lg:text-[16px] break-all">bateriasdelcaribe2024@gmail.com</p>
                    </div>
                  </div>
                  {/* Horario */}
                  <div className="flex gap-3 items-start w-full">
                    <div className="flex-shrink-0 size-[18px] sm:size-[20px] mt-1">
                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                        <g clipPath="url(#clip0_74_172)">
                          <path d="M10 5V10L13.3333 11.6667" stroke="#FFB000" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                          <path d={svgPathsFooter.p14d24500} stroke="#FFB000" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                        </g>
                        <defs>
                          <clipPath id="clip0_74_172">
                            <rect fill="white" height="20" width="20" />
                          </clipPath>
                        </defs>
                      </svg>
                    </div>
                    <div className="flex-1">
                      <p className="font-['Poppins:Regular',sans-serif] text-[#99a1af] text-[13px] sm:text-[14px] md:text-[15px] lg:text-[16px] leading-relaxed">Lun - Sáb: 7:00 AM - 7:00 PM<br />Dom: 8:00 AM - 4:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* Bottom Copyright */}
            {/* Divider & Copyright */}
            <div className="box-border content-stretch flex flex-col items-start pb-0 pt-[20px] sm:pt-[24px] md:pt-[28px] lg:pt-[32.8px] px-0 relative shrink-0 w-full">
              <div aria-hidden="true" className="absolute border-[#1e2939] border-[0.8px_0px_0px] border-solid inset-0 pointer-events-none" />
              <div className="content-stretch flex items-center justify-center text-center relative shrink-0 w-full">
                <p className="font-['Poppins:Regular',sans-serif] text-[#99a1af] text-[11px] sm:text-[12px] md:text-[13px] lg:text-[14px] leading-relaxed">© 2025 Baterias del caribe. Todos los derechos reservados.</p>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Botón flotante de WhatsApp */}
      <motion.a
        href="https://wa.link/wx5dcm"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] rounded-full p-4 shadow-2xl"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ 
          scale: 1, 
          opacity: 1,
          y: [0, -10, 0]
        }}
        transition={{
          scale: { duration: 0.5, delay: 1 },
          opacity: { duration: 0.5, delay: 1 },
          y: {
            duration: 2,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut",
            delay: 1.5
          }
        }}
        whileHover={{ 
          scale: 1.1,
          rotate: [0, -10, 10, -10, 0],
          transition: { 
            rotate: { duration: 0.5 },
            scale: { duration: 0.2 }
          }
        }}
        whileTap={{ scale: 0.95 }}
      >
        <motion.div
          animate={{
            boxShadow: [
              "0 0 0 0 rgba(37, 211, 102, 0.7)",
              "0 0 0 20px rgba(37, 211, 102, 0)",
            ]
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            repeatDelay: 0.5
          }}
          className="relative w-7 h-7 sm:w-8 sm:h-8"
        >
          <svg 
            className="block size-full" 
            fill="none" 
            viewBox="0 0 25 25"
          >
            <path d={svgPathsWhatsApp.p26509e00} fill="white" />
          </svg>
        </motion.div>
      </motion.a>
    </div>
  );
}