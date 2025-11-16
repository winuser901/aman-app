# Aman Digital - Platform Perlindungan Digital untuk Orang Tua Indonesia

Aplikasi web full-stack yang dirancang khusus untuk membantu orang tua Indonesia melindungi diri dari penipuan digital dan pencurian data pribadi.

## 🎯 Tujuan Produk

Membantu orang tua Indonesia yang sering menjadi korban penipuan online dengan:
- Edukasi sederhana dan jujur tentang keamanan digital
- Panduan langkah demi langkah yang mudah diikuti
- Deteksi risiko dasar dan reminder keamanan
- Perlindungan untuk data pribadi, transaksi keuangan, dan media sosial

## 🛠 Tech Stack

- **Frontend**: Next.js 15 (App Router) + TypeScript + Tailwind CSS
- **Backend**: Node.js + Express (TypeScript) 
- **Database**: SQLite + Prisma ORM
- **Authentication**: JWT dengan email + password
- **UI Components**: shadcn/ui (New York style) + Lucide icons

## 📁 Struktur Proyek

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API endpoints
│   │   ├── auth/          # Authentication APIs
│   │   ├── admin/         # Admin APIs
│   │   ├── payments/      # Payment APIs
│   │   ├── plans/         # Subscription plans APIs
│   │   └── security/      # Security check APIs
│   ├── dashboard/         # User dashboard
│   ├── admin/             # Admin panel
│   ├── plans/             # Subscription plans page
│   ├── payment/           # Payment page
│   ├── security-check/    # Security check quiz
│   ├── login/             # Login page
│   ├── register/          # Registration page
│   └── forgot-password/   # Forgot password page
├── components/ui/         # shadcn/ui components
├── lib/                   # Utility functions
└── hooks/                 # Custom React hooks
```

## 🚀 Fitur Utama

### 📱 User Features

1. **Onboarding & Edukasi**
   - Slide edukasi tentang bahaya penipuan digital
   - Contoh modus penipuan yang sering terjadi
   - Penjelasan jujur tentang keterbatasan aplikasi

2. **Registrasi & Login**
   - Form registrasi sederhana untuk orang tua
   - Login dengan email + password
   - Lupa password dengan reset via email

3. **Paket Langganan**
   - Paket Data Pribadi (Rp 49.000/bulan)
   - Paket Keuangan (Rp 59.000/bulan)
   - Paket Media Sosial (Rp 59.000/bulan)
   - Paket Semua Sekaligus (Rp 99.000/bulan)

4. **Pembayaran**
   - Upload bukti pembayaran (transfer/QRIS)
   - Verifikasi manual oleh admin
   - Status tracking real-time

5. **Dashboard Perlindungan**
   - Skor keamanan 0-100 dengan warna indikator
   - Checklist keamanan interaktif
   - Rekomendasi prioritas berdasarkan risiko

6. **Security Check Quiz**
   - Kuis interaktif untuk menilai keamanan digital
   - Pertanyaan sederhana dengan jawaban Ya/Tidak
   - Hasil dengan rekomendasi personal

### 👨‍💼 Admin Features

1. **Admin Dashboard**
   - Overview statistik (users, payments, plans)
   - Manajemen user dan subscription
   - Verifikasi pembayaran manual
   - Manajemen paket dan harga

2. **Payment Verification**
   - Preview bukti pembayaran
   - Approve/Reject dengan alasan
   - Automatic subscription activation

3. **User Management**
   - View all users with subscription status
   - Manual subscription extension
   - User activity monitoring

## 🗄️ Database Schema

### Core Models:
- **User**: Data pengguna dengan role (USER/ADMIN)
- **SubscriptionPlan**: Paket langganan dengan kategori dan harga
- **UserSubscription**: Status langganan user
- **Payment**: Record pembayaran dengan status verifikasi
- **SecurityChecklistItem**: Database pertanyaan keamanan
- **UserChecklistStatus**: Progress checklist user

## 🎨 UI/UX Design

### Design Principles:
- **Mobile-first** responsive design
- **Large fonts** dan **high contrast** untuk orang tua
- **Simple language** - bahasa Indonesia sangat sederhana
- **Step-by-step** guidance, bukan text heavy
- **Large touch targets** (minimum 44px)
- **Clear visual feedback** untuk semua interaksi

### Color System:
- **Primary**: Blue shades untuk trust dan security
- **Success**: Green untuk positive actions
- **Warning**: Yellow untuk attention
- **Danger**: Red untuk critical alerts
- **No indigo/blue** unless specifically requested

## 🔐 Security Features

### Authentication:
- JWT-based authentication
- Password hashing dengan bcrypt
- Role-based access control (USER/ADMIN)
- Protected API routes

### Data Protection:
- Input validation dan sanitization
- File upload restrictions (images only, max 5MB)
- SQL injection prevention dengan Prisma ORM
- XSS prevention dengan proper escaping

## 📦 Installation & Setup

### Prerequisites:
- Node.js 18+
- npm atau yarn

### Steps:
1. Clone repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Setup environment variables:
   ```bash
   cp .env.example .env
   # Edit .env dengan database URL dan JWT secret
   ```
4. Setup database:
   ```bash
   npm run db:push
   npm run db:generate
   ```
5. Seed initial data:
   ```bash
   npx tsx prisma/seed.ts
   ```
6. Run development server:
   ```bash
   npm run dev
   ```

### Default Admin Account:
- Email: admin@amandigital.com
- Password: admin123

## 🚀 Deployment

### Frontend (Vercel):
- Automatic deployment dari GitHub
- Environment variables configuration
- Custom domain setup

### Backend + Database:
- Can be deployed to Railway, Render, atau similar
- SQLite database file untuk simplicity
- Environment variables untuk production

## 📝 API Documentation

### Authentication Endpoints:
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/forgot-password` - Password reset

