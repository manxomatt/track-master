
import { TranslationSchema } from './types';

export const translations: Record<'en' | 'id', TranslationSchema> = {
  en: {
    nav: {
      features: "Features",
      howItWorks: "How It Works",
      pricing: "Pricing",
      contact: "Contact",
      login: "Login",
      getStarted: "Get Started"
    },
    hero: {
      title: "Real-Time Tracking for Your Peace of Mind",
      subtitle: "The most reliable GPS tracking platform for personal, fleet, and asset management. Monitor location, speed, and status from anywhere in the world.",
      cta: "Start Free Trial",
      demo: "View Live Demo"
    },
    features: {
      title: "Powerful Features",
      subtitle: "Everything you need to keep track of what matters most.",
      list: [
        {
          title: "Real-Time Monitoring",
          description: "Live updates every 10 seconds with high-precision GPS coordinates.",
          icon: "MapPin"
        },
        {
          title: "Smart Geofencing",
          description: "Create virtual boundaries and receive instant alerts when assets enter or exit.",
          icon: "Maximize"
        },
        {
          title: "History Playback",
          description: "Review detailed route history, stops, and idle times for up to 90 days.",
          icon: "History"
        },
        {
          title: "Instant Alerts",
          description: "Get push notifications for speeding, low battery, or unauthorized movement.",
          icon: "Bell"
        }
      ]
    },
    pricing: {
      title: "Simple, Transparent Pricing",
      subtitle: "Choose the plan that fits your tracking needs.",
      monthly: "Monthly",
      annually: "Annually",
      plans: [
        {
          name: "Basic",
          price: "$9",
          features: ["1 Device", "24h History", "Basic Alerts", "Email Support"],
          cta: "Choose Basic"
        },
        {
          name: "Pro",
          price: "$19",
          features: ["Up to 5 Devices", "30 Days History", "Advanced Geofencing", "Priority Support"],
          cta: "Choose Pro",
          popular: true
        },
        {
          name: "Enterprise",
          price: "Custom",
          features: ["Unlimited Devices", "Unlimited History", "API Access", "Dedicated Manager"],
          cta: "Contact Sales"
        }
      ]
    },
    footer: {
      about: "Providing top-tier tracking solutions globally since 2018. Your security is our priority.",
      rights: "© 2024 TrackMaster. All rights reserved.",
      links: [
        {
          title: "Company",
          items: [{ name: "About Us", url: "#" }, { name: "Careers", url: "#" }, { name: "Blog", url: "#" }]
        },
        {
          title: "Support",
          items: [{ name: "Help Center", url: "#" }, { name: "Security", url: "#" }, { name: "Status", url: "#" }]
        }
      ]
    }
  },
  id: {
    nav: {
      features: "Fitur",
      howItWorks: "Cara Kerja",
      pricing: "Harga",
      contact: "Kontak",
      login: "Masuk",
      getStarted: "Mulai Sekarang"
    },
    hero: {
      title: "Pelacakan Real-Time untuk Ketenangan Anda",
      subtitle: "Platform pelacakan GPS paling andal untuk manajemen pribadi, armada, dan aset. Pantau lokasi, kecepatan, dan status dari mana saja di seluruh dunia.",
      cta: "Mulai Uji Coba Gratis",
      demo: "Lihat Demo Langsung"
    },
    features: {
      title: "Fitur Unggulan",
      subtitle: "Segala yang Anda butuhkan untuk melacak apa yang paling penting.",
      list: [
        {
          title: "Pemantauan Real-Time",
          description: "Pembaruan langsung setiap 10 detik dengan koordinat GPS presisi tinggi.",
          icon: "MapPin"
        },
        {
          title: "Geofencing Pintar",
          description: "Buat batas virtual dan terima peringatan instan saat aset masuk atau keluar.",
          icon: "Maximize"
        },
        {
          title: "Putar Ulang Riwayat",
          description: "Tinjau riwayat rute terperinci, pemberhentian, dan waktu diam hingga 90 hari.",
          icon: "History"
        },
        {
          title: "Peringatan Instan",
          description: "Dapatkan notifikasi push untuk mengebut, baterai lemah, atau gerakan tidak sah.",
          icon: "Bell"
        }
      ]
    },
    pricing: {
      title: "Harga Sederhana & Transparan",
      subtitle: "Pilih paket yang sesuai dengan kebutuhan pelacakan Anda.",
      monthly: "Bulanan",
      annually: "Tahunan",
      plans: [
        {
          name: "Dasar",
          price: "Rp 150rb",
          features: ["1 Perangkat", "Riwayat 24 Jam", "Peringatan Dasar", "Dukungan Email"],
          cta: "Pilih Dasar"
        },
        {
          name: "Pro",
          price: "Rp 300rb",
          features: ["Hingga 5 Perangkat", "Riwayat 30 Hari", "Geofencing Lanjutan", "Dukungan Prioritas"],
          cta: "Pilih Pro",
          popular: true
        },
        {
          name: "Perusahaan",
          price: "Kustom",
          features: ["Perangkat Tak Terbatas", "Riwayat Tak Terbatas", "Akses API", "Manajer Khusus"],
          cta: "Hubungi Sales"
        }
      ]
    },
    footer: {
      about: "Menyediakan solusi pelacakan kelas atas secara global sejak 2018. Keamanan Anda adalah prioritas kami.",
      rights: "© 2024 TrackMaster. Seluruh hak cipta dilindungi.",
      links: [
        {
          title: "Perusahaan",
          items: [{ name: "Tentang Kami", url: "#" }, { name: "Karir", url: "#" }, { name: "Blog", url: "#" }]
        },
        {
          title: "Dukungan",
          items: [{ name: "Pusat Bantuan", url: "#" }, { name: "Keamanan", url: "#" }, { name: "Status", url: "#" }]
        }
      ]
    }
  }
};
