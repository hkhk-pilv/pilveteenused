---
tags:
  - AWS
  - Azure
  - Google Cloud
---

# Kolm pilve kõrvuti

Praktikumid on AWS-is, aga töökohas võib ees olla Azure või Google Cloud. Põhiteenused on kõigil kolmel samad, erinevad nimed, kontode ülesehitus ja liidesed. Selle lehe tabeleid kasutad iga kohtumise juures, kui otsid AWS-i teenusele vastet teises pilves.

## Pakkujad lühidalt

??? note "Tabel 1. AWS, Azure ja Google Cloud"
    | | AWS | Microsoft Azure | Google Cloud |
    |---|---|---|---|
    | Algus | 2006: S3 ja EC2 | 2010: Windows Azure, nimi Azure 2014 | 2008: App Engine, virtuaalmasinad 2013 |
    | Tugev külg | kõige rohkem teenuseid, suurim kasutajaskond | ettevõtted, kus on juba Windows Server, Active Directory ja Microsoft 365 | andmeanalüüs, masinõpe, Kubernetes |
    | Konto ülesehitus | organisatsioon → konto | tenant (Entra ID) → subscription → resource group | organisatsioon → kaust → projekt |
    | Konsool | AWS Management Console | Azure Portal | Google Cloud Console |
    | Käsurida | `aws` | `az`, PowerShell | `gcloud` |
    | Brauseri terminal | CloudShell | Cloud Shell | Cloud Shell |
    | Tasuta algus | Free plan: krediit ja 6 kuud, kaarti enamasti ei küsita | krediit 30 päevaks ja osa teenuseid 12 kuud, kaart on vaja | krediit 90 päevaks, kaart on vaja |
    | Algtaseme sertifikaat | AWS Certified Cloud Practitioner | Azure Fundamentals (AZ-900) | Cloud Digital Leader |

    Tingimused muutuvad. Vaata enne kasutamist: [AWS Free Tier](https://aws.amazon.com/free/), [Azure free account](https://azure.microsoft.com/free/), [Google Cloud Free Program](https://cloud.google.com/free).

Kõigil kolmel on regioonid ja nende sees käideldavustsoonid. Eestile lähimad regioonid on Stockholm (AWS `eu-north-1`, Azure Sweden Central) ja Soome (Google `europe-north1`). Regioonide kaardid: [AWS](https://aws.amazon.com/about-aws/global-infrastructure/regions_az/), [Azure](https://datacenters.microsoft.com/), [Google Cloud](https://cloud.google.com/about/locations).

## Teenused kategooriate kaupa

??? note "Tabel 2. Arvutus"
    | Mida vajad | AWS | Azure | Google Cloud |
    |---|---|---|---|
    | Virtuaalmasin | EC2 | Virtual Machines | Compute Engine |
    | Kubernetes | EKS | AKS | GKE |
    | Konteiner ilma klastrita | ECS Fargate, App Runner | Container Apps | Cloud Run |
    | Funktsioon ilma serverita | Lambda | Functions | Cloud Run functions |
    | Rakenduse platvorm | Elastic Beanstalk | App Service | App Engine |
    | Lihtne virtuaalserver | Lightsail | | |

??? note "Tabel 3. Salvestus ja andmebaasid"
    | Mida vajad | AWS | Azure | Google Cloud |
    |---|---|---|---|
    | Objektisalvestus | S3 | Blob Storage | Cloud Storage |
    | Masina ketas | EBS | Managed Disks | Persistent Disk |
    | Jagatud failisüsteem | EFS | Azure Files | Filestore |
    | Arhiiv | S3 Glacier | Blob Storage archive tier | Cloud Storage Archive |
    | Relatsiooniline andmebaas | RDS, Aurora | Azure SQL Database, Azure Database for PostgreSQL | Cloud SQL, AlloyDB |
    | NoSQL | DynamoDB | Cosmos DB | Firestore, Bigtable |
    | Andmeladu | Redshift | Synapse Analytics, Fabric | BigQuery |

??? note "Tabel 4. Võrk"
    | Mida vajad | AWS | Azure | Google Cloud |
    |---|---|---|---|
    | Virtuaalne võrk | VPC | Virtual Network | VPC |
    | Tulemüür masina juures | security group | network security group | firewall rules |
    | Koormusjaotur | Elastic Load Balancing | Load Balancer, Application Gateway | Cloud Load Balancing |
    | DNS | Route 53 | Azure DNS | Cloud DNS |
    | Sisuedastusvõrk | CloudFront | Front Door | Cloud CDN |
    | Ühendus oma serveriruumiga | Site-to-Site VPN, Direct Connect | VPN Gateway, ExpressRoute | Cloud VPN, Cloud Interconnect |

??? note "Tabel 5. Turve, haldus ja jälgimine"
    | Mida vajad | AWS | Azure | Google Cloud |
    |---|---|---|---|
    | Kasutajad ja õigused | IAM, IAM Identity Center | Microsoft Entra ID, Azure RBAC | Cloud IAM |
    | Saladused | Secrets Manager | Key Vault | Secret Manager |
    | Masinasse ilma SSH-võtmeta | Systems Manager Session Manager | Bastion | IAP TCP forwarding |
    | Mõõdikud, logid, alarmid | CloudWatch | Azure Monitor | Cloud Monitoring, Cloud Logging |
    | Tegevuste logi | CloudTrail | Activity Log | Cloud Audit Logs |
    | Kulu jälgimine | Cost Explorer, Budgets | Cost Management | Billing reports, budgets |
    | Pakkuja oma taristu koodina | CloudFormation | Bicep, ARM | Infrastructure Manager |
    | Sama kood kõigile kolmele | OpenTofu, Terraform | OpenTofu, Terraform | OpenTofu, Terraform |

    Ametlikud võrdlused: [Azure for AWS professionals](https://learn.microsoft.com/azure/architecture/aws-professional/), [Google Cloud for AWS professionals](https://cloud.google.com/docs/get-started/aws-azure-gcp-service-comparison).

## Kuidas valida

Kõik kolm sobivad tavalise veebirakenduse jaoks. Valiku teevad tavaliselt muud asjad kui tehnika: mida ettevõte juba kasutab, kus on vajalik regioon, mida oskavad töötajad ja milline on hind. Microsoft 365 ja Active Directoryga ettevõttele on Azure lihtsam. Andmeanalüüsi ja BigQuery pärast valitakse sageli Google Cloud. AWS-is on kõige rohkem teenuseid ja kõige rohkem juhendeid ning näiteid.

??? question "Kontrolli ennast"
    Ettevõtte kõik töötajad logivad sisse Microsoft 365 kontoga ja serverites on Windows Server. Milline pakkuja on tõenäoliselt kõige lihtsam ja miks?

    ??? success "Vastus"
        Azure. Kasutajad on juba Microsoft Entra ID-s, Windows Serveri litsentse saab Azure'is kasutada soodsamalt ja töötajad tunnevad Microsofti tööriistu.

??? info "Loe juurde"
    - [AWS Cloud Practitioner Essentials](https://skillbuilder.aws/)
    - [Microsoft Learn: Azure Fundamentals](https://learn.microsoft.com/training/paths/microsoft-azure-fundamentals-describe-cloud-concepts/)
    - [Google Skills](https://www.skills.google/)