### User Endpoints:
- `GET /api/plans` - Get subscription plans
- `POST /api/payments/upload-proof` - Upload payment proof
- `GET /api/subscriptions/me` - Get user subscription
- `GET /api/security/score` - Get security score
- `GET /api/security/checklist` - Get security checklist

### Admin Endpoints:
- `GET /api/admin/users` - Get all users
- `GET /api/admin/payments` - Get all payments
- `POST /api/admin/payments/:id/verify` - Verify payment
- `POST /api/admin/payments/:id/reject` - Reject payment
- `GET /api/admin/plans` - Get all plans

## 🎯 Business Model

### Subscription Model:
- Monthly recurring revenue
- 4 tier packages dengan different price points
- 40% discount untuk all-in-one package
- Manual payment verification untuk simplicity

### Target Market:
- Orang tua Indonesia (45+ years)
- Gaptek dan mudah panik
- Income middle class upwards
- Concerned about digital security

## 🔄 Future Enhancements

### Phase 2 Features:
- WhatsApp integration untuk notifications
- Video tutorials untuk panduan
- Community forum untuk user support
- Advanced threat detection
- Integration dengan bank security APIs

### Phase 3 Features:
- Mobile app (React Native)
- AI-powered threat detection
- Family sharing plans
- Corporate packages
- Insurance integration

## 🤝 Contributing

1. Fork repository
2. Create feature branch
3. Make changes dengan following coding standards
4. Test thoroughly
5. Submit pull request

## 📄 License

MIT License - feel free to use for commercial purposes

## 📞 Support

- Email: support@amandigital.com
- WhatsApp: +62 812-3456-7890
- Website: www.amandigital.com

---

**Important Note**: Aplikasi ini membantu mengurangi risiko penipuan digital, 
tetapi tidak bisa menjamin keamanan 100%. User education dan awareness 
tetap menjadi kunci utama keamanan digital.