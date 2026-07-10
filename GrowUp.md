GROW UP
AI-Powered Education Platform
To'liq Texnik Topshiriq (TZ)
LOYIHA HAQIDA

Grow Up — O‘quvchi, O‘qituvchi, Ota-Ona va Adminlarni yagona platformada birlashtiruvchi zamonaviy ta'lim ekotizimi.

Platforma:

Online darsliklar
Testlar
Uy vazifalar
Baho tizimi
Davomat
Leaderboard
Sertifikatlar
AI Mentor
AI Analytics
Olimpiada tizimi

funksiyalarini o'z ichiga oladi.

TEXNOLOGIYALAR
Frontend
Next.js 15
React 19
TypeScript
Tailwind CSS
Shadcn UI
Zustand
TanStack Query
Framer Motion
React Hook Form
Zod
Backend
NestJS
PostgreSQL
Prisma ORM
Redis
Socket.IO
JWT Authentication
Refresh Token
Storage
AWS S3
MinIO
Deployment
Vercel
Railway
Docker
DESIGN SYSTEM
Primary root : 
#FFC107
Secondary
#0A1F5C
Background
#FFF9E6
Success
#22C55E
Error
#EF4444
ROLLAR
O'quvchi
O'qituvchi
Ota-Ona
Admin
AUTHENTICATION FLOW
1-QADAM

Foydalanuvchi saytga kiradi.

Route:

/auth/select-role

Ekranda 4 ta karta chiqadi:

O'quvchi

📚 Men o'quvchiman

O'qituvchi

👨‍🏫 Men o'qituvchiman

Ota-Ona

👨‍👩‍👦 Men ota-onaman

Admin

⚙️ Men adminman

2-QADAM

Role tanlangandan keyin alohida login sahifasi ochiladi.

Student Login
/auth/student/login
/auth/student/register
Teacher Login
/auth/teacher/login
/auth/teacher/register
Parent Login
/auth/parent/login
/auth/parent/register
Admin Login
/auth/admin/login
ROUTE STRUCTURE
Public
/
about
features
contact
pricing

/auth/select-role

/auth/student/login
/auth/student/register

/auth/teacher/login
/auth/teacher/register

/auth/parent/login
/auth/parent/register

/auth/admin/login
STUDENT ROUTES
/student/dashboard
/student/subjects
/student/lessons
/student/homeworks
/student/tests
/student/results
/student/leaderboard
/student/achievements
/student/certificates
/student/talents
/student/ai-chat
/student/chat
/student/calendar
/student/profile
/student/settings
TEACHER ROUTES
/teacher/dashboard
/teacher/classes
/teacher/students
/teacher/attendance
/teacher/homeworks
/teacher/tests
/teacher/grades
/teacher/materials
/teacher/reports
/teacher/ai-assistant
/teacher/chat
/teacher/calendar
/teacher/profile
PARENT ROUTES
/parent/dashboard
/parent/child
/parent/results
/parent/attendance
/parent/homeworks
/parent/calendar
/parent/teacher-chat
/parent/notifications
/parent/ai-assistant
/parent/profile
ADMIN ROUTES
/admin/dashboard
/admin/users
/admin/students
/admin/teachers
/admin/parents
/admin/classes
/admin/subjects
/admin/analytics
/admin/payments
/admin/certificates
/admin/leaderboard
/admin/settings
FANLAR

Platformadagi fanlar:

Matematika
Ona Tili
Adabiyot
Ingliz Tili
Rus Tili
Tarix
Geografiya
Fizika
Kimyo
Biologiya
Informatika
Huquq
Tarbiya
Iqtisod
Astronomiya
Chizmachilik
Musiqa
Tasviriy san'at
Jismoniy tarbiya
Texnologiya
Psixologiya
Falsafa
Ekologiya
Milliy g'oya
Harbiy tayyorgarlik
Tibbiyot asoslari
Nemis Tili

Admin yangi fan qo'sha oladi.

ONLINE DARSLIKLAR

Har bir fan:

Bo'limlar

Misol:

Matematika

Natural sonlar
Kasrlar
Tenglamalar
Funksiya
Trigonometriya

Har bir mavzuda:

Video dars
PDF darslik
Konspekt
Rasmlar
Interaktiv topshiriqlar
Mini test
PROGRESS SYSTEM

Har bir fan uchun progress:

Matematika 80%
Ingliz Tili 92%
Tarix 45%

Progress bar ko'rinishida.

STUDENT DASHBOARD
Hero
Salomlashuv
Avatar
Haftalik progress
Tezkor Kirish
Fanlar
Testlar
Uy vazifalar
Reyting
Sertifikatlar
Statistikalar
XP
Level
Ball
Streak
Bugungi vazifalar
So'nggi natijalar
Leaderboard
TEACHER DASHBOARD
O'quvchilar soni
Sinflar soni
Testlar
Vazifalar
Davomat
Hisobotlar
PARENT DASHBOARD

Ko'ra oladi:

✅ Baholar

✅ Davomat

✅ Progress

✅ Homework

✅ Test natijalari

❌ Test ishlay olmaydi

