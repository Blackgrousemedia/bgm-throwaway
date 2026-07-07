# Provisioning Pipeline v1.0

## Purpose

The provisioning pipeline defines how Black Grouse One creates a new website or web application project from the website starter.

The pipeline should produce a consistent, deployable foundation before bespoke engineering begins.

## Pipeline Stages

1. Intake
2. Manifest creation
3. Starter repository preparation
4. Project configuration
5. Module selection
6. Integration configuration
7. Content and branding seed
8. Environment setup
9. Validation
10. Engineering handover

## Intake

The intake stage captures the client, organisation, project name, primary domain, required modules, brand settings, analytics requirements, form routing, content needs and deployment target.

Nothing should be invented. Missing information should be marked as unknown, deferred or requiring confirmation.

## Manifest Creation

The intake data is converted into a provisioning manifest. The manifest is the source of truth for the generated project foundation.

## Starter Preparation

The pipeline prepares a new project from this starter repository. The starter should remain generic and reusable.

## Project Configuration

The pipeline applies project-specific configuration such as project name, metadata defaults, domain placeholders, branding tokens, environment variable templates and enabled capabilities.

## Module Selection

Modules should be enabled according to the provisioning manifest. Optional modules must not be silently enabled.

## Integration Configuration

Repeatable integrations include Umami analytics, cookie consent, Resend email handling, form routing, deployment configuration and optional third-party scripts.

## Content and Branding Seed

The pipeline may seed starter content, navigation, placeholder pages and brand tokens. Any generated content must be marked clearly for review unless supplied directly by the client.

## Environment Setup

The pipeline creates environment templates and documents required variables. Secrets must never be committed.

## Validation

A provisioned project should pass type checks, linting, build validation and framework checklist review before handover.

## Engineering Handover

The handover should include the manifest, enabled modules, missing information, known assumptions, configured integrations, required secrets and next engineering actions.

## Status Model

Provisioning jobs may use these statuses: draft, queued, provisioning, partially_provisioned, active, failed, suspended and archived.

Provisioning steps may use these statuses: pending, running, completed, failed, skipped and retrying.

## Failure Handling

Provisioning should be visible, retryable and auditable. A failed step should record what failed, why it failed where known, whether it can be retried and what manual action is required.
