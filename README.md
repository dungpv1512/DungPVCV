# Pham Van Dung — 3D CV Portfolio

Web CV cá nhân (single page) dựng từ `Pham_Van_Dung_CSharp_DotNet_CV.pdf`:
**Vite 6 + TypeScript + Three.js**, cảnh hạt 3D đổi hình theo từng section, nội dung pre-render sẵn trong HTML (SEO, không cần JS vẫn đọc được), và được quản lý bằng **OpenSpec** để sau này đọc và cập nhật tiếp.

| Section | Hình 3D | Hiệu ứng nổi bật |
| --- | --- | --- |
| Hero | Lõi năng lượng + vòng quỹ đạo | Boot `dotnet run`, tên hiện từng chữ, tagline gõ chữ |
| About | Chữ **C#** bằng hạt | Card `Engineer.cs` tự gõ, số liệu đếm lên |
| Skills | Khối lập phương 3×3×3 | Quả cầu kỹ năng kéo xoay được, hover nhóm để highlight |
| Experience | Chuỗi xoắn kép (DNA) | Timeline sáng dần theo cuộn trang |
| Projects | Thiên hà xoắn ốc | Lọc theo công nghệ, card nghiêng 3D + spotlight |
| Honors | Ngôi sao | Thẻ giải thưởng gom theo năm |
| Contact | Ký tự **@** | Copy email 1 chạm |

## Chạy dự án

Yêu cầu: **Node.js ≥ 20.11**.

```bash
npm install
npm run dev        # http://localhost:5173  (thêm ?noboot để bỏ qua màn hình boot)
npm test           # unit test (Vitest) — chạy sau mỗi lần sửa
npm run build      # type-check + build ra dist/
npm run preview    # xem bản build tại http://localhost:4173
```

## Cập nhật nội dung CV

Toàn bộ nội dung nằm ở **một file duy nhất: [`src/data/cv.ts`](src/data/cv.ts)**. Trang web, thẻ meta và JSON-LD đều sinh ra từ file này.

- Sửa xong chạy `npm test` (có test kiểm tra dữ liệu: tháng hợp lệ, filter có dự án khớp, file PDF tồn tại…) rồi `npm run build`.
- **Tự tính, không cần sửa tay:** số năm kinh nghiệm, thời gian từng công việc ("2 yrs 9 mos"), số dự án, số công nghệ, năm bản quyền. Trình duyệt tính lại theo ngày hiện tại nên bản build cũ không bị sai số liệu.
- Các dòng có comment `✎ editorial` là câu chữ viết thêm cho web (tiêu đề section, tagline…), **không có trong PDF**. Bạn xem lại và sửa tuỳ ý.
- Viết `*chữ*` trong tiêu đề section để tô gradient cho phần đó.
- Thay CV PDF: chỉ cần thay file PDF ở thư mục gốc (giữ tên như `cvFile.href`). `npm run dev`, `npm test` và `npm run build` tự chép nó vào `public/` (script [`scripts/sync-cv-pdf.mjs`](scripts/sync-cv-pdf.mjs)). Nhớ cập nhật nội dung tương ứng trong `cv.ts`.
- Ẩn số điện thoại: xoá trường `phone`. Thêm GitHub/LinkedIn: thêm vào `person.links`.
- Khi đã có domain: điền `site.url` để bật `canonical`, `og:url`, `og:image` (ảnh preview `public/og-image.png`).

## Tuỳ biến giao diện và 3D

| Muốn đổi | Sửa ở |
| --- | --- |
| Màu, font, bo góc | [`src/styles/tokens.css`](src/styles/tokens.css) |
| Hình 3D, màu, vị trí trái/phải, độ sáng của từng section | [`src/scene/sections.ts`](src/scene/sections.ts) |
| Thêm hình 3D mới | Viết generator trong [`src/scene/shapes.ts`](src/scene/shapes.ts), thêm vào `ShapeId` và `buildShapes()` |
| Số hạt / chất lượng theo thiết bị | [`src/scene/quality.ts`](src/scene/quality.ts) |
| Bố cục, markup từng section | [`src/render/sections/`](src/render/sections/) |

