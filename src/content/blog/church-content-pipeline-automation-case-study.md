---
title: "How I built a content pipeline for my church"
description: "A real automation build for my church: each service recording becomes a transcript, an AI cleanup and an emailed Word document. A volunteer project, with what it still needs me for."
order: 1
tags: ["Case study"]
published: true
---
After every service, my church used to run the same manual routine. Someone had to pull the recording, write it up into usable notes, update the church website by hand, format video chapters and a description, assemble the bulletin from all of that, and send it out.

None of it was hard. It was repetitive, detail-sensitive, and dependent on one person doing it right every time, with no backup if they got busy or missed a step. Small businesses have the same shape of work. The subject matter is different, but the risk is the same: the work has no backup.

I built a pipeline for this as a volunteer, not a paid engagement. Here's exactly what that means, what didn't work on the first try, and what I think it does and doesn't prove.

## The starting problem

After each service, a volunteer had to:

- Pull the service recording
- Write it up into an outline with key points
- Update the church website with that content
- Add chapters and a description to the video
- Assemble the bulletin from all of the above
- Send everything out

Every step was manageable on its own. Together, every week, they added up to real time, and the whole thing lived in one person's head.

## What the pipeline does

I want to be precise about this, because the word "automated" gets used loosely.

Each service recording goes in. The pipeline turns it into a transcript, an AI step cleans the transcript up, and a formatted Word document is emailed out. Members manage their own notification subscriptions, so nobody has to maintain a mailing list by hand.

The transcription pipeline has been in use since mid-2025, and the announcements site since early 2026. It still needs me now and then: sometimes a run has to be started by hand, and sometimes a file fails to convert and I have to step in. It reduces the weekly work. It does not run without me.

## What almost didn't work

The AI cleanup didn't work well on the first pass. The formatted output was too rough to trust without heavy editing, which defeated the point. The fix was to break one big transformation into smaller, well-defined steps, so each stage did one clear job instead of guessing at all of them at once.

## The shape of it, in plain terms

You don't need the tool names to follow this, and that's intentional. A system a non-technical team can trust should have a simple shape even when the internals aren't simple.

It's a pipeline: recording in, formatted content out, delivered to the right people. Each stage does one job. That's the same pattern I'd apply to a business process: capture the raw input, transform it into the shapes different destinations need, distribute it, and put a person where judgment actually matters.

## What this is

This was a volunteer project for my church, not a paid client engagement.

But the pattern underneath it (capture, transform, distribute, with a person checking when something breaks) shows up in small business operations too. A report assembled by hand from three sources every week. Customer data reformatted and pushed into two systems. Documents that need a review step before they go out. Same shape, different subject matter.

## What this proves, and what it doesn't

On its own, it's one system for one organization.

Here's what does back it up. I've spent 9 years as a professional software engineer, including independent consulting on a government healthcare project (FHIR and HL7 health-data interoperability, plus security hardening). At a healthcare-technology company, I worked on FHIR healthcare-data services handling around a million requests a day, under HIPAA and GDPR. That was a production system with real regulatory stakes, not a side project. At a fintech company, as technical lead, I led an integration platform that drafts each new customer's file mapping for an engineer to review, projected by the company to save millions a year in onboarding time. That was employee work, not a consulting result. I cite it as evidence of the kind of system I've been trusted to design. I also built an internal AI tool that turned specs directly into configuration. Earlier, at the healthcare company, I cut a test suite's runtime by 80% and a key query's time by 60%.

The church pipeline is one of two systems I built as a volunteer, without an employer's team behind them. The other is a scheduling system for church teams.

Working with me also means something practical: you get direct access to the person who designed the systems above. There's no junior consultant, no account manager, and no team you get routed through. You talk to the person who builds it.

## Where this goes from here

If you're running a manual, recurring process that depends on one person doing it right every time, I'd like to look at it. The first call is free, 20 minutes, and if there's nothing worth building, I'll say so. No price pitched before we've actually talked about your process. There's also a quick ROI calculator on the site if you want to estimate what your manual task is costing you per year before we talk.

[Book a call](https://calendar.app.google/NUxmMR4GipiHsD7d9)
