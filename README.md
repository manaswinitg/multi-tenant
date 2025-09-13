# Multi-Tenant SaaS Notes App

A demo multi-tenant SaaS Notes application built with **Next.js + Prisma + PostgreSQL**, deployed on **Vercel**.  
Supports multiple tenants (companies), role-based access, subscription feature gating, and CRUD operations for notes.

---

## 🚀 Features

- **Multi-tenancy** (Acme, Globex)
- **Strict tenant isolation** (shared schema with `tenantId`)
- **JWT-based authentication**
- **Role-based access**
  - Admin → can invite users and upgrade subscriptions
  - Member → can create/view/edit/delete notes only
- **Subscription Plans**
  - Free → max 3 notes
  - Pro → unlimited notes
- **CRUD API for Notes**
- **Minimal frontend UI** hosted on Vercel
- **Health check endpoint** (`/api/health`)

---

## 🏗 Architecture

- **Database**: PostgreSQL (Prisma ORM)
- **Multi-tenancy approach**:  
  Shared schema with a `tenantId` column in `User` and `Note` tables.  
  Each request checks the authenticated user’s `tenantId` to enforce isolation.
- **Backend/Frontend**: Next.js API routes + React UI
- **Deployment**: Vercel

---

## 🔑 Test Accounts

All accounts use password: `password`

| Email               | Role   | Tenant |
|---------------------|--------|--------|
| admin@acme.test     | Admin  | Acme   |
| user@acme.test      | Member | Acme   |
| admin@globex.test   | Admin  | Globex |
| user@globex.test    | Member | Globex |

---

## 📦 Setup

Clone repo and install dependencies:

```bash
git clone https://github.com/manaswinitg/multi-tenant.git
cd multi-tenant
npm install
