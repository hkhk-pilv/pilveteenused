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
    | Valmis tehisaru teenused (pilt, kõne, tõlge, keelemudelid) | Rekognition, Transcribe, Translate, Bedrock | Azure AI services, Azure OpenAI | Vision AI, Speech-to-Text, Translation, Gemini |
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

## Hübriidpilv ja kasutajahaldus

Enamik ettevõtteid ei koli korraga pilve. Osa servereid jääb oma serveriruumi, osa läheb pilve ja kasutajad on mõlemas samad. Selles on Azure tugevam kui teised, sest paljudes ettevõtetes on juba Windowsi domeen ja **Active Directory** (AD), kus on kõik kasutajad, grupid ja arvutid.

**Microsoft Entra ID** (varem Azure Active Directory) on pilves töötav kasutajahaldus. Sellega logitakse sisse Microsoft 365-sse, Azure'i portaali ja paljudesse teistesse teenustesse. **Microsoft Entra Connect** sünkroniseerib serveriruumi AD kasutajad Entra ID-sse, nii et töötajal on üks kasutajanimi ja parool nii arvutis kui pilves ([Entra ID](https://learn.microsoft.com/entra/fundamentals/whatis), [Entra Connect](https://learn.microsoft.com/entra/identity/hybrid/connect/whatis-azure-ad-connect)). Entra ID kaudu saab sisse logida ka AWS-i ja Google Cloudi. Seda nimetatakse **ühekordseks sisselogimiseks** (single sign-on, SSO) ([SSO](https://learn.microsoft.com/entra/identity/enterprise-apps/what-is-single-sign-on)).

