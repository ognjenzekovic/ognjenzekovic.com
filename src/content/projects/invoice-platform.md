---
title: Cloud-native invoice platform
summary: 'Orders in, PDF invoices out in the background: microservices on Azure Kubernetes Service and a worker that scales to zero.'
context: Master's course "Cloud Computing", FTN
listContext: Master's course, FTN
role: Built it alone
period: '2026'
stack: [Java 17, Spring Boot, React, PostgreSQL, Docker, Kubernetes (AKS), Azure Container Apps, Queue Storage, Blob Storage, Key Vault, GitHub Actions]
listStack: [Spring Boot, React, Docker, Kubernetes, Azure]
links:
  - label: Source on GitHub
    href: https://github.com/ognjenzekovic/cloud-k8s-azure
order: 5
visual: invoice
gallery:
  - src: ../../assets/work/invoice-platform/catalog.png
    alt: The product catalogue page, with products, prices and stock levels.
    caption: The catalogue. Placing an order reduces stock through the catalog service.
  - src: ../../assets/work/invoice-platform/invoice-pdf.png
    alt: A generated PDF invoice for order number 10, listing two mice and the total.
    caption: An invoice the worker generated in the background.
---

## What it is

An app for browsing products and placing orders. The order is confirmed straight away, and its PDF invoice is generated in the background. It runs on Azure: microservices on Azure Kubernetes Service, plus a worker on Container Apps.

## How it works

Four parts: a catalog service, an order service, an invoice worker and a React front end. When someone places an order, the order service calls the catalog service to check and reduce stock, saves the order and puts a message on Azure Queue Storage, so the user gets an answer straight away.

The invoice worker polls the queue, fetches the order, generates the PDF with iText, stores it in Blob Storage and marks the order completed. If the worker crashes, the message stays in the queue and is retried. The worker runs on Azure Container Apps, which scales it to zero when the queue is empty. Everything else, including PostgreSQL as a StatefulSet with persistent storage, runs on AKS. Secrets live in Key Vault and reach the cluster through the Secrets Store CSI Driver.

Every push to main runs the unit tests, builds the images into Azure Container Registry, deploys, and then runs integration tests against the live system. If those fail, the deployment is rolled back automatically.