❌ Baho qo'ya olmaydi

❌ Vazifa yarata olmaydi

❌ Material yuklay olmaydi

BAHOLASH TIZIMI

Faqat O'qituvchi:

1-5 baho
100 ballik tizim
Izoh qoldirish
DAVOMAT

Faqat O'qituvchi:

Kelgan
Kelmagan
Sababli

O'quvchi va Ota-Ona ko'radi.

HOMEWORK SYSTEM

O'qituvchi:

Vazifa yaratadi
Deadline beradi
Fayl biriktiradi

O'quvchi:

PDF
DOCX
JPG
PNG

yuklay oladi.

TEST TIZIMI

Test turlari:

Single Choice
Multiple Choice
True False
Essay
HAFTALIK TESTLAR

Har hafta:

Matematika
Ingliz Tili
Tarix
Informatika

bo'yicha testlar.

Natijalar leaderboardga qo'shiladi.

XP VA BALL TIZIMI
Amal	XP
Dars tugatish	+10
Test yechish	+20
Homework topshirish	+15
100% natija	+50
Haftalik test	+100
Olimpiada savoli	+150
LEVEL TIZIMI
Level 1 → 0 XP

Level 2 → 500 XP

Level 3 → 1000 XP

Level 4 → 2000 XP

Level 5 → 4000 XP
LEADERBOARD

TOP O'quvchilar:

Sinf bo'yicha
Maktab bo'yicha
Respublika bo'yicha
IQTIDORLI O'QUVCHILAR

Route:

/student/talents

Bo'limlar:

Olimpiada matematikasi
Murakkab fizika
Kodlash masalalari
Mantiqiy savollar
BONUS BALLAR
Daraja	XP
Easy	50
Medium	100
Hard	150
Expert	300
ACHIEVEMENTS

Badge lar:

🔥 7 kunlik streak
📚 100 dars tugatildi
🏆 Top 10 ga kirdi
⭐ 5000 XP yig'di
🎯 100 test ishladi
🥇 1-o'rin oldi
CHAT SYSTEM

Real Time Chat

Socket.IO

Muloqot
Teacher ↔ Student
Teacher ↔ Parent
Student ↔ Student
NOTIFICATIONS
Yangi dars
Yangi test
Yangi vazifa
Baho qo'yildi
Sertifikat berildi
CERTIFICATE SYSTEM

PDF Sertifikat:

Kurs tugatganda
Testdan o'tganda
Challenge yutganda


O'quvchilar uchun.

Savollarga javob
Masalalarni tushuntirish
Kod yozishga yordam
Formulalarni tushuntirish
Insho yozishda yordam
AI Homework Checker

Uy vazifani tekshiradi.

Xatolarni topadi
Tavsiyalar beradi


O'qituvchi uchun.

Mavzudan avtomatik test yaratadi.

AI Lesson Generator

Mavzudan:

Konspekt
Slayd
Homework
Test
yaratadi.



Ota-Onaga:

Farzand progressi
Kuchli tomonlar
Kamchiliklar

haqida tavsiyalar beradi.

AI Analytics

Tahlil qiladi:

Faol o'quvchilar
Past faol o'quvchilar
Eng qiyin mavzular
Fanlar statistikasi


O'quvchiga:

Keyingi mavzular
Tavsiya etilgan fanlar
Olimpiada topshiriqlari

taklif qiladi.



Iqtidorli o'quvchilar uchun.

Murakkab masalalar
Daraja bo'yicha savollar
Natija tahlili


Ovozli savol-javob.

Speech-to-Text

Text-to-Speech

RESPONSIVE DESIGN
Desktop

1920px
1440px
1280px

4 ustunli layout

Tablet

1024px
768px

2 ustunli layout

Mobile

480px
390px
375px
320px

1 ustunli layout

MOBILE DASHBOARD

Desktop:

[Progress] [Tasks]
[Ranking ] [Tests]

Mobile:

[Progress]

[Tasks]

[Ranking]

[Tests]

Barcha kartalar avtomatik pastga tushadi.

MOBILE NAVIGATION

Bottom Navbar

Home
Fanlar
Testlar
Leaderboard
Profil
DATABASE MODELS
User
Student
Teacher
Parent
Admin

School
Class

Subject
Topic
Lesson

Homework
HomeworkSubmission

Test
Question
Answer

Attendance
Grade

Progress
XP
Level

Achievement

Certificate

Leaderboard

Notification

Chat
Message
ADMIN PANEL

Admin:

Foydalanuvchilarni boshqarish
Fanlarni boshqarish
Maktablarni boshqarish
Statistikalar
Leaderboard
Sertifikatlar
AI nazorati
To'lovlar
Tizim sozlamalari
LOYIHANING MAQSADI

Grow Up — bu:

Google Classroom
Moodle
Kundalik
Duolingo
Khan Academy
Olimpiada Platformasi

imkoniyatlarini birlashtirgan, AI bilan ishlovchi zamonaviy O'zbekiston ta'lim platformasi. 🚀

PROGRESS SYSTEM

Har bir fan bo'yicha progress:

Matematika 80%
Tarix 50%
Ingliz tili 92%

