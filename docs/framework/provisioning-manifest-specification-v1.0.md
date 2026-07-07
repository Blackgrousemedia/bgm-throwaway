# Provisioning Manifest Specification v1.0

## Purpose

The provisioning manifest is the structured source of truth used to generate a Black Grouse One website or web application foundation from this starter repository.

Given the same manifest and the same starter version, the provisioning result should be predictable and reviewable.

## Manifest Responsibilities

The manifest records project identity, organisation details, domains, branding, enabled modules, integrations, environment requirements, forms, analytics, privacy settings, deployment target and handover notes.

## Required Sections

A manifest should include:

- manifest version
- starter version
- project identity
- organisation profile
- domain configuration
- branding configuration
- enabled modules
- integration configuration
- privacy configuration
- analytics configuration
- forms configuration
- content seed configuration
- deployment configuration
- environment variable requirements
- assumptions and unresolved questions

## Project Identity

This section records the project name, internal slug, repository name, project type, client name and current provisioning status.

## Organisation Profile

This section records factual information about the organisation. The provisioning system must not invent target audiences, services, claims, credentials or positioning.

Unknown information should be marked as unknown or requiring confirmation.

## Domain Configuration

This section records primary domain, staging domain, redirect requirements and DNS provider notes.

## Branding Configuration

This section records logo availability, colour tokens, typography preferences, image style, tone guidance and brand assets.

## Enabled Modules

This section records which modules are active for the project. Each module should include its identifier, version, status and configuration.

## Integration Configuration

This section records integration requirements such as Umami, Resend, Supabase, Vercel, Cloudflare, CRM targets and optional marketing scripts.

Secrets must be referenced by environment variable name only. Secret values must not be written to the manifest.

## Privacy Configuration

This section records consent requirements, cookie categories, privacy pages, cookie policy pages and analytics gating rules.

## Analytics Configuration

Umami is the default analytics provider. The manifest should record the Umami site identifier variable, enabled events and any optional analytics integrations.

Analytics should respect consent configuration.

## Forms Configuration

This section records form names, recipients, success behaviour, automation hooks, analytics events and CRM-ready metadata.

## Content Seed Configuration

This section records starter pages, navigation, supplied copy, placeholder copy, media requirements and content that requires client review.

## Deployment Configuration

This section records deployment target, preview behaviour, production branch, required environment variables and post-deployment checks.

## Assumptions

Any assumption made during provisioning must be recorded explicitly. Assumptions should be easy for an engineer or client manager to review.

## Validation

A valid manifest should be complete enough to provision the project foundation, but it may still contain unresolved questions for bespoke engineering.
