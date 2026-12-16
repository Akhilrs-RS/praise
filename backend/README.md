# Praise Engineering Works Backend (.NET 8 + MySQL)

## Prerequisites
- .NET 8 SDK (`global.json` pins `8.0.420`)
- MySQL 8.x / 9.x running locally on `127.0.0.1:3306`

## Setup

1. Create the MySQL database (or let `EnsureCreatedAsync` create tables inside `praise_engineering`):
   ```bash
   mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS praise_engineering CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
   ```
   (Or run `mysql -u root -p < database/schema.sql`.)

2. Configure `PraiseEngineering.Api/appsettings.Development.json` (or `.NET User Secrets`):
   - Set your MySQL `Password` in `ConnectionStrings:DefaultConnection`
   - Set a 32+ character `Jwt:Key`
   - Optionally set `AdminSeed:Username` and `AdminSeed:Password` for initial admin user creation

3. Restore packages, build, and run:
   ```bash
   cd backend
   dotnet restore
   dotnet build
   dotnet run --project PraiseEngineering.Api
   ```

The API runs on `http://localhost:5270` with Swagger UI at `http://localhost:5270/swagger`.

## Optional EF Core Migrations
```bash
dotnet tool install --global dotnet-ef --version 8.*
cd backend/PraiseEngineering.Api
dotnet ef migrations add InitialCreate -o Data/Migrations
dotnet ef database update
```
