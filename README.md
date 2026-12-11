# Full-Stack RTK Query & MySQL Posts Application

## 🇦🇿 Azərbaycan dili

**React**, **TypeScript**, **Redux Toolkit (RTK Query)**, **Node.js (Express)** və real **MySQL** verilənlər bazası əsasında qurulmuş tam funksional Full-Stack CRUD tətbiqi.

### ✨ Əsas Xüsusiyyətlər

- **Tam CRUD Əməliyyatları:** Postların yaradılması (`POST`), oxunması (`GET`), redaktəsi (`PUT`) və silinməsi (`DELETE`).
- **Real MySQL İnteqrasiyası:** Bütün məlumatlar lokal MySQL serverində (`rtk_posts_db.posts`) saxlanılır və səhifə yeniləndikdə (`F5`) itmir.
- **Avtomatik Keş Yenilənməsi:** RTK Query-nin `providesTags` və `invalidatesTags` mexanizmi sayəsində hər dəyişiklikdən sonra siyahı avtomatik sinxronlaşır.
- **Avtomatik Baza və Cədvəl Yaradılması:** Backend serveri işə düşdükdə verilənlər bazasını və `posts` cədvəlini avtomatik yoxlayıb yaradır.

### 🛠️ Texnologiyalar

- **Frontend:** React, TypeScript, Vite, Redux Toolkit, RTK Query
- **Backend:** Node.js, Express, TypeScript (`tsx`), `mysql2`, `dotenv`, `cors`
- **Verilənlər Bazası:** MySQL 8.0

### 🚀 Quraşdırma və İşə Salma

1. **Repozitoriyanı klonlayın:**

   ```bash
   git clone [https://github.com/oktay-cloud/my-traning-app.git](https://github.com/oktay-cloud/my-traning-app.git)
   cd my-traning-app

   ---
   ```

````markdown
## 🇬🇧 English

A full-stack CRUD application built with **React**, **TypeScript**, **Redux Toolkit (RTK Query)**, **Node.js (Express)**, and a real **MySQL** database.

### ✨ Key Features

- **Full CRUD Operations:** Create (`POST`), read (`GET`), update (`PUT`), and delete (`DELETE`) posts in real time.
- **Persistent MySQL Storage:** All records are stored in a local MySQL database (`rtk_posts_db.posts`) and persist across page refreshes.
- **Automated Cache Invalidation:** Uses RTK Query `providesTags` and `invalidatesTags` to automatically refetch and synchronize UI state after mutations.
- **Auto-Initialized Schema:** Automatically creates the database and `posts` table on server startup if they do not already exist.

### 🛠️ Tech Stack

- **Frontend:** React, TypeScript, Vite, Redux Toolkit, RTK Query
- **Backend:** Node.js, Express, TypeScript (`tsx`), `mysql2`, `dotenv`, `cors`
- **Database:** MySQL 8.0

### 🚀 Installation & Running Locally

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/oktay-cloud/my-traning-app.git](https://github.com/oktay-cloud/my-traning-app.git)
   cd my-traning-app
   ```
````
