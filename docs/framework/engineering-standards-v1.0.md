# Engineering Standards v1.0

## Purpose

This document defines the engineering standards for projects provisioned from the Black Grouse One Website Starter.

The goal is to keep every project maintainable, secure, measurable and easy to hand over.

## General Standards

Projects should favour clarity over cleverness, configuration over duplication and reusable foundations over one-off implementations.

Bespoke code should be introduced only where the client requirement cannot be met by the starter foundation or an existing module.

## TypeScript

TypeScript should be used throughout. Shared types should live in predictable locations and should avoid unnecessary coupling between unrelated modules.

## Structure

Project code should be organised by responsibility. Route code, reusable UI, content, integrations, modules, styles, types, scripts and documentation should not be mixed together casually.

## Configuration

Project configuration should be centralised and documented. Required environment variables should be listed in templates and guides. Secret values must never be committed.

## Styling

Styling should use the shared design tokens and Tailwind conventions. One-off styles should be avoided unless clearly justified.

## Components

Reusable UI should be componentised. Components should be accessible, responsive and predictable. Components should not contain hidden project-specific business rules.

## Forms

Forms should use the shared form foundation for validation, spam protection, notifications, analytics events and success handling.

## Analytics

Analytics should pass through the shared analytics helper and respect consent state. Umami is the default analytics provider.

## Privacy

Tracking, scripts and cookies must respect the configured consent model. Privacy-impacting changes should be documented.

## SEO

Pages should use shared metadata helpers, canonical URL handling and structured data patterns where appropriate.

## Accessibility

Projects should be built with semantic HTML, keyboard access, readable contrast, meaningful alt text and accessible form errors.

## Performance

Projects should use optimised images, sensible JavaScript boundaries, lazy loading where appropriate and avoid unnecessary client-side code.

## Testing and Validation

Before handover, a project should pass linting, type checks, build validation and the project foundation checklist.

## Documentation

Every meaningful project decision should be documented where future maintainers can find it. Handover notes should list assumptions, unresolved questions and integration requirements.

## No Unsupported Platform Naming

This starter belongs to Black Grouse One. Documentation and code should not refer to retired or external platform names.
