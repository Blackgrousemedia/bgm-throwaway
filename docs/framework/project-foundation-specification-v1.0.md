# Project Foundation Specification v1.0

## Purpose

This document defines the minimum production-ready foundation that every project provisioned from the Black Grouse One Website Starter must contain.

The objective is that every new project begins with a secure, performant, privacy-aware and consistent engineering baseline before bespoke functionality is developed.

## 1. Runtime Foundation

Every project shall include a Next.js application, TypeScript, Tailwind CSS, linting, formatting, environment configuration, shared design tokens, error boundaries, a health endpoint and version information.

## 2. Security Foundation

Every project shall include safe runtime defaults, HTTP header configuration, input validation patterns, protected API route patterns, secure cookie defaults where cookies are used, rate limiting hooks and audit logging foundations.

## 3. Privacy Foundation

Every project shall include a cookie consent banner, consent preference centre, privacy policy page, cookie policy page and configurable analytics permissions.

Analytics must not initialise until the required consent has been granted.

## 4. Analytics Foundation

Every project shall include Umami analytics as the default analytics provider, an analytics abstraction layer, page view tracking, route change tracking and custom event helpers.

Optional analytics or marketing integrations should be enabled by configuration rather than bespoke code.

## 5. SEO Foundation

Every project shall include sitemap support, robots configuration, metadata helpers, canonical URL handling, Open Graph metadata, social metadata and structured data helpers.

## 6. Forms Foundation

Every form should support validation, spam protection, email notifications, CRM-ready submission handling, automation triggers, analytics events, conversion tracking, success workflows and error handling.

No form should require bespoke infrastructure for standard enquiry, contact, lead or signup flows.

## 7. Media Foundation

Every project shall include image optimisation, responsive image patterns, lazy loading, asset organisation and alt text support.

## 8. Content Foundation

Projects should include structured content conventions, draft and publish patterns where applicable, SEO fields, media selection patterns and safe defaults for future CMS integration.

## 9. Monitoring Foundation

Every project shall include error logging hooks, request logging hooks, performance monitoring hooks, health monitoring, build information and deployment information.

## 10. Deployment Foundation

Provisioned projects should include build validation, environment templates, deployment configuration, rollback guidance and deployment notes.

## 11. Documentation Foundation

Every project shall contain a README, local development guide, environment setup guide, deployment guide, architecture overview and coding standards reference.

## 12. Provisioning Principles

The provisioning system shall apply this foundation automatically, configure integrations from project settings where available, enable optional capabilities through configuration, leave bespoke business functionality to later engineering and produce an immediately deployable project baseline.
