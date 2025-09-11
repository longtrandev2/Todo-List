# TodoList – Vite + React + TypeScript + Tailwind

![Status](https://img.shields.io/badge/status-WIP-yellow) ![License](https://img.shields.io/badge/license-MIT-blue) ![PRs](https://img.shields.io/badge/PRs-welcome-brightgreen)

README cho web To‑Do tối giản, **frontend‑only trước, mở rộng backend sau**. Codebase: Vite + React + TS + Tailwind. Hướng dẫn kèm triển khai **VPS + domain + HTTPS**.

*Last updated: 2025-09-08*

---

## 🏁 Giới thiệu

Ứng dụng giúp tạo, quản lý, lọc và theo dõi công việc hằng ngày. Ưu tiên **nhanh, nhẹ, offline‑first** (persist localStorage). Có lộ trình mở rộng: đồng bộ đa thiết bị qua API.

**Điểm nhấn**: UI tối giản, shortcut thao tác, cấu trúc mã dễ bảo trì.

---

## ✨ Tính năng

* CRUD To‑Do (title, note, due date, tags, priority)
* Đánh dấu hoàn thành / hoàn tác
* Tìm kiếm & lọc theo tag/priority/status
* Lưu trữ cục bộ (localStorage) – offline‑first
* Shortcut: `N` tạo mới, `Space` toggle, `Del` xoá
* (Roadmap) Kéo‑thả sắp xếp · Đồng bộ qua API · Auth

---

## 🏗️ Kiến trúc & Công nghệ

* **Frontend**: Vite + React + TypeScript, Tailwind CSS
* **State**: Zustand (hoặc Context) · React Query (🧩 nếu gọi API)
* **Persist**: localStorage (IndexedDB 🧩)
* **Testing**: Vitest (unit) · Playwright/Cypress (🧩 e2e)
* **Triển khai**: Vercel/Netlify (dễ) **hoặc** VPS (Nginx + HTTPS)

Sơ đồ hiện tại (FE‑only):

```
[React App] —(localStorage)— (trình duyệt)
```

Roadmap Full‑stack:

```
[React App] ⇄ [API (Express/Nest)] ⇄ [DB (Postgres/Supabase)]
```

---

## 🚀 Bắt đầu nhanh

### Yêu cầu

* Node.js ≥ 20, pnpm (khuyến nghị) / npm / yarn

### Cài đặt & chạy dev

```bash
# Clone
git clone https://github.com/<your-username>/todo-vite-react.git
cd todo-vite-react

# Install
yarn install  # hoặc pnpm install / npm install

# Dev server
yarn dev      # http://localhost:5173

# Build
yarn build    # output: dist/

# Preview build
yarn preview
```

### Scripts gợi ý (package.json)

```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview",
    "lint": "eslint .",
    "format": "prettier -w .",
    "test": "vitest run"
  }
}
```

---

## 🗂️ Cấu trúc thư mục

```
.
├─ src/
│  ├─ assets/
│  ├─ components/
│  ├─ features/todos/
│  ├─ hooks/
│  ├─ lib/            # storage.ts, date.ts, etc.
│  ├─ store/          # Zustand store
│  ├─ styles/
│  ├─ App.tsx
│  └─ main.tsx
├─ public/
├─ docs/screens/      # ảnh README
├─ package.json
└─ README.md
```

---

## 🔐 Biến môi trường

FE‑only không bắt buộc. Nếu có gọi API, tạo `.env`:

```
VITE_API_BASE_URL=https://api.example.com
```

---

## 🧱 Mô hình dữ liệu

```ts
export interface Todo {
  id: string;               // uuid
  title: string;            // required
  note?: string;
  completed: boolean;       // default: false
  priority?: 'low' | 'medium' | 'high';
  tags?: string[];
  dueDate?: string;         // ISO date
  createdAt: string;        // ISO
  updatedAt: string;        // ISO
}
```

---

## 🔌 API (dự kiến khi mở rộng)

* `GET /todos`
* `POST /todos`
* `GET /todos/:id`
* `PATCH /todos/:id`
* `DELETE /todos/:id`

---

## 🖼️ UI/UX & Ảnh chụp màn hình

* Triết lý: rõ ràng, ít bước, hỗ trợ bàn phím, responsive.
* Thêm ảnh sau khi có UI:

```
![Home](docs/screens/home.png)
![Add Todo](docs/screens/add.png)
```

---

## ✅ Chất lượng mã: lint, test, format

* ESLint: `yarn lint`
* Prettier: `yarn format`
* Vitest: `yarn test`

---

## ☁️ Triển khai

### Phương án A – Vercel / Netlify (đơn giản)

* Build command: `yarn build`
* Output dir: `dist`

### Phương án B – VPS + Nginx + HTTPS

1. **DNS**: tạo bản ghi **A** trỏ `yourdomain.com` → `IP_VPS`.
2. **Cài Nginx & Certbot (Ubuntu 22.04)**

```bash
sudo apt update && sudo apt install -y nginx certbot python3-certbot-nginx
```

3. **Deploy build**

```bash
# trên máy dev
yarn build
# tải lên VPS (ví dụ):
scp -r dist/ ubuntu@IP_VPS:/var/www/todo/dist
```

4. **Nginx server block** `/etc/nginx/sites-available/todo`

```nginx
server {
  server_name yourdomain.com www.yourdomain.com;
  root /var/www/todo/dist;
  index index.html;
  location / {
    try_files $uri /index.html; # SPA fallback
  }
}
```

Kích hoạt & reload:

```bash
sudo ln -s /etc/nginx/sites-available/todo /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
```

5. **HTTPS**

```bash
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

> Gợi ý: dùng `rsync` để cập nhật `dist/` nhanh; hoặc build trực tiếp trên VPS (Git pull → `yarn install` → `yarn build`).

---

## 🔄 CI/CD (🧩)

**GitHub Actions** (build kiểm tra):

```yaml
name: CI
on: [push, pull_request]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20 }
      - run: yarn install --frozen-lockfile
      - run: yarn build
      - run: yarn test --if-present
```

---

## Lộ trình & Roadmap

* [ ] MVP: CRUD + filter + persist localStorage
* [ ] UI shortcuts & accessibility
* [ ] Drag‑drop sắp xếp
* [ ] API + Auth + Sync
* [ ] PWA (installable + offline cache)

---

## Đóng góp

PRs/issues luôn được chào đón. Hãy chạy `yarn lint && yarn test` trước khi tạo PR.

---

## Giấy phép

MIT © <your-name>

## FAQ

**Q:** Không vào được trang con khi refresh?
**A:** Đã cấu hình `try_files $uri /index.html;` trong Nginx chưa?

**Q:** 404 trên hosting tĩnh?
**A:** Dùng **HashRouter** hoặc cấu hình SPA fallback.

**Q:** Node version nào?
**A:** Node ≥ 20.