<figure style="max-width:690px;margin:.8em auto" class="lx" markdown="0">
<svg viewBox="0 0 690 275" role="img" aria-label="Ettevõtte Active Directory kasutajad sünkroniseeritakse Entra ID-sse, mille kaudu logitakse sisse Microsoft 365-sse, Azure'i, AWS-i ja Google Cloudi; serveriruum on pilvega ühendatud VPN-i või ExpressRoute'i kaudu" xmlns="http://www.w3.org/2000/svg">
<style>.lx svg{width:100%;height:auto;font-family:var(--md-text-font-family,sans-serif)}.lx .box{fill:var(--md-code-bg-color);stroke:var(--md-default-fg-color--lighter);stroke-width:1.2}.lx .hi{fill:var(--md-primary-fg-color);fill-opacity:.16;stroke:var(--md-primary-fg-color);stroke-width:1.5}.lx .ok{fill:#2e7d32;fill-opacity:.14;stroke:#2e7d32;stroke-width:1.3}.lx .bad{fill:#c62828;fill-opacity:.12;stroke:#c62828;stroke-width:1.3}.lx .t{fill:var(--md-default-fg-color);font-size:15px;font-weight:700}.lx .b{fill:var(--md-default-fg-color);font-size:14.5px;font-weight:600}.lx .s{fill:var(--md-default-fg-color--light);font-size:13px}.lx .c{fill:var(--md-default-fg-color);font-size:12.5px;font-family:var(--md-code-font-family,monospace)}.lx .w{fill:var(--md-accent-fg-color);font-size:13.5px;font-weight:700}.lx .a{stroke:var(--md-default-fg-color--light);stroke-width:1.5;fill:none}.lx .d{stroke-dasharray:4 3}.lx .h{fill:var(--md-default-fg-color--light)}</style>
<defs><marker id="lxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<rect class="box" x="10" y="10" width="220" height="230" rx="10"/>
<text class="t" x="24" y="32" text-anchor="start">Ettevõtte serveriruum</text>
<rect class="box" x="25" y="45" width="190" height="50" rx="6"/><text class="b" x="120.0" y="67.0" text-anchor="middle">Active Directory</text><text class="s" x="120.0" y="83.0" text-anchor="middle">kasutajad, grupid, paroolid</text>
<rect class="box" x="25" y="110" width="190" height="50" rx="6"/><text class="b" x="120.0" y="132.0" text-anchor="middle">Entra Connect</text><text class="s" x="120.0" y="148.0" text-anchor="middle">sünkroniseerib kasutajad</text>
<line class="a" x1="120" y1="95" x2="120" y2="108" marker-end="url(#lxa)"/>
<rect class="box" x="25" y="175" width="190" height="50" rx="6"/><text class="b" x="120.0" y="197.0" text-anchor="middle">Serverid</text><text class="s" x="120.0" y="213.0" text-anchor="middle">Azure Arc, SSM Agent</text>
<rect class="hi" x="290" y="95" width="170" height="60" rx="6"/><text class="b" x="375.0" y="122.0" text-anchor="middle">Microsoft Entra ID</text><text class="s" x="375.0" y="138.0" text-anchor="middle">pilve kasutajahaldus</text>
<line class="a" x1="215" y1="135" x2="288" y2="125" marker-end="url(#lxa)"/><text class="s" x="251.5" y="124.0" text-anchor="middle">sünkroon</text>
<rect class="ok" x="520" y="20" width="160" height="44" rx="6"/><text class="b" x="600.0" y="39.0" text-anchor="middle">Microsoft 365</text><text class="s" x="600.0" y="55.0" text-anchor="middle">e-post, Teams</text>
<rect class="ok" x="520" y="80" width="160" height="44" rx="6"/><text class="b" x="600.0" y="99.0" text-anchor="middle">Azure</text><text class="s" x="600.0" y="115.0" text-anchor="middle">portaal, VM-id</text>
<rect class="ok" x="520" y="140" width="160" height="44" rx="6"/><text class="b" x="600.0" y="159.0" text-anchor="middle">AWS, Google Cloud</text><text class="s" x="600.0" y="175.0" text-anchor="middle">SSO sisselogimine</text>
<line class="a" x1="460" y1="112" x2="518" y2="45" marker-end="url(#lxa)"/>
<line class="a" x1="460" y1="122" x2="518" y2="102" marker-end="url(#lxa)"/>
<line class="a" x1="460" y1="132" x2="518" y2="160" marker-end="url(#lxa)"/>
<rect class="box" x="290" y="190" width="170" height="44" rx="6"/><text class="b" x="375.0" y="209.0" text-anchor="middle">VPN või ExpressRoute</text><text class="s" x="375.0" y="225.0" text-anchor="middle">võrguühendus</text>
<line class="a" x1="230" y1="212" x2="288" y2="212" marker-end="url(#lxa)"/>
<text class="s" x="345" y="265" text-anchor="middle">Üks kasutajanimi ja parool kõikjal. Lahkunud töötaja blokeeritakse AD-s ja ligipääs kaob igalt poolt.</text>
</svg>
<figcaption>Joonis 3. Hübriidpilv ja ühine kasutajahaldus (Talvik, 2026).</figcaption>
</figure>


Kasutajate kõrval on töötajate arvutid ja telefonid. **Microsoft Intune** haldab seadmeid pilvest: paigaldab rakendusi ja uuendusi, nõuab ketta krüpteerimist ja ekraaniluku ning saab kadunud sülearvuti kustutada. Uus sülearvuti seadistub ise, kui töötaja logib esimest korda sisse oma Entra ID kontoga (Windows Autopilot). Entra ID kontrollib enne sisselogimist, kas seade vastab Intune'i reeglitele, ja nõuetele mittevastav seade ei pääse ettevõtte andmetele ligi. Intune asendab paljudes ettevõtetes serveriruumi rühmapoliitikad ja SCCM-i ([Intune](https://learn.microsoft.com/intune/intune-service/fundamentals/what-is-intune), [seadmehaldus](https://learn.microsoft.com/intune/intune-service/fundamentals/what-is-device-management)). AWS-il ja Google Cloudil sarnast teenust ei ole. Google'i vaste on Google Workspace'i seadmehaldus, mis on Workspace'i osa.

Teine pool on serverid. **Azure Arc** näitab serveriruumi ja teiste pilvede servereid Azure'i portaalis samamoodi nagu Azure'i masinaid: neile saab rakendada samu reegleid, paiku ja jälgimist ([Azure Arc](https://learn.microsoft.com/azure/azure-arc/overview)). **Azure Local** (varem Azure Stack HCI) on Microsofti tarkvara oma serveritele, mida hallatakse Azure'ist ([Azure Local](https://learn.microsoft.com/azure/azure-local/overview)). Võrgud ühendab **VPN Gateway** interneti kaudu või **ExpressRoute** eraldi liiniga ([VPN Gateway](https://learn.microsoft.com/azure/vpn-gateway/vpn-gateway-about-vpngateways), [ExpressRoute](https://learn.microsoft.com/azure/expressroute/expressroute-introduction)).

??? note "Tabel 8. Hübriidteenused kolmes pilves"
    | Mida vajad | AWS | Azure | Google Cloud |
    |---|---|---|---|
    | Pilve kasutajahaldus | IAM Identity Center | Microsoft Entra ID | Cloud Identity |
    | Serveriruumi AD kasutajad pilve | [AD Connector](https://docs.aws.amazon.com/directoryservice/latest/admin-guide/directory_ad_connector.html), Identity Center [välise IdP-ga](https://docs.aws.amazon.com/singlesignon/latest/userguide/manage-your-identity-source-idp.html) | Entra Connect | [Google Cloud Directory Sync](https://support.google.com/a/answer/106368) |
    | Hallatud AD pilves | AWS Managed Microsoft AD | Microsoft Entra Domain Services | Managed Service for Microsoft AD |
    | Serveriruumi serverid pilve halduses | [Systems Manager hübriidaktiveerimine](https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-hybrid-multicloud.html) | Azure Arc | [GKE Enterprise](https://docs.cloud.google.com/kubernetes-engine/enterprise/docs) |
    | Töötajate seadmete haldus | sarnast teenust pole | Microsoft Intune | Google Workspace'i seadmehaldus |
    | Pilve riistvara oma serveriruumis | [AWS Outposts](https://docs.aws.amazon.com/outposts/latest/userguide/what-is-outposts.html) | Azure Local | Google Distributed Cloud |
    | Võrguühendus interneti kaudu | Site-to-Site VPN | VPN Gateway | Cloud VPN |
    | Eraldi liin | Direct Connect | ExpressRoute | [Cloud Interconnect](https://cloud.google.com/network-connectivity/docs/interconnect/concepts/overview) |

Kui ettevõttes on juba Windowsi domeen ja Microsoft 365, on Entra ID olemas ja Azure on sageli esimene pilv. AWS-i ja Google Cloudi ei pea selleks vältima, sest kasutajad tulevad sinna samast Entra ID-st SSO kaudu.

??? question "Olukord: töötaja lahkub"
    Ettevõttes on AD, Microsoft 365, Azure ja AWS. Töötaja lahkub. Kus tuleb tema ligipääs ära võtta?

    ??? success "Vastus"
        Kui AD on Entra ID-ga sünkroniseeritud ja AWS-i sisselogimine käib Entra ID kaudu, piisab kasutaja blokeerimisest AD-s. Sünkroon viib muudatuse Entra ID-sse ja ligipääs kaob Microsoft 365-st, Azure'ist ja AWS-ist. Eraldi tuleb kontrollida kontosid, mis ei käi Entra ID kaudu, näiteks AWS-i IAM-kasutajaid pääsuvõtmetega.

## Pilve kõrval: Cloudflare ja servavõrgud

Kolme suure kõrval on veebi jaoks oluline veel üks teenuste liik: **servavõrk** (edge network). See on sadade linnade andmekeskustest koosnev võrk, mis on kasutaja ja sinu serveri vahel. Tuntuim sõltumatu pakkuja on **Cloudflare**, suurte pilvede omad on AWS CloudFront, Azure Front Door ja Google Cloud CDN.

Servavõrk teeb kolme asja. **Sisuedastusvõrk** (CDN) hoiab lehe pilte, faile ja lehti vahemälus kasutaja lähedal, nii et leht avaneb kiiresti ka Tokyos, kuigi server on Stockholmis. **Kaitse** peatab ummistusrünnaku (DDoS) ja veebirakenduse tulemüür (WAF) pahatahtlikud päringud enne, kui need serverini jõuavad. **DNS** annab domeeninime järgi aadressi, Cloudflare'i avalik DNS-server on `1.1.1.1` ([Cloudflare'i dokumentatsioon](https://developers.cloudflare.com/fundamentals/), [WAF](https://developers.cloudflare.com/waf/), [CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html)).

<figure style="max-width:690px;margin:.8em auto" class="lx" markdown="0">
<svg viewBox="0 0 690 295" role="img" aria-label="Kasutajad Tallinnas ja Tokyos saavad lehe lähimast servast vahemälust; rünnak peatatakse servas; päritolu server AWS-is saab ainult päringud, mida vahemälus pole" xmlns="http://www.w3.org/2000/svg">
<style>.lx svg{width:100%;height:auto;font-family:var(--md-text-font-family,sans-serif)}.lx .box{fill:var(--md-code-bg-color);stroke:var(--md-default-fg-color--lighter);stroke-width:1.2}.lx .hi{fill:var(--md-primary-fg-color);fill-opacity:.16;stroke:var(--md-primary-fg-color);stroke-width:1.5}.lx .ok{fill:#2e7d32;fill-opacity:.14;stroke:#2e7d32;stroke-width:1.3}.lx .bad{fill:#c62828;fill-opacity:.12;stroke:#c62828;stroke-width:1.3}.lx .t{fill:var(--md-default-fg-color);font-size:15px;font-weight:700}.lx .b{fill:var(--md-default-fg-color);font-size:14.5px;font-weight:600}.lx .s{fill:var(--md-default-fg-color--light);font-size:13px}.lx .c{fill:var(--md-default-fg-color);font-size:12.5px;font-family:var(--md-code-font-family,monospace)}.lx .w{fill:var(--md-accent-fg-color);font-size:13.5px;font-weight:700}.lx .a{stroke:var(--md-default-fg-color--light);stroke-width:1.5;fill:none}.lx .d{stroke-dasharray:4 3}.lx .h{fill:var(--md-default-fg-color--light)}</style>
<defs><marker id="lxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<g transform="translate(20,20) scale(1)" stroke="var(--md-default-fg-color)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="4"/><circle cx="28" cy="13" r="4"/><circle cx="20" cy="11" r="4.5"/><path d="M4 32 c0-8 16-8 16 0 M20 32 c0-8 16-8 16 0 M11 30 c0-9 18-9 18 0"/></g>
<text class="s" x="40" y="76" text-anchor="middle">Tallinn</text>
<g transform="translate(20,110) scale(1)" stroke="var(--md-default-fg-color)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="4"/><circle cx="28" cy="13" r="4"/><circle cx="20" cy="11" r="4.5"/><path d="M4 32 c0-8 16-8 16 0 M20 32 c0-8 16-8 16 0 M11 30 c0-9 18-9 18 0"/></g>
<text class="s" x="40" y="166" text-anchor="middle">Tokyo</text>
<g transform="translate(20,200) scale(1)" stroke="#c62828" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M23 4 l-12 18 h9 l-3 14 l12-18 h-9z"/></g>
<text class="s" x="40" y="256" text-anchor="middle">rünnak</text>
<rect class="hi" x="150" y="25" width="150" height="50" rx="6"/><text class="b" x="225.0" y="47.0" text-anchor="middle">Serv Helsingis</text><text class="s" x="225.0" y="63.0" text-anchor="middle">vahemälu</text>
<rect class="hi" x="150" y="115" width="150" height="50" rx="6"/><text class="b" x="225.0" y="137.0" text-anchor="middle">Serv Tokyos</text><text class="s" x="225.0" y="153.0" text-anchor="middle">vahemälu</text>
<rect class="bad" x="150" y="205" width="150" height="50" rx="6"/><text class="b" x="225.0" y="227.0" text-anchor="middle">Serv</text><text class="s" x="225.0" y="243.0" text-anchor="middle">DDoS ja WAF peatavad</text>
<line class="a" x1="62" y1="45" x2="148" y2="50" marker-end="url(#lxa)"/>
<line class="a" x1="62" y1="135" x2="148" y2="140" marker-end="url(#lxa)"/>
<line class="a" x1="62" y1="225" x2="148" y2="230" marker-end="url(#lxa)"/>
<rect class="box" x="140" y="10" width="170" height="255" rx="10" style="fill:none;stroke-dasharray:5 4"/>
<text class="s" x="225" y="285" text-anchor="middle">Cloudflare, CloudFront, Front Door</text>
<line class="a" x1="300" y1="50" x2="478" y2="120" marker-end="url(#lxa)"/>
<line class="a" x1="300" y1="140" x2="478" y2="140" marker-end="url(#lxa)"/>
<text class="s" x="390" y="112" text-anchor="middle">ainult see, mida</text>
<text class="s" x="390" y="128" text-anchor="middle">vahemälus pole</text>
<g transform="translate(480,105) scale(1)" stroke="var(--md-default-fg-color)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="6" width="24" height="8" rx="1"/><rect x="8" y="16" width="24" height="8" rx="1"/><rect x="8" y="26" width="24" height="8" rx="1"/><path d="M12 10 h2 M12 20 h2 M12 30 h2"/></g>
<rect class="ok" x="530" y="100" width="150" height="70" rx="6"/><text class="b" x="605.0" y="132.0" text-anchor="middle">Päritolu</text><text class="s" x="605.0" y="148.0" text-anchor="middle">veeb-1 AWS-is</text>
<text class="s" x="580" y="210" text-anchor="middle">Päritolu aadressi kasutajad ei näe.</text>
<text class="s" x="580" y="226" text-anchor="middle">Rünnak jõuab ainult servani.</text>
</svg>
<figcaption>Joonis 4. Servavõrk kasutaja ja serveri vahel (Talvik, 2026).</figcaption>
</figure>

Cloudflare pakub ka arendajale teenuseid: **Workers** on serverita funktsioonid, mis töötavad servas kasutaja lähedal, ja **R2** on S3-ga ühilduv objektisalvestus, kus andmete väljaviimise eest ei maksa ([Workers](https://developers.cloudflare.com/workers/), [R2](https://developers.cloudflare.com/r2/)). Tasuta plaan sobib väikesele veebilehele, seepärast kasutavad Cloudflare'i paljud Eesti ettevõtted ja koolid oma lehe ees ka siis, kui server on mujal.

??? note "Tabel 9. Servavõrgu teenused"
    | Mida vajad | Cloudflare | AWS | Azure | Google Cloud |
    |---|---|---|---|---|
    | Sisuedastusvõrk | CDN | CloudFront | Front Door | Cloud CDN |
    | DNS | Cloudflare DNS | Route 53 | Azure DNS | Cloud DNS |
    | Ummistusrünnaku kaitse | DDoS Protection | Shield | DDoS Protection | Cloud Armor |
    | Veebirakenduse tulemüür | WAF | AWS WAF | Front Door WAF | Cloud Armor |
    | Funktsioon kasutaja lähedal | Workers | Lambda@Edge, CloudFront Functions | Front Door Rules | Cloud CDN edge |
    | Objektisalvestus | R2 | S3 | Blob Storage | Cloud Storage |

??? question "Kontrolli ennast"
    Ettevõtte veebileht on Stockholmi regioonis. Pärast reklaamikampaaniat tuleb külastajaid kogu maailmast ja server jääb aeglaseks. Mida aitaks servavõrk ja mida mitte?

    ??? success "Vastus"
        Servavõrk teenindab pildid, failid ja muutumatud lehed vahemälust ning server saab palju vähem päringuid. Sisselogimine, ostukorv ja muud iga kasutaja jaoks erinevad päringud lähevad ikka serverisse. Nende jaoks on vaja rohkem servereid või paremat andmebaasi.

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
