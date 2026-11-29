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
    | Tasuta algus | Free plan: krediit ja 6 kuud, kaarti enamasti ei küsita | krediit 30 päevaks ja osa teenuseid 12 kuud, kaart on vaja | krediit 90 päevaks, kaart on vaja; ka igavesti tasuta teenused (Free Tier) vajavad arveldusvahendiga kontot |
    | Algtaseme sertifikaat | AWS Certified Cloud Practitioner | Azure Fundamentals (AZ-900) | Cloud Digital Leader |

    Tingimused muutuvad. Vaata enne kasutamist: [AWS Free Tier](https://aws.amazon.com/free/), [Azure free account](https://azure.microsoft.com/pricing/purchase-options/azure-account) (kaardi nõue KKK punktis 11), [Google Cloud Free Trial ja Free Tier](https://docs.cloud.google.com/free/docs/free-cloud-features) (kaardi nõue lõigus „What to expect at Free Trial signup“).

<figure style="max-width:690px;margin:.8em auto" class="lx" markdown="0">
<svg viewBox="0 0 690 300" role="img" aria-label="Kontode ülesehitus: AWS organisatsioon ja konto, Azure tenant subscription ja resource group, Google organisatsioon kaust ja projekt" xmlns="http://www.w3.org/2000/svg">
<style>.lx svg{width:100%;height:auto;font-family:var(--md-text-font-family,sans-serif)}.lx .box{fill:var(--md-code-bg-color);stroke:var(--md-default-fg-color--lighter);stroke-width:1.2}.lx .hi{fill:var(--md-primary-fg-color);fill-opacity:.16;stroke:var(--md-primary-fg-color);stroke-width:1.5}.lx .ok{fill:#2e7d32;fill-opacity:.14;stroke:#2e7d32;stroke-width:1.3}.lx .bad{fill:#c62828;fill-opacity:.12;stroke:#c62828;stroke-width:1.3}.lx .t{fill:var(--md-default-fg-color);font-size:15px;font-weight:700}.lx .b{fill:var(--md-default-fg-color);font-size:14.5px;font-weight:600}.lx .s{fill:var(--md-default-fg-color--light);font-size:13px}.lx .c{fill:var(--md-default-fg-color);font-size:12.5px;font-family:var(--md-code-font-family,monospace)}.lx .w{fill:var(--md-accent-fg-color);font-size:13.5px;font-weight:700}.lx .a{stroke:var(--md-default-fg-color--light);stroke-width:1.5;fill:none}.lx .d{stroke-dasharray:4 3}.lx .h{fill:var(--md-default-fg-color--light)}</style>
<defs><marker id="lxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<text class="t" x="114" y="22" text-anchor="middle">AWS</text>
<rect class="box" x="10" y="36" width="208" height="44" rx="6"/><text class="b" x="114.0" y="63.0" text-anchor="middle">Organization</text>
<rect class="box" x="10" y="98" width="208" height="44" rx="6"/><text class="b" x="114.0" y="125.0" text-anchor="middle">Account</text>
<line class="a" x1="114" y1="80" x2="114" y2="96" marker-end="url(#lxa)"/>
<rect class="hi" x="10" y="160" width="208" height="44" rx="6"/><text class="b" x="114.0" y="187.0" text-anchor="middle">Ressursid: EC2, S3 …</text>
<line class="a" x1="114" y1="142" x2="114" y2="158" marker-end="url(#lxa)"/>
<text class="t" x="342" y="22" text-anchor="middle">Azure</text>
<rect class="box" x="238" y="36" width="208" height="44" rx="6"/><text class="b" x="342.0" y="63.0" text-anchor="middle">Tenant (Entra ID)</text>
<rect class="box" x="238" y="98" width="208" height="44" rx="6"/><text class="b" x="342.0" y="125.0" text-anchor="middle">Subscription</text>
<line class="a" x1="342" y1="80" x2="342" y2="96" marker-end="url(#lxa)"/>
<rect class="box" x="238" y="160" width="208" height="44" rx="6"/><text class="b" x="342.0" y="187.0" text-anchor="middle">Resource group</text>
<line class="a" x1="342" y1="142" x2="342" y2="158" marker-end="url(#lxa)"/>
<rect class="hi" x="238" y="222" width="208" height="44" rx="6"/><text class="b" x="342.0" y="249.0" text-anchor="middle">Ressursid: VM, Blob …</text>
<line class="a" x1="342" y1="204" x2="342" y2="220" marker-end="url(#lxa)"/>
<text class="t" x="570" y="22" text-anchor="middle">Google Cloud</text>
<rect class="box" x="466" y="36" width="208" height="44" rx="6"/><text class="b" x="570.0" y="63.0" text-anchor="middle">Organization</text>
<rect class="box" x="466" y="98" width="208" height="44" rx="6"/><text class="b" x="570.0" y="125.0" text-anchor="middle">Folder</text>
<line class="a" x1="570" y1="80" x2="570" y2="96" marker-end="url(#lxa)"/>
<rect class="box" x="466" y="160" width="208" height="44" rx="6"/><text class="b" x="570.0" y="187.0" text-anchor="middle">Project</text>
<line class="a" x1="570" y1="142" x2="570" y2="158" marker-end="url(#lxa)"/>
<rect class="hi" x="466" y="222" width="208" height="44" rx="6"/><text class="b" x="570.0" y="249.0" text-anchor="middle">Ressursid: VM, Storage …</text>
<line class="a" x1="570" y1="204" x2="570" y2="220" marker-end="url(#lxa)"/>
<text class="s" x="345" y="290" text-anchor="middle">Arve ja õigused kehtivad tasemel, kuhu need on seatud, ja kõigele selle all.</text>
</svg>
<figcaption>Joonis 1. Kontode ülesehitus kolmes pilves (Talvik, 2026).</figcaption>
</figure>

Arve ja õigused seotakse konto (AWS), subscription'i (Azure) või projektiga (Google Cloud). Dokumentatsioon: [AWS Organizations](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_introduction.html), [Azure resource hierarchy](https://learn.microsoft.com/azure/cloud-adoption-framework/ready/azure-setup-guide/organize-resources), [Google Cloud resource hierarchy](https://cloud.google.com/resource-manager/docs/cloud-platform-resource-hierarchy).

Kõigil kolmel on regioonid ja nende sees käideldavustsoonid. Eestile lähimad regioonid on Stockholm (AWS `eu-north-1`, Azure Sweden Central) ja Soome (Google `europe-north1`). Regioonide kaardid: [AWS](https://aws.amazon.com/about-aws/global-infrastructure/regions_az/), [Azure](https://datacenters.microsoft.com/), [Google Cloud](https://cloud.google.com/about/locations).

## Teenused kategooriate kaupa

Tavaline veebirakendus koosneb kõigis pilvedes samadest osadest. Erinevad ainult teenuste nimed.

<figure style="max-width:690px;margin:.8em auto" class="lx" markdown="0">
<svg viewBox="0 0 690 300" role="img" aria-label="Sama veebirakendus kolmes pilves: DNS, koormusjaotur, veebiserverid, failid ja andmebaas" xmlns="http://www.w3.org/2000/svg">
<style>.lx svg{width:100%;height:auto;font-family:var(--md-text-font-family,sans-serif)}.lx .box{fill:var(--md-code-bg-color);stroke:var(--md-default-fg-color--lighter);stroke-width:1.2}.lx .hi{fill:var(--md-primary-fg-color);fill-opacity:.16;stroke:var(--md-primary-fg-color);stroke-width:1.5}.lx .ok{fill:#2e7d32;fill-opacity:.14;stroke:#2e7d32;stroke-width:1.3}.lx .bad{fill:#c62828;fill-opacity:.12;stroke:#c62828;stroke-width:1.3}.lx .t{fill:var(--md-default-fg-color);font-size:15px;font-weight:700}.lx .b{fill:var(--md-default-fg-color);font-size:14.5px;font-weight:600}.lx .s{fill:var(--md-default-fg-color--light);font-size:13px}.lx .c{fill:var(--md-default-fg-color);font-size:12.5px;font-family:var(--md-code-font-family,monospace)}.lx .w{fill:var(--md-accent-fg-color);font-size:13.5px;font-weight:700}.lx .a{stroke:var(--md-default-fg-color--light);stroke-width:1.5;fill:none}.lx .d{stroke-dasharray:4 3}.lx .h{fill:var(--md-default-fg-color--light)}</style>
<defs><marker id="lxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<text class="t" x="70" y="22" text-anchor="middle"></text>
<text class="t" x="240" y="22" text-anchor="middle">AWS</text>
<text class="t" x="410" y="22" text-anchor="middle">Azure</text>
<text class="t" x="580" y="22" text-anchor="middle">Google Cloud</text>
<text class="b" x="70" y="62" text-anchor="middle">DNS</text>
<rect class="box" x="160" y="34" width="160" height="40" rx="6"/><text class="b" x="240.0" y="59.0" text-anchor="middle">Route 53</text>
<rect class="box" x="335" y="34" width="160" height="40" rx="6"/><text class="b" x="415.0" y="59.0" text-anchor="middle">Azure DNS</text>
<rect class="box" x="510" y="34" width="160" height="40" rx="6"/><text class="b" x="590.0" y="59.0" text-anchor="middle">Cloud DNS</text>
<text class="b" x="70" y="114" text-anchor="middle">Koormusjaotur</text>
<rect class="box" x="160" y="86" width="160" height="40" rx="6"/><text class="b" x="240.0" y="111.0" text-anchor="middle">ELB</text>
<rect class="box" x="335" y="86" width="160" height="40" rx="6"/><text class="b" x="415.0" y="111.0" text-anchor="middle">Load Balancer</text>
<rect class="box" x="510" y="86" width="160" height="40" rx="6"/><text class="b" x="590.0" y="111.0" text-anchor="middle">Cloud Load Bal.</text>
<line class="a" x1="240" y1="74" x2="240" y2="85" marker-end="url(#lxa)"/>
<line class="a" x1="415" y1="74" x2="415" y2="85" marker-end="url(#lxa)"/>
<line class="a" x1="590" y1="74" x2="590" y2="85" marker-end="url(#lxa)"/>
<text class="b" x="70" y="166" text-anchor="middle">Veebiserverid</text>
<rect class="hi" x="160" y="138" width="160" height="40" rx="6"/><text class="b" x="240.0" y="163.0" text-anchor="middle">EC2</text>
<rect class="hi" x="335" y="138" width="160" height="40" rx="6"/><text class="b" x="415.0" y="163.0" text-anchor="middle">Virtual Machines</text>
<rect class="hi" x="510" y="138" width="160" height="40" rx="6"/><text class="b" x="590.0" y="163.0" text-anchor="middle">Compute Engine</text>
<line class="a" x1="240" y1="126" x2="240" y2="137" marker-end="url(#lxa)"/>
<line class="a" x1="415" y1="126" x2="415" y2="137" marker-end="url(#lxa)"/>
<line class="a" x1="590" y1="126" x2="590" y2="137" marker-end="url(#lxa)"/>
<text class="b" x="70" y="218" text-anchor="middle">Failid</text>
<rect class="box" x="160" y="190" width="160" height="40" rx="6"/><text class="b" x="240.0" y="215.0" text-anchor="middle">S3</text>
<rect class="box" x="335" y="190" width="160" height="40" rx="6"/><text class="b" x="415.0" y="215.0" text-anchor="middle">Blob Storage</text>
<rect class="box" x="510" y="190" width="160" height="40" rx="6"/><text class="b" x="590.0" y="215.0" text-anchor="middle">Cloud Storage</text>
<line class="a" x1="240" y1="178" x2="240" y2="189" marker-end="url(#lxa)"/>
<line class="a" x1="415" y1="178" x2="415" y2="189" marker-end="url(#lxa)"/>
<line class="a" x1="590" y1="178" x2="590" y2="189" marker-end="url(#lxa)"/>
<text class="b" x="70" y="270" text-anchor="middle">Andmebaas</text>
<rect class="box" x="160" y="242" width="160" height="40" rx="6"/><text class="b" x="240.0" y="267.0" text-anchor="middle">RDS</text>
<rect class="box" x="335" y="242" width="160" height="40" rx="6"/><text class="b" x="415.0" y="267.0" text-anchor="middle">Azure SQL</text>
<rect class="box" x="510" y="242" width="160" height="40" rx="6"/><text class="b" x="590.0" y="267.0" text-anchor="middle">Cloud SQL</text>
<line class="a" x1="240" y1="230" x2="240" y2="241" marker-end="url(#lxa)"/>
<line class="a" x1="415" y1="230" x2="415" y2="241" marker-end="url(#lxa)"/>
<line class="a" x1="590" y1="230" x2="590" y2="241" marker-end="url(#lxa)"/>
</svg>
<figcaption>Joonis 2. Sama veebirakendus kolmes pilves (Talvik, 2026).</figcaption>
</figure>


??? note "Tabel 2. Arvutus"
    | Mida vajad | AWS | Azure | Google Cloud |
    |---|---|---|---|
    | Virtuaalmasin | EC2 | Virtual Machines | Compute Engine |
    | Kubernetes | EKS | AKS | GKE |
    | Konteiner ilma klastrita | ECS Fargate, App Runner | Container Apps | Cloud Run |
    | Funktsioon ilma serverita | Lambda | Functions | Cloud Run functions |
    | Rakenduse platvorm | Elastic Beanstalk | App Service | App Engine |
    | Lihtne virtuaalserver | Lightsail | | |

Relatsiooniline andmebaas ja NoSQL ei ole parem ja halvem variant. Relatsioonilises andmebaasis on tabelid, seosed ja SQL-päringud, sobib tellimuste ja maksete jaoks. Dokumendiandmebaasis on paindliku kujuga dokumendid, sobib kasutajaprofiilide ja seadete jaoks. Valik sõltub sellest, kuidas andmeid loetakse ja kirjutatakse.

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

??? note "Tabel 6. Sõnumid ja sündmused"
    | Mida vajad | AWS | Azure | Google Cloud |
    |---|---|---|---|
    | Sõnumijärjekord | SQS | Service Bus queues, Queue Storage | Pub/Sub |
    | Teade mitmele saajale (publish-subscribe) | SNS | Service Bus topics, Event Grid | Pub/Sub |
    | Sündmuste suunamine teenuste vahel | EventBridge | Event Grid | Eventarc |
    | Töövoog mitmest sammust | Step Functions | Logic Apps, Durable Functions | Workflows |

    Sõnumijärjekord laseb teenustel suhelda ilma, et üks peaks teist ootama. Tellimuse teenus paneb sõnumi järjekorda, makse ja e-kirja teenus töötlevad selle omal ajal. Enamik järjekordi toimetab sõnumi kohale vähemalt ühe korra, mõnikord kaks korda. Seepärast peab vastuvõtja olema idempotentne: sama sõnum teist korda ei tohi klienti teist korda maksma panna. Dokumentatsioon: [Amazon SQS](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html), [Azure Service Bus](https://learn.microsoft.com/azure/service-bus-messaging/service-bus-messaging-overview), [Google Pub/Sub](https://cloud.google.com/pubsub/docs/overview).

??? note "Tabel 7. Andmed ja analüüs"
    | Mida vajad | AWS | Azure | Google Cloud |
    |---|---|---|---|
    | Toorandmete hoidla (data lake) | S3 | Data Lake Storage | Cloud Storage |
    | ETL: andmete laadimine ja teisendus | Glue | Data Factory | Dataflow, Data Fusion |
    | Spark ja Hadoop | EMR | HDInsight, Azure Databricks | Dataproc |
    | Voogandmed reaalajas | Kinesis | Event Hubs | Pub/Sub |
    | SQL-päring otse failidele | Athena | Synapse serverless SQL | BigQuery |
    | Andmebaasi kolimine pilve | Database Migration Service | Azure Database Migration Service | Database Migration Service |

    Andmeinseneri töös on need teenused sama olulised kui virtuaalmasinad. Dokumentatsioon: [AWS analüütika](https://aws.amazon.com/big-data/datalakes-and-analytics/), [Azure analüütika](https://azure.microsoft.com/products/category/analytics), [Google Cloud andmeanalüüs](https://cloud.google.com/solutions/data-analytics-and-ai).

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
