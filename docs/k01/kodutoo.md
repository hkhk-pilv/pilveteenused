---
tags:
  - Pilv
  - Kodutöö
---

# Kodutöö: uus projekt siltidega

Praktikumis tegid veebiserveri juhendi järgi. Kodus teed sarnase teenuse ise nõuete järgi, nagu tööl: meeskond vajab väikest sisemist veebilehte `status` ja iga ressurss peab olema sildi järgi leitav. Lisaks läbid pakkujate tasuta kursused.

## Osa 1 · Pakkujate kursused

Kõik kolm pakkujat annavad algtaseme kursused tasuta. Need on ka sertifikaadieksamite ettevalmistus: AWS Certified Cloud Practitioner, Microsoft Azure Fundamentals (AZ-900) ja Google Cloud Digital Leader.

- **AWS:** [AWS Cloud Practitioner Essentials](https://skillbuilder.aws/) Skill Builderis, moodulid pilve mõistete ja EC2 kohta. Sisselogimiseks sobib sama AWS Builder ID, millega konto tegid.
- **Azure:** Microsoft Learni õpitee [Describe cloud concepts](https://learn.microsoft.com/training/paths/microsoft-azure-fundamentals-describe-cloud-concepts/). Konto ei ole vaja.
- **Google Cloud:** Google Skillsi kursus [Digital Transformation with Google Cloud](https://www.cloudskillsboost.google/), esimene moodul.

Pane tähele, kuidas igaüks selgitab IaaS-i, PaaS-i ja SaaS-i ning jagatud vastutust. Kolmes tekstis on samad mõisted eri sõnadega.

## Osa 2 · Projekt `status`

Tee oma kontole projekt `status`. Kas konsoolis või käsurealt, valid ise, aga vähemalt üks osa tee CLI-ga.

Nõuded:

- igal ressursil on sildid `Kursus=pilveteenused`, `Projekt=status`, `Keskkond=test` ja `Omanik=<sinu kasutajanimi>`;
- masin `status-1`: Amazon Linux 2023, `t3.micro`, roll `veeb-roll`, oma turvagrupp `status-sg`, kus on ainult port 80;
- user data skript paigaldab nginxi ja leht näitab projekti nime, masina ID-d ja tsooni;
- masinasse pääseb Session Manageriga, SSH-võtit ei ole;
- masina kettast on snapshot.

??? tip "Vihje: sildid loomisel"
    Masina loomisel lisa sildid väljale **Name and tags → Add additional tags** ja vali **Resource types** alt ka **Volumes**, siis saab ketas samad sildid. Turvagrupi ja snapshot'i sildid lisa nende loomisel eraldi.

Kontrolli CloudShellis, et kõik projekti ressursid on sildi järgi leitavad ([get-resources](https://docs.aws.amazon.com/cli/latest/reference/resourcegroupstaggingapi/get-resources.html)):

```bash
mkdir -p ~/kodu && cd ~/kodu
aws resourcegroupstaggingapi get-resources --tag-filters Key=Projekt,Values=status \
  --query 'ResourceTagMappingList[].ResourceARN' --output text | tr '\t' '\n' | tee k01-status.txt
IP=$(aws ec2 describe-instances --filters Name=tag:Name,Values=status-1 Name=instance-state-name,Values=running \
  --query 'Reservations[0].Instances[0].PublicIpAddress' --output text)
curl -s "http://$IP" | tee -a k01-status.txt
aws ec2 describe-security-groups --filters Name=tag:Projekt,Values=status \
  --query 'SecurityGroups[].IpPermissions[].FromPort' --output text | tee -a k01-status.txt
```

??? success "Oodatav tulemus"
    Loendis on vähemalt neli ARN-i: `instance/`, `volume/`, `security-group/` ja `snapshot/`. Leht näitab `status`, masina ID-d ja tsooni. Viimane rida on `80`.

Kui mõni ressurss loendist puudub, jäi see sildita. Lisa sildid ja käivita esimene käsk uuesti. Lõpuks seiska `status-1`.

## Osa 3 · Konto ülevaatus

Kontrolli, et root-kasutajal on MFA, **Budgets** all on kuluhoiatus ja seisatud on kõik masinad peale nende, mida parasjagu kasutad.

## Töö esitamine

Laadi fail `k01-status.txt` oma K1 repositooriumi kausta `kodu` ([Töö esitamine](../esitamine.md)). Kodutöö on vabatahtlik, automaatkontroll annab tagasisidet.
