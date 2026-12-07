# Interview-question-003

**Stack:**
    <ol>
        <li>**Front-end:** Angular 22, ng-zorro-antd</li>
        <li>**Back-end :** ASP.NET Core 10, EF Core 10</li>
        <li>**Database :** PostgreSQL 18</li>
        <li>**Container :** Docker Compose</li>
    </ol>

## Getting started

```bash
git clone https://gitlab.com/chalandev/interview-question-003.git
cd interview-question-003
cp .env.example .env
docker compose up --build
```

| Service | URL |
|---|---|
| Web | http://localhost:4200 |
| API | http://localhost:5080/api/documents |
| OpenAPI | http://localhost:5080/openapi/v1.json |
| Health check | http://localhost:5080/api/health |
| PostgreSQL | `localhost:5432`, credentials in `.env` |

ถ้า port ซ้ำ สามารถเปลี่ยนได้ที่ `.env`.

## Screens

- **Requests** (ขออนุมัติเอกสาร, `/requests`): สำหรับสร้างรายการขออนุมัติ
_ **Approval** (อนุมัติเอกสาร, `/documents`: สำหรับอนุมัติรายการเอกสาร)
- **Item master** (ตั้งค่ารายการพัสดุ, `/items`): สำหรับ master สร้างรายการพัสดุต่างๆ


## API

| Method | Endpoint | Body |
|---|---|---|
| GET | `/api/documents` | |
| POST | `/api/documents` | `{ "itemId": 1 }` |
| POST | `/api/documents/approve` | `{ "ids": [1, 4], "reason": "..." }` |
| POST | `/api/documents/reject` | `{ "ids": [7], "reason": "..." }` |
| GET | `/api/items?activeOnly=true` | |
| POST | `/api/items` | `{ "code": "OFF-011", "name": "...", "unit": "...", "isActive": true }` |
| PUT | `/api/items/{id}` | Same as POST |


## Project structure

```
example.api/src/Example.Api/
  Controllers/       HTTP endpoints and status codes
  Facades/           Entry point for controllers, maps models to view models
  Services/          Approval logic and data access
  Models/            Entities and their rules
  ViewModels/        Request and response types
  Infrastructure/    DbContext, entity configuration, migrations, seed data

example.web/
  public/languages/  Thai and English translations
  src/app/
    core/            Layout, HTTP, interceptors, i18n
    shared/          Grid, confirm dialog, notifications
    features/        Document request, approval and item master pages
```

## Database

```mermaid
erDiagram
    Items |o--o{ Documents : "requested as"
    Documents ||--o{ DocumentApprovals : has
    Items {
        int Id PK
        varchar Code UK
        varchar Name
        varchar Unit
        boolean IsActive
    }
    Documents {
        int Id PK
        int ItemId FK "null for sample documents"
        varchar Title
        varchar Reason "null while pending"
        varchar Status "Pending, Approved, Rejected"
        timestamptz CreatedAt
        timestamptz DecidedAt "null while pending"
    }
    DocumentApprovals {
        int Id PK
        int DocumentId FK
        varchar Decision
        varchar Reason
        timestamptz DecidedAt
    }
```