Vizual ko'rinish:

████████░░ 80%

Dashboardda:

Kunlik progress
Haftalik progress
Oylik progress
Umumiy progress


Admin Foydalanuvchi qoshish tizimi
Admin Vakolatlari

Admin quyidagilarni yarata oladi:

O'quvchi yaratish

Admin:

Ism
Familiya
Tug'ilgan sana
Sinf
Telefon
Email

kiritadi.

Tizim avtomatik:

Login: STU-0001
Parol: GrowUp@123

yaratadi.

O'qituvchi yaratish

Admin:

Ism
Familiya
Fan
Telefon
Email

kiritadi.

Tizim:

Login: TCH-0001
Parol: GrowUp@123

yaratadi.

Ota-Ona yaratish

Admin:

Ism
Familiya
Telefon
Email
Farzandi

tanlaydi.

Tizim:

Login: PAR-0001
Parol: GrowUp@123

yaratadi.

O'QUVCHI ↔ OTA-ONA BOG'LASH

Misol:

Ali Valiyev

Parent:
Valiyev Nodir

Ota-ona login qilganda faqat o'z farzandini ko'radi.

Agar bir ota-onaning 2 yoki 3 farzandi bo'lsa:

Ali Valiyev
Hasan Valiyev
Madina Valiyeva

hammasi Parent Dashboardda chiqadi.

BULK IMPORT

Admin Excel orqali foydalanuvchilarni yuklay oladi.

Excel
Ism
Familiya
Role
Sinf
Telefon

Yuklanganda tizim avtomatik:

Login yaratadi
Parol yaratadi
ADMIN USER MANAGEMENT

Route:

/admin/users

Bo'limlar:

Students
Qo'shish
Tahrirlash
O'chirish
Bloklash
Teachers
Qo'shish
Tahrirlash
O'chirish
Bloklash
Parents
Qo'shish
Tahrirlash
O'chirish
Bloklash
LOGIN TIZIMI
Student
Login: STU-0001
Password: ********
Teacher
Login: TCH-0001
Password: ********
Parent
Login: PAR-0001
Password: ********
Admin
Login: ADMIN-0001
Password: ********
BIRINCHI LOGIN

Birinchi kirishda:

Parolni almashtiring

oynasi chiqadi.

Majburiy:

Yangi parol
Parolni tasdiqlash
ADMIN DASHBOARDGA QO'SHIMCHA

Statistikalar:

O'quvchilar: 12,540
O'qituvchilar: 875
Ota-Onalar: 10,220
Adminlar: 5

Tezkor tugmalar:

➕ O'quvchi qo'shish
➕ O'qituvchi qo'shish
➕ Ota-Ona qo'shish
📥 Excel Import
📤 Excel Export

Shu bilan admin barcha foydalanuvchilarni yaratadi, login-parollarni boshqaradi va ota-onalarni farzandlariga bog'laydi. Bu maktablar uchun juda qulay boshqaruv tizimi bo'ladi.

PROFIL BOSHQARUVI
O'quvchi Profili

Route:

/student/profile
Profil Ma'lumotlari
Profil rasmi (Avatar)
Ism
Familiya
Sinf
Maktab
Tug'ilgan sana
Telefon
Email
Qo'shimcha
Level
XP
Reyting
Sertifikatlar soni
Achievementlar
Profil Rasmi

O'quvchi:

✅ Rasm yuklay oladi

✅ Rasmni o'zgartira oladi

✅ Rasmni o'chira oladi

Formatlar:

JPG
PNG
WEBP

Maksimal hajm:

5 MB
O'QITUVCHI PROFILI

Route:

/teacher/profile
Profil Ma'lumotlari
Profil rasmi
Ism
Familiya
Fan
Tajriba
Telefon
Email
Statistikalar
O'quvchilar soni
Sinflar soni
O'rtacha baho
Faollik ko'rsatkichi
Profil Rasmi

O'qituvchi:

✅ Rasm yuklay oladi

✅ Rasmni yangilay oladi

✅ Rasmni o'chira oladi

OTA-ONA PROFILI

Route:

/parent/profile
Profil Ma'lumotlari
Profil rasmi
Ism
Familiya
Telefon
Email
Farzandlar
Farzandlar ro'yxati
Sinfi
Progressi
ADMIN PROFILI

Route:

/admin/profile
Profil
Profil rasmi
Ism
Lavozim
Telefon
Email
AVATAR TIZIMI

Agar foydalanuvchi rasm yuklamagan bo'lsa:

Ismning birinchi harfi chiqadi
Yoki standart avatar chiqadi

Misol:

A

yoki

👤

STORAGE

Profil rasmlari:

AWS S3
MinIO

da saqlanadi.

Database:

User
 ├─ id
 ├─ name
 ├─ email
 ├─ avatar
 ├─ role
 └─ ...

avatar maydonida rasm URL manzili saqlanadi.

DASHBOARDDA KO'RINISHI

Header qismida:

[Avatar] Ali Valiyev

bosilganda:

Profil
Sozlamalar
Parolni almashtirish
Chiqish

menyusi ochiladi.