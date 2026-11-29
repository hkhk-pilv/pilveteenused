---
tags:
  - Pilv
  - Kodutöö
---

# Kodutöö: pilve mõisted kolme pakkuja juures

Praktikumis tegid veebiserveri AWS-is. Kodus loed, kuidas sama asja kirjeldavad kolm pakkujat, ja teed serveri teises regioonis ühe skriptiga. Kodutöö on boonus.

## Osa 1 · Pakkujate kursused

Kõik kolm pakkujat annavad algtaseme kursused tasuta. Need on ka sertifikaadieksamite ettevalmistus: AWS Certified Cloud Practitioner, Microsoft Azure Fundamentals (AZ-900) ja Google Cloud Digital Leader.

- **AWS:** [AWS Cloud Practitioner Essentials](https://skillbuilder.aws/) Skill Builderis, moodulid pilve mõistete ja EC2 kohta. Sisselogimiseks sobib sama AWS Builder ID, millega konto tegid.
- **Azure:** Microsoft Learni õpitee [Describe cloud concepts](https://learn.microsoft.com/training/paths/microsoft-azure-fundamentals-describe-cloud-concepts/). Konto ei ole vaja.
- **Google Cloud:** Google Skillsi kursus [Digital Transformation with Google Cloud](https://www.cloudskillsboost.google/), esimene moodul.

Pane tähele, kuidas igaüks selgitab IaaS-i, PaaS-i ja SaaS-i ning jagatud vastutust. Kolmes tekstis on samad mõisted eri sõnadega.

## Osa 2 · Server teises regioonis skriptiga

Praktikumis kirjutasid käsud ükshaaval. Pane need ühte skripti, mis loob masina regioonis, mille annad argumendina, ja kustutab selle pärast lehe kontrollimist.

Sinu ülesanne:

- skript `server.sh`, mille esimene argument on regioon, näiteks `bash server.sh eu-central-1`;
- skript loob security groupi ja masina, ootab lehte ja salvestab selle faili `logid/regioon-<regioon>.txt`;
- skript kustutab masina ja security groupi;
- käivita skript kahes regioonis, mis ei ole `eu-north-1`.

??? tip "Vihje: regioon käsus"
    Igale `aws` käsule saab anda võtme `--region`. Sama efekti annab keskkonnamuutuja `AWS_REGION`, mille määrad skripti alguses ühe korra.

??? tip "Vihje: AMI number teises regioonis"
    Parameetri nimi `/aws/service/ami-amazon-linux-latest/al2023-ami-kernel-default-x86_64` on igas regioonis sama, aga väärtus on erinev. Küsi seda sama regiooniga, kus masina lood.

## Töö esitamine

Repositooriumis on `server.sh` ja kaks faili `logid/regioon-*.txt`, kus on leht teise regiooni tsooniga.

Tulemuse näed Classroom 50-s.
