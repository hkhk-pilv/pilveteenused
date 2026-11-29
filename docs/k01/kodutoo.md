---
tags:
  - Pilv
  - Kodutöö
---

# Kodutöö: pilve mõisted kolme pakkuja juures

Praktikumis tegid veebiserveri AWS-is. Kodus loed, kuidas sama asja kirjeldavad kolm pakkujat ja vaatad oma konto üle.

## Osa 1 · Pakkujate kursused

Kõik kolm pakkujat annavad algtaseme kursused tasuta. Need on ka sertifikaadieksamite ettevalmistus: AWS Certified Cloud Practitioner, Microsoft Azure Fundamentals (AZ-900) ja Google Cloud Digital Leader.

- **AWS:** [AWS Cloud Practitioner Essentials](https://skillbuilder.aws/) Skill Builderis, moodulid pilve mõistete ja EC2 kohta. Sisselogimiseks sobib sama AWS Builder ID, millega konto tegid.
- **Azure:** Microsoft Learni õpitee [Describe cloud concepts](https://learn.microsoft.com/training/paths/microsoft-azure-fundamentals-describe-cloud-concepts/). Konto ei ole vaja.
- **Google Cloud:** Google Skillsi kursus [Digital Transformation with Google Cloud](https://www.cloudskillsboost.google/), esimene moodul.

Pane tähele, kuidas igaüks selgitab IaaS-i, PaaS-i ja SaaS-i ning jagatud vastutust. Kolmes tekstis on samad mõisted eri sõnadega.

## Osa 2 · Konto ülevaatus

Kontrolli, et konto on turvaline ja midagi ei maksa ootamatult:

- root-kasutajal on MFA ja sisse logid IAM-kasutajaga `admin`;
- **Budgets** all on kuluhoiatus;
- **EC2 → Instances** all on ainult `veeb-1` olekus **Stopped**;
- **Billing and Cost Management** näitab, kui palju krediiti on kulunud.