**Nút "Motion" trên header** dùng để bật/tắt toàn bộ animation. Mặc định animation **luôn bật** với mọi người, kể cả máy tắt *Animation effects* trong Windows. Khách muốn ít chuyển động thì bấm nút Motion để tắt; lựa chọn được lưu cho lần sau (`localStorage`, khoá `cv:motion`).

## Deploy

`npm run build` tạo thư mục `dist/` tĩnh, dùng đường dẫn tương đối nên chạy được ở domain gốc hoặc thư mục con.

- **GitHub Pages:** push repo lên GitHub nhánh `main`, vào *Settings → Pages → Source: GitHub Actions*. Workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) sẽ test, build và publish.
- **Netlify / Vercel / Cloudflare Pages:** build command `npm run build`, output `dist`.
- **Hosting bất kỳ:** upload nội dung `dist/`.

## Làm việc với OpenSpec

Dự án đã `openspec init` cho **Claude Code** (`.claude/`) và **Kiro** (`.kiro/`).

- **Đặc tả hiện tại** (mô tả web *phải* hoạt động thế nào): [`openspec/specs/`](openspec/specs/), gồm 6 capability:
  `cv-content`, `portfolio-page`, `particle-scene`, `interactive-effects`, `accessibility-seo`, `static-build`.
- **Lịch sử thay đổi** (proposal, design, tasks): [`openspec/changes/archive/`](openspec/changes/archive/).
- **Bối cảnh dự án cho AI:** [`openspec/config.yaml`](openspec/config.yaml). Hướng dẫn cho AI agent: [`AGENTS.md`](AGENTS.md).

Quy trình cho một thay đổi mới, gõ trong Claude Code hoặc Kiro:

1. `/opsx:propose thêm bản tiếng Việt cho trang` → AI tạo `proposal.md`, `design.md`, delta specs, `tasks.md` trong `openspec/changes/<tên>/`.
2. Đọc và chỉnh proposal nếu cần, rồi `/opsx:apply` → AI làm theo `tasks.md` và đánh dấu từng task.
3. `/opsx:archive` → gộp delta specs vào `openspec/specs/` và lưu change vào `archive/`.

Chỉ sửa nội dung trong `cv.ts` (không đổi hành vi) thì không cần tạo change.

Lệnh CLI hữu ích:

```bash
openspec list                     # các change đang làm
openspec list --specs             # các capability
openspec show portfolio-page      # xem 1 spec
openspec validate --all --strict  # kiểm tra định dạng specs/changes
openspec view                     # dashboard tương tác
```

Gợi ý các change tiếp theo: `add-vietnamese-version`, `add-profile-links` (GitHub/LinkedIn), `add-custom-domain` (điền `site.url`, og-image), `add-project-screenshots`.

## Cấu trúc thư mục

```
├─ index.html              # khung HTML (placeholder được plugin thay bằng nội dung)
├─ vite.config.ts          # plugin cv-prerender + cấu hình build/test
├─ public/                 # PDF CV, favicon, og-image
├─ src/
│  ├─ data/                # cv.ts (nội dung) · types.ts · derive.ts (giá trị tính toán)
│  ├─ render/              # hàm thuần data → HTML (chạy lúc build)
│  ├─ scene/               # Three.js: shapes, shaders, scroll driver, quality, ParticleScene
│  ├─ ui/                  # hiệu ứng tương tác (boot, nav, motion, sphere, filter, tilt…)
│  ├─ styles/              # CSS (tokens, base, layout, components, sections, effects)
│  └─ main.ts              # entry phía trình duyệt
├─ tests/                  # Vitest
├─ openspec/               # specs + lịch sử thay đổi (OpenSpec)
├─ AGENTS.md · CLAUDE.md   # hướng dẫn cho AI assistant
└─ .claude/ · .kiro/       # lệnh/skill OpenSpec cho Claude Code và Kiro
```
