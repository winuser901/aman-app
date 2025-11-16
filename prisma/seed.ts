import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('Starting seed...')

  // Create admin user
  const adminPasswordHash = await bcrypt.hash('admin123', 10)
  const admin = await prisma.user.upsert({
    where: { email: 'admin@amandigital.com' },
    update: {},
    create: {
      name: 'Admin Aman Digital',
      email: 'admin@amandigital.com',
      phone: '08123456789',
      passwordHash: adminPasswordHash,
      role: 'ADMIN'
    }
  })

  console.log('Created admin user:', admin.email)

  // Create subscription plans
  const plans = [
    {
      name: 'Paket Data Pribadi',
      description: 'Lindungi data pribadi, foto, dan file penting Anda dari pencurian digital',
      price: 49000,
      category: 'DATA_PRIBADI'
    },
    {
      name: 'Paket Keuangan',
      description: 'Amankan transaksi keuangan, mobile banking, dan e-wallet Anda',
      price: 59000,
      category: 'KEUANGAN'
    },
    {
      name: 'Paket Media Sosial',
      description: 'Lindungi akun WhatsApp, Instagram, Facebook, dan media sosial lainnya',
      price: 59000,
      category: 'SOSIAL_MEDIA'
    },
    {
      name: 'Paket Semua Sekaligus',
      description: 'Perlindungan lengkap untuk semua aspek kehidupan digital Anda',
      price: 99000,
      category: 'ALL_IN_ONE'
    }
  ]

  for (const planData of plans) {
    const existingPlan = await prisma.subscriptionPlan.findFirst({
      where: { name: planData.name }
    })
    
    let plan
    if (existingPlan) {
      plan = await prisma.subscriptionPlan.update({
        where: { id: existingPlan.id },
        data: planData
      })
    } else {
      plan = await prisma.subscriptionPlan.create({
        data: planData
      })
    }
    console.log('Created plan:', plan.name)
  }

  // Create security checklist items
  const checklistItems = [
    // Data Pribadi
    {
      category: 'DATA_PRIBADI',
      title: 'Apakah PIN ATM dan PIN HP Anda berbeda?',
      description: 'Jangan menggunakan PIN yang sama untuk ATM dan HP. Jika satu bocor, yang lain tetap aman.',
      difficultyLevel: 'MUDAH'
    },
    {
      category: 'DATA_PRIBADI',
      title: 'Apakah layar HP Anda terkunci dengan PIN/pola?',
      description: 'Selalu gunakan kunci layar untuk mencegah orang lain mengakses data Anda.',
      difficultyLevel: 'MUDAH'
    },
    {
      category: 'DATA_PRIBADI',
      title: 'Apakah Anda rutin backup foto penting?',
      description: 'Backup foto ke cloud atau eksternal storage untuk menghindari kehilangan data.',
      difficultyLevel: 'SEDANG'
    },
    {
      category: 'DATA_PRIBADI',
      title: 'Apakah Anda pernah membagikan foto KTP lewat chat?',
      description: 'Jangan pernah membagikan foto KTP atau dokumen penting melalui chat/WA.',
      difficultyLevel: 'MUDAH'
    },

    // Keuangan
    {
      category: 'KEUANGAN',
      title: 'Apakah Anda pernah memberikan kode OTP ke orang lain?',
      description: 'Kode OTP rahasia. Jangan pernah berikan ke siapa pun, bahkan yang mengaku dari bank.',
      difficultyLevel: 'MUDAH'
    },
    {
      category: 'KEUANGAN',
      title: 'Apakah Anda cek nama penerima sebelum transfer?',
      description: 'Selalu periksa nama dan nomor rekening penerima sebelum melakukan transfer.',
      difficultyLevel: 'MUDAH'
    },
    {
      category: 'KEUANGAN',
      title: 'Apakah Anda mengenali nomor pengirim link mencurigakan?',
      description: 'Waspadai link dari nomor tidak dikenal. Cek dulu sebelum klik.',
      difficultyLevel: 'SEDANG'
    },
    {
      category: 'KEUANGAN',
      title: 'Apakah Anda punya batas transfer harian di mobile banking?',
      description: 'Setel batas transfer harian untuk membatasi kerugian jika akun diretas.',
      difficultyLevel: 'SEDANG'
    },

    // Media Sosial
    {
      category: 'SOSIAL_MEDIA',
      title: 'Apakah 2FA WhatsApp sudah aktif?',
      description: 'Aktifkan two-factor authentication di WhatsApp untuk keamanan ekstra.',
      difficultyLevel: 'SEDANG'
    },
    {
      category: 'SOSIAL_MEDIA',
      title: 'Apakah akun medsos Anda di-set privat?',
      description: 'Setel akun Instagram/Facebook ke privat untuk mengontrol siapa yang lihat posting Anda.',
      difficultyLevel: 'MUDAH'
    },
    {
      category: 'SOSIAL_MEDIA',
      title: 'Apakah Anda pernah terima friend request dari akun palsu?',
      description: 'Hati-hati dengan friend request dari akun yang mencurigakan atau mirip teman.',
      difficultyLevel: 'MUDAH'
    },
    {
      category: 'SOSIAL_MEDIA',
      title: 'Apakah password medsos berbeda dengan password email?',
      description: 'Gunakan password berbeda untuk setiap akun penting.',
      difficultyLevel: 'SEDANG'
    },

    // Umum
    {
      category: 'UMUM',
      title: 'Apakah Anda pernah klik link dari SMS tidak dikenal?',
      description: 'Jangan klik link dari SMS/WhatsApp orang tidak dikenal.',
      difficultyLevel: 'MUDAH'
    },
    {
      category: 'UMUM',
      title: 'Apakah Anda update aplikasi secara rutin?',
      description: 'Update aplikasi untuk mendapatkan patch keamanan terbaru.',
      difficultyLevel: 'SEDANG'
    },
    {
      category: 'UMUM',
      title: 'Apakah Anda menggunakan antivirus di HP?',
      description: 'Install antivirus terpercaya untuk melindungi dari malware.',
      difficultyLevel: 'SULIT'
    },
    {
      category: 'UMUM',
      title: 'Apakah Anda tahu cara laporkan penipuan online?',
      description: 'Ketahui cara melaporkan penipuan ke polisi atau kominfo.',
      difficultyLevel: 'SEDANG'
    }
  ]

  for (const itemData of checklistItems) {
    const existingItem = await prisma.securityChecklistItem.findFirst({
      where: { 
        title: itemData.title,
        category: itemData.category
      }
    })
    
    let item
    if (existingItem) {
      item = await prisma.securityChecklistItem.update({
        where: { id: existingItem.id },
        data: itemData
      })
    } else {
      item = await prisma.securityChecklistItem.create({
        data: itemData
      })
    }
    console.log('Created checklist item:', item.title)
  }

  console.log('Seed completed successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })