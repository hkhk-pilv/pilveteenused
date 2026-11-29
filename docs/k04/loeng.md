---
tags:
  - Azure
  - Entra ID
  - Hübriidpilv
---

# Loeng: Azure

K1–K3 ehitasid veebirakenduse AWS-is. Täna ehitad sama rakenduse Microsoft Azure'is ja võrdled. Põhimõtted on samad: masin, võrk, tulemüür, salvestus, andmebaas ja õigused. Erinevad nimed, ülesehitus ja see, kuidas Azure on seotud ettevõtte Windowsi domeeni ja Microsoft 365-ga.

??? abstract "Õpiväljundid"
    Pärast loengut ja praktikumi oskad:

    - selgitada Azure'i tenanti, tellimuse ja ressursirühma rolli ning võrrelda neid AWS-i kontoga;
    - nimetada Azure'i põhiteenused ja nende vasted AWS-is;
    - luua Azure'is virtuaalvõrgu, turvareeglid ja veebiserveri ning kustutada need ressursirühmaga;
    - võrrelda IaaS-i (virtuaalmasin) ja PaaS-i (App Service) lahendust;
    - selgitada, kuidas Active Directory, Entra ID, Intune ja Azure Arc ühendavad serveriruumi ja pilve.

## 1. Microsofti kaks pilve

Kui ettevõttes öeldakse „meil on Microsofti pilv“, võib see tähendada kaht eri asja. Need on erinevad tooted, aga kasutavad samu kasutajaid.

**Microsoft 365** on töökoha teenused: e-post ja kalender (Exchange, Outlook), Teams, failid (SharePoint, OneDrive), Office'i rakendused, seadmete haldus (Intune), viiruse- ja ohutõrje (Defender) ning töövood ja aruanded (Power Automate, Power Apps, Power BI). See on SaaS: valmis teenus, mille eest makstakse litsentsi kasutaja kohta kuus. Süsteemiadministraator seadistab kasutajad, reeglid ja seadmed, servereid ta ei halda ([Microsoft 365](https://learn.microsoft.com/microsoft-365/enterprise/microsoft-365-overview), [Power Platform](https://learn.microsoft.com/power-platform/)).

**Azure** on pilveplatvorm, kus ehitatakse oma süsteeme: virtuaalmasinad, võrgud, andmebaasid (SQL Database, PostgreSQL, MySQL, Cosmos DB), konteinerid, salvestus ja arendusvahendid (Azure DevOps, GitHub, Bicep). See on IaaS ja PaaS, makstakse kasutuse järgi. Seda kursust puudutab peamiselt Azure ([Azure DevOps](https://learn.microsoft.com/azure/devops/user-guide/what-is-azure-devops), [PostgreSQL](https://learn.microsoft.com/azure/postgresql/flexible-server/overview)).

<figure style="max-width:690px;margin:.8em auto" class="lx" markdown="0">
<svg viewBox="0 0 690 322" role="img" aria-label="Microsoft 365 töökoha teenused ja Azure pilveplatvorm kasutavad samu Entra ID kasutajaid" xmlns="http://www.w3.org/2000/svg">
<style>.lx svg{width:100%;height:auto;font-family:var(--md-text-font-family,sans-serif)}.lx .box{fill:var(--md-code-bg-color);stroke:var(--md-default-fg-color--lighter);stroke-width:1.2}.lx .hi{fill:var(--md-primary-fg-color);fill-opacity:.16;stroke:var(--md-primary-fg-color);stroke-width:1.5}.lx .ok{fill:#2e7d32;fill-opacity:.14;stroke:#2e7d32;stroke-width:1.3}.lx .bad{fill:#c62828;fill-opacity:.12;stroke:#c62828;stroke-width:1.3}.lx .t{fill:var(--md-default-fg-color);font-size:15px;font-weight:700}.lx .b{fill:var(--md-default-fg-color);font-size:14.5px;font-weight:600}.lx .s{fill:var(--md-default-fg-color--light);font-size:13px}.lx .c{fill:var(--md-default-fg-color);font-size:12.5px;font-family:var(--md-code-font-family,monospace)}.lx .w{fill:var(--md-accent-fg-color);font-size:13.5px;font-weight:700}.lx .a{stroke:var(--md-default-fg-color--light);stroke-width:1.5;fill:none}.lx .d{stroke-dasharray:4 3}.lx .h{fill:var(--md-default-fg-color--light)}</style>
<defs><marker id="lxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<rect class="box" x="10" y="10" width="325" height="250" rx="10"/>
<text class="t" x="172" y="32" text-anchor="middle">Microsoft 365 · töökoht</text>
<rect class="ok" x="25" y="45" width="145" height="44" rx="6"/><text class="b" x="97.5" y="64.0" text-anchor="middle">Exchange, Outlook</text><text class="s" x="97.5" y="80.0" text-anchor="middle">e-post, kalender</text>
<rect class="ok" x="180" y="45" width="145" height="44" rx="6"/><text class="b" x="252.5" y="64.0" text-anchor="middle">Teams, SharePoint</text><text class="s" x="252.5" y="80.0" text-anchor="middle">suhtlus, failid</text>
<rect class="ok" x="25" y="99" width="145" height="44" rx="6"/><text class="b" x="97.5" y="118.0" text-anchor="middle">Intune</text><text class="s" x="97.5" y="134.0" text-anchor="middle">seadmete haldus</text>
<rect class="ok" x="180" y="99" width="145" height="44" rx="6"/><text class="b" x="252.5" y="118.0" text-anchor="middle">Defender</text><text class="s" x="252.5" y="134.0" text-anchor="middle">viirused, ohud</text>
<rect class="ok" x="25" y="153" width="300" height="44" rx="6"/><text class="b" x="175.0" y="172.0" text-anchor="middle">Power Platform</text><text class="s" x="175.0" y="188.0" text-anchor="middle">Power Automate, Power Apps, Power BI</text>
<text class="s" x="172" y="225" text-anchor="middle">SaaS: kasutad valmis teenust,</text>
<text class="s" x="172" y="243" text-anchor="middle">litsents kasutaja kohta kuus</text>
<rect class="box" x="355" y="10" width="325" height="250" rx="10"/>
<text class="t" x="517" y="32" text-anchor="middle">Azure · pilveplatvorm</text>
<rect class="box" x="370" y="45" width="145" height="44" rx="6"/><text class="b" x="442.5" y="64.0" text-anchor="middle">Virtual Machines</text><text class="s" x="442.5" y="80.0" text-anchor="middle">VNet, NSG</text>
<rect class="box" x="525" y="45" width="145" height="44" rx="6"/><text class="b" x="597.5" y="64.0" text-anchor="middle">App Service</text><text class="s" x="597.5" y="80.0" text-anchor="middle">Functions, AKS</text>
<rect class="box" x="370" y="99" width="145" height="44" rx="6"/><text class="b" x="442.5" y="118.0" text-anchor="middle">Andmebaasid</text><text class="s" x="442.5" y="134.0" text-anchor="middle">SQL, PostgreSQL</text>
<rect class="box" x="525" y="99" width="145" height="44" rx="6"/><text class="b" x="597.5" y="118.0" text-anchor="middle">Storage</text><text class="s" x="597.5" y="134.0" text-anchor="middle">Blob, Files</text>
<rect class="box" x="370" y="153" width="300" height="44" rx="6"/><text class="b" x="520.0" y="172.0" text-anchor="middle">DevOps</text><text class="s" x="520.0" y="188.0" text-anchor="middle">Azure DevOps, GitHub, Bicep, Monitor</text>
<text class="s" x="517" y="225" text-anchor="middle">IaaS ja PaaS: ehitad ise,</text>
<text class="s" x="517" y="243" text-anchor="middle">maksad kasutuse järgi</text>
<rect class="hi" x="205" y="272" width="280" height="40" rx="6"/><text class="b" x="345.0" y="289.0" text-anchor="middle">Microsoft Entra ID</text><text class="s" x="345.0" y="305.0" text-anchor="middle">ühised kasutajad ja õigused</text>
<line class="a" x1="172" y1="262" x2="250" y2="272" marker-end="url(#lxa)"/>
<line class="a" x1="517" y1="262" x2="440" y2="272" marker-end="url(#lxa)"/>
</svg>
<figcaption>Joonis 1.1. Microsofti kaks pilve ja ühine Entra ID (Talvik, 2026).</figcaption>
</figure>

Mõlemat ühendab **Entra ID**. Sama kasutaja, kes loeb Outlookis kirju, logib sama kontoga Azure'i portaali ja saab seal ainult need õigused, mis talle on antud. Paljudes ettevõtetes algab Microsofti pilv Microsoft 365-st ja Azure lisandub hiljem, sest kasutajad ja litsentsid on juba olemas.

??? note "Tabel 1.1. Kumb pilv, kes haldab"
    | Ülesanne | Microsoft 365 | Azure | Tüüpiline roll |
    |---|---|---|---|
    | Uus töötaja: konto, e-post, litsents | jah | | IT-tugi, süsteemiadministraator |
    | Sülearvutite uuendused ja krüpteerimine | Intune | | süsteemiadministraator |
    | Ühiskaustad ja meeskonnad | SharePoint, Teams | | süsteemiadministraator |
    | Kinnitusega töövood kontoris | Power Automate | Logic Apps | IT, arendaja |
    | Ettevõtte veebirakendus | | App Service, VM | DevOps, pilveinsener |
    | Andmebaas rakendusele | | SQL Database, PostgreSQL | DevOps, andmebaasi administraator |
    | Serveriruumi serverid pilve haldusse | | Azure Arc | süsteemiadministraator |
    | Koodi ehitus ja tarne | | Azure DevOps, GitHub Actions | DevOps |

AWS-il ja Google Cloudil on sama jaotus. Google'i töökoha teenused on **Google Workspace** (Gmail, Drive, Meet) ja pilveplatvorm on Google Cloud. AWS-il töökoha teenuseid praktiliselt ei ole ja ettevõtted kasutavad AWS-i kõrval Microsoft 365 või Google Workspace'i.

??? question "Kontrolli ennast"
    Ettevõte ostis 20 Microsoft 365 Business Premium litsentsi. Kas neil on nüüd Azure'is virtuaalmasinad?

    ??? success "Vastus"
        Ei. Neil on e-post, Teams, Office, Intune ja Entra ID. Azure'i tellimus tehakse eraldi ja selle eest makstakse kasutuse järgi. Entra ID on aga juba olemas, nii et Azure'i tellimus kasutab samu kasutajaid.

## 2. Kuhu ressursid kuuluvad

Microsoft alustas pilvega 2010. aastal nime all Windows Azure. Praegu on Azure maailmas suuruselt teine pilvepakkuja ja eriti levinud ettevõtetes, kus on juba Windows Server, Active Directory ja Microsoft 365.

Azure'is on neli taset. **Tenant** on ettevõtte Entra ID kataloog, kus on kõik kasutajad. **Tellimus** (subscription) on arvelduse ja piirangute üksus, sarnaselt AWS-i kontoga. **Ressursirühm** (resource group) on kaust, kuhu pannakse ühe rakenduse kõik osad. Iga ressurss on täpselt ühes ressursirühmas ([Azure Resource Manager](https://learn.microsoft.com/azure/azure-resource-manager/management/overview)).

<figure style="max-width:690px;margin:.8em auto" class="lx" markdown="0">
<svg viewBox="0 0 690 345" role="img" aria-label="Azure tenant, halduskaust, tellimus, ressursirühm ja ressursid kõrvuti AWS-i organisatsiooni, OU, konto, siltide ja ressurssidega" xmlns="http://www.w3.org/2000/svg">
<style>.lx svg{width:100%;height:auto;font-family:var(--md-text-font-family,sans-serif)}.lx .box{fill:var(--md-code-bg-color);stroke:var(--md-default-fg-color--lighter);stroke-width:1.2}.lx .hi{fill:var(--md-primary-fg-color);fill-opacity:.16;stroke:var(--md-primary-fg-color);stroke-width:1.5}.lx .ok{fill:#2e7d32;fill-opacity:.14;stroke:#2e7d32;stroke-width:1.3}.lx .bad{fill:#c62828;fill-opacity:.12;stroke:#c62828;stroke-width:1.3}.lx .t{fill:var(--md-default-fg-color);font-size:15px;font-weight:700}.lx .b{fill:var(--md-default-fg-color);font-size:14.5px;font-weight:600}.lx .s{fill:var(--md-default-fg-color--light);font-size:13px}.lx .c{fill:var(--md-default-fg-color);font-size:12.5px;font-family:var(--md-code-font-family,monospace)}.lx .w{fill:var(--md-accent-fg-color);font-size:13.5px;font-weight:700}.lx .a{stroke:var(--md-default-fg-color--light);stroke-width:1.5;fill:none}.lx .d{stroke-dasharray:4 3}.lx .h{fill:var(--md-default-fg-color--light)}</style>
<defs><marker id="lxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<text class="t" x="170" y="22" text-anchor="middle">Azure</text>
<text class="t" x="520" y="22" text-anchor="middle">AWS</text>
<rect class="hi" x="60" y="35" width="220" height="44" rx="6"/><text class="b" x="170.0" y="54.0" text-anchor="middle">Entra ID tenant</text><text class="s" x="170.0" y="70.0" text-anchor="middle">kasutajad, ettevõte</text>
<line class="a" x1="170" y1="79" x2="170" y2="92" marker-end="url(#lxa)"/>
<rect class="box" x="60" y="94" width="220" height="44" rx="6"/><text class="b" x="170.0" y="113.0" text-anchor="middle">Halduskaust</text><text class="s" x="170.0" y="129.0" text-anchor="middle">management group</text>
<line class="a" x1="170" y1="138" x2="170" y2="151" marker-end="url(#lxa)"/>
<rect class="box" x="60" y="153" width="220" height="44" rx="6"/><text class="b" x="170.0" y="172.0" text-anchor="middle">Tellimus</text><text class="s" x="170.0" y="188.0" text-anchor="middle">subscription, arve</text>
<line class="a" x1="170" y1="197" x2="170" y2="210" marker-end="url(#lxa)"/>
<rect class="ok" x="60" y="212" width="220" height="44" rx="6"/><text class="b" x="170.0" y="231.0" text-anchor="middle">Ressursirühm</text><text class="s" x="170.0" y="247.0" text-anchor="middle">resource group</text>
<line class="a" x1="170" y1="256" x2="170" y2="269" marker-end="url(#lxa)"/>
<rect class="box" x="60" y="271" width="220" height="40" rx="6"/><text class="b" x="170.0" y="288.0" text-anchor="middle">Ressursid</text><text class="s" x="170.0" y="304.0" text-anchor="middle">VM, VNet, andmebaas</text>
<rect class="hi" x="410" y="35" width="220" height="44" rx="6"/><text class="b" x="520.0" y="54.0" text-anchor="middle">Organizations</text><text class="s" x="520.0" y="70.0" text-anchor="middle">IAM Identity Center</text>
<line class="a" x1="520" y1="79" x2="520" y2="92" marker-end="url(#lxa)"/>
<rect class="box" x="410" y="94" width="220" height="44" rx="6"/><text class="b" x="520.0" y="113.0" text-anchor="middle">Organisatsiooniüksus</text><text class="s" x="520.0" y="129.0" text-anchor="middle">OU</text>
<line class="a" x1="520" y1="138" x2="520" y2="151" marker-end="url(#lxa)"/>
<rect class="box" x="410" y="153" width="220" height="44" rx="6"/><text class="b" x="520.0" y="172.0" text-anchor="middle">Konto</text><text class="s" x="520.0" y="188.0" text-anchor="middle">account, arve</text>
<line class="a" x1="520" y1="197" x2="520" y2="210" marker-end="url(#lxa)"/>
<rect class="box" x="410" y="212" width="220" height="44" rx="6"/><text class="b" x="520.0" y="231.0" text-anchor="middle">Sildid</text><text class="s" x="520.0" y="247.0" text-anchor="middle">vastet pole</text>
<line class="a" x1="520" y1="256" x2="520" y2="269" marker-end="url(#lxa)"/>
<rect class="box" x="410" y="271" width="220" height="40" rx="6"/><text class="b" x="520.0" y="288.0" text-anchor="middle">Ressursid</text><text class="s" x="520.0" y="304.0" text-anchor="middle">EC2, VPC, RDS</text>
<text class="s" x="345" y="335" text-anchor="middle">Ressursirühm hoiab ühe rakenduse kõik osad koos: õigused, kulu ja kustutamine käivad korraga.</text>
</svg>
<figcaption>Joonis 2.1. Azure ja AWS: kuhu ressursid kuuluvad (Talvik, 2026).</figcaption>
</figure>

Ressursirühm on Azure'i tugevus. Õiguse saab anda ainult ühele rühmale, kulu näeb rühma kaupa ja rakenduse kustutamiseks kustutatakse rühm. AWS-is on sama tulemuse saamiseks vaja silte ja eraldi kontosid.

??? question "Kontrolli ennast"
    Õppijal peab olema õigus luua masinaid, aga ainult oma ressursse muuta. Kuidas seda Azure'is teha?

    ??? success "Vastus"
        Igale õppijale tehakse oma ressursirühm ja antakse sellele rühmale roll **Contributor**. Teiste rühmade ressursse ta ei näe ega muuda.

## 3. Põhiteenused ja vasted

Azure'is on üle 200 teenuse, aga süsteemiadministraatori igapäevatöö käib kümne ümber. Tabelis on need koos AWS-i vastetega, mida K1–K3 kasutasid. Täielik võrdlus kolme pakkuja kohta on lehel [Kolm pilve kõrvuti](../kolm-pilve.md).

??? note "Tabel 3.1. Azure'i põhiteenused"
    | Azure | Mida teeb | AWS-is | Dokumentatsioon |
    |---|---|---|---|
    | Virtual Machines | virtuaalmasin Linuxi või Windowsiga | EC2 | [VM](https://learn.microsoft.com/azure/virtual-machines/overview) |
    | Virtual Machine Scale Sets | samasugused masinad, arv muutub koormuse järgi | Auto Scaling group | [VMSS](https://learn.microsoft.com/azure/virtual-machine-scale-sets/overview) |
    | App Service | veebirakendus ilma masinat haldamata (PaaS) | Elastic Beanstalk | [App Service](https://learn.microsoft.com/azure/app-service/overview) |
    | Functions | kood käivitub sündmuse peale (serverita) | Lambda | [Functions](https://learn.microsoft.com/azure/azure-functions/functions-overview) |
    | Container Apps, Container Instances, AKS | konteinerid hallatud teenuses | ECS Fargate, EKS | [Container Apps](https://learn.microsoft.com/azure/container-apps/overview), [AKS](https://learn.microsoft.com/azure/aks/what-is-aks) |
    | Storage account: Blob, Files, Queues, Tables | objektid, võrguketas, järjekord, lihtne tabel | S3, EFS, SQS, DynamoDB | [Storage account](https://learn.microsoft.com/azure/storage/common/storage-account-overview) |
    | SQL Database | hallatud SQL Server | RDS | [SQL Database](https://learn.microsoft.com/azure/azure-sql/database/sql-database-paas-overview) |
    | Cosmos DB | NoSQL andmebaas mitmes regioonis | DynamoDB | [Cosmos DB](https://learn.microsoft.com/azure/cosmos-db/introduction) |
    | Virtual Network | privaatne võrk | VPC | [VNet](https://learn.microsoft.com/azure/virtual-network/virtual-networks-overview) |
    | Network Security Group | tulemüüri reeglid alamvõrgule või võrgukaardile | security group, võrgu ACL | [NSG](https://learn.microsoft.com/azure/virtual-network/network-security-groups-overview) |
    | Load Balancer, Application Gateway | koormusjaotur TCP ja HTTP tasemel | NLB, ALB | [Load Balancer](https://learn.microsoft.com/azure/load-balancer/load-balancer-overview), [Application Gateway](https://learn.microsoft.com/azure/application-gateway/overview) |
    | Key Vault | saladused, võtmed, sertifikaadid | Secrets Manager, KMS | [Key Vault](https://learn.microsoft.com/azure/key-vault/general/overview) |
    | Monitor | mõõdikud, logid, alarmid | CloudWatch | [Monitor](https://learn.microsoft.com/azure/azure-monitor/overview) |
    | Cost Management | kulu ja eelarve | Cost Explorer, Budgets | [Cost Management](https://learn.microsoft.com/azure/cost-management-billing/costs/overview-cost-management) |

Azure'is on üks erinevus, mis tuleb kohe meelde jätta: **salvestuskonto** (storage account). Blob, Files, Queues ja Tables ei ole eraldi teenused, vaid ühe salvestuskonto osad. Salvestuskonto nimi peab olema unikaalne kogu Azure'is, sest sellest tuleb aadress `https://<nimi>.blob.core.windows.net`.

Vanemates artiklites ja videotes on teenuste nimed teised. Azure Active Directory on nüüd **Entra ID**, Security Center on **Defender for Cloud**, Cognitive Services on **Azure AI services**. Teenus **Cloud Services** (web ja worker role) on kasutuselt kõrvaldatud ([Cloud Services](https://learn.microsoft.com/azure/cloud-services/cloud-services-choose-me)).

## 4. Veebiserver Azure'is

Sama veebiserver nagu K1-s koosneb Azure'is mitmest ressursist. Portaal loob need masina loomisel korraga ja paneb samasse ressursirühma.

<figure style="max-width:690px;margin:.8em auto" class="lx" markdown="0">
<svg viewBox="0 0 690 275" role="img" aria-label="Ressursirühmas rg-veeb on avalik IP, võrgu turvagrupp, virtuaalvõrk alamvõrguga, virtuaalmasin, ketas, võrgukaart ja hallatud identiteet" xmlns="http://www.w3.org/2000/svg">
<style>.lx svg{width:100%;height:auto;font-family:var(--md-text-font-family,sans-serif)}.lx .box{fill:var(--md-code-bg-color);stroke:var(--md-default-fg-color--lighter);stroke-width:1.2}.lx .hi{fill:var(--md-primary-fg-color);fill-opacity:.16;stroke:var(--md-primary-fg-color);stroke-width:1.5}.lx .ok{fill:#2e7d32;fill-opacity:.14;stroke:#2e7d32;stroke-width:1.3}.lx .bad{fill:#c62828;fill-opacity:.12;stroke:#c62828;stroke-width:1.3}.lx .t{fill:var(--md-default-fg-color);font-size:15px;font-weight:700}.lx .b{fill:var(--md-default-fg-color);font-size:14.5px;font-weight:600}.lx .s{fill:var(--md-default-fg-color--light);font-size:13px}.lx .c{fill:var(--md-default-fg-color);font-size:12.5px;font-family:var(--md-code-font-family,monospace)}.lx .w{fill:var(--md-accent-fg-color);font-size:13.5px;font-weight:700}.lx .a{stroke:var(--md-default-fg-color--light);stroke-width:1.5;fill:none}.lx .d{stroke-dasharray:4 3}.lx .h{fill:var(--md-default-fg-color--light)}</style>
<defs><marker id="lxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<rect class="box" x="10" y="10" width="670" height="230" rx="10"/>
<text class="t" x="28" y="32" text-anchor="start">Ressursirühm rg-veeb · Sweden Central</text>
<rect class="box" x="30" y="50" width="190" height="50" rx="6"/><text class="b" x="125.0" y="72.0" text-anchor="middle">Avalik IP</text><text class="s" x="125.0" y="88.0" text-anchor="middle">Standard</text>
<line class="a" x1="220" y1="75" x2="268" y2="75" marker-end="url(#lxa)"/>
<rect class="bad" x="270" y="50" width="170" height="50" rx="6"/><text class="b" x="355.0" y="72.0" text-anchor="middle">NSG nsg-veeb</text><text class="s" x="355.0" y="88.0" text-anchor="middle">sisse port 80</text>
<rect class="ok" x="260" y="115" width="400" height="110" rx="8" style="fill-opacity:.07"/>
<text class="s" x="275" y="135" text-anchor="start">VNet vnet-veeb 10.0.0.0/16 · alamvõrk 10.0.1.0/24</text>
<rect class="ok" x="280" y="150" width="170" height="60" rx="6"/><text class="b" x="365.0" y="177.0" text-anchor="middle">VM vm-veeb</text><text class="s" x="365.0" y="193.0" text-anchor="middle">Ubuntu, custom data</text>
<rect class="box" x="470" y="150" width="170" height="60" rx="6"/><text class="b" x="555.0" y="177.0" text-anchor="middle">Hallatud identiteet</text><text class="s" x="555.0" y="193.0" text-anchor="middle">õigused ilma võtmeta</text>
<line class="a" x1="355" y1="100" x2="355" y2="148" marker-end="url(#lxa)"/>
<line class="a" x1="450" y1="180" x2="468" y2="180" marker-end="url(#lxa)"/>
<rect class="box" x="30" y="150" width="190" height="60" rx="6"/><text class="b" x="125.0" y="177.0" text-anchor="middle">Ketas ja võrgukaart</text><text class="s" x="125.0" y="193.0" text-anchor="middle">eraldi ressursid</text>
<line class="a" x1="220" y1="180" x2="278" y2="180" marker-end="url(#lxa)"/>
<text class="c" x="345" y="262" text-anchor="middle">az group delete --name rg-veeb kustutab kõik ühe käsuga.</text>
</svg>
<figcaption>Joonis 4.1. Veebiserver Azure'is (Talvik, 2026).</figcaption>
</figure>

??? note "Tabel 4.1. Sama veebiserver AWS-is ja Azure'is"
    | Osa | AWS | Azure |
    |---|---|---|
    | Kuhu kuulub | konto, regioon | tellimus, ressursirühm, regioon |
    | Võrk | vaikimisi VPC on olemas | VNet luuakse masinaga koos |
    | Tulemüür | security group masinal | NSG alamvõrgul või võrgukaardil |
    | Käivitusskript | user data | custom data (cloud-init) |
    | Masina õigused | IAM-roll instance profile kaudu | hallatud identiteet ja RBAC-roll |
    | Sisselogimine ilma avatud pordita | Session Manager | Bastion, Entra ID sisselogimine, Run Command |
    | Käsurida brauseris | CloudShell, `aws` | Cloud Shell, `az` |
    | Kõige kustutamine | iga ressurss eraldi | `az group delete` |

NSG reeglitel on järjekorranumber: väiksema numbriga reeglit kontrollitakse enne ([NSG](https://learn.microsoft.com/azure/virtual-network/network-security-groups-overview)). AWS-i security group'is järjekorda ei ole, sest seal on ainult lubavad reeglid. Masina õigused annab **hallatud identiteet** (managed identity): Azure loob masinale identiteedi Entra ID-s ja annab sellele rolli, võtmeid koodi panna ei ole vaja ([hallatud identiteet](https://learn.microsoft.com/entra/identity/managed-identities-azure-resources/overview), [RBAC](https://learn.microsoft.com/azure/role-based-access-control/overview)).

<figure style="max-width:690px;margin:.8em auto" class="lx" markdown="0">
<svg viewBox="0 0 690 242" role="img" aria-label="NSG reeglid järjekorranumbriga: päring pordile 22 jõuab reeglini 200, mis keelab, ja reeglit 300 ei kontrollita" xmlns="http://www.w3.org/2000/svg">
<style>.lx svg{width:100%;height:auto;font-family:var(--md-text-font-family,sans-serif)}.lx .box{fill:var(--md-code-bg-color);stroke:var(--md-default-fg-color--lighter);stroke-width:1.2}.lx .hi{fill:var(--md-primary-fg-color);fill-opacity:.16;stroke:var(--md-primary-fg-color);stroke-width:1.5}.lx .ok{fill:#2e7d32;fill-opacity:.14;stroke:#2e7d32;stroke-width:1.3}.lx .bad{fill:#c62828;fill-opacity:.12;stroke:#c62828;stroke-width:1.3}.lx .t{fill:var(--md-default-fg-color);font-size:15px;font-weight:700}.lx .b{fill:var(--md-default-fg-color);font-size:14.5px;font-weight:600}.lx .s{fill:var(--md-default-fg-color--light);font-size:13px}.lx .c{fill:var(--md-default-fg-color);font-size:12.5px;font-family:var(--md-code-font-family,monospace)}.lx .w{fill:var(--md-accent-fg-color);font-size:13.5px;font-weight:700}.lx .a{stroke:var(--md-default-fg-color--light);stroke-width:1.5;fill:none}.lx .d{stroke-dasharray:4 3}.lx .h{fill:var(--md-default-fg-color--light)}</style>
<defs><marker id="lxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<rect class="box" x="10" y="60" width="130" height="50" rx="6"/><text class="b" x="75.0" y="82.0" text-anchor="middle">Päring</text><text class="s" x="75.0" y="98.0" text-anchor="middle">port 22, internetist</text>
<line class="a" x1="140" y1="85" x2="178" y2="85" marker-end="url(#lxa)"/>
<rect class="ok" x="180" y="20" width="300" height="40" rx="6"/><text class="b" x="330.0" y="37.0" text-anchor="middle">100 · luba 80 · Any</text><text class="s" x="330.0" y="53.0" text-anchor="middle">ei sobi, edasi</text>
<rect class="bad" x="180" y="70" width="300" height="40" rx="6"/><text class="b" x="330.0" y="87.0" text-anchor="middle">200 · keela 22 · Internet</text><text class="s" x="330.0" y="103.0" text-anchor="middle">sobib → keelatud</text>
<rect class="box" x="180" y="120" width="300" height="40" rx="6"/><text class="b" x="330.0" y="137.0" text-anchor="middle">300 · luba 22 · Any</text><text class="s" x="330.0" y="153.0" text-anchor="middle">ei jõuta</text>
<rect class="box" x="180" y="170" width="300" height="40" rx="6"/><text class="b" x="330.0" y="187.0" text-anchor="middle">65500 · keela kõik</text><text class="s" x="330.0" y="203.0" text-anchor="middle">vaikimisi reegel</text>
<line class="a" x1="490" y1="90" x2="538" y2="90" marker-end="url(#lxa)"/>
<rect class="bad" x="540" y="65" width="140" height="50" rx="6"/><text class="b" x="610.0" y="87.0" text-anchor="middle">Keelatud</text><text class="s" x="610.0" y="103.0" text-anchor="middle">esimene sobiv reegel</text>
<text class="s" x="345" y="232" text-anchor="middle">Reegleid kontrollitakse väiksemast numbrist suuremani, esimene sobiv otsustab.</text>
</svg>
<figcaption>Joonis 4.2. NSG reeglite järjekord (Talvik, 2026).</figcaption>
</figure>

??? question "Kontrolli ennast"
    Kustutad portaalis virtuaalmasina. Mis jääb ressursirühma alles ja maksab edasi?

    ??? success "Vastus"
        Vaikimisi jäävad alles ketas, avalik IP, võrgukaart, NSG ja VNet. Ketas ja Standard avalik IP maksavad edasi. Seepärast kustutatakse Azure'is tavaliselt terve ressursirühm.

## 5. IaaS ja PaaS Azure'is

Virtuaalmasina puhul haldad ise operatsioonisüsteemi, paiku, veebiserverit ja tulemüüri. **App Service**'is annad ainult koodi või konteineri. Azure hoolitseb serverite, paikade, HTTPS-i ja skaleerimise eest ([App Service](https://learn.microsoft.com/azure/app-service/overview)). Teenusplaan (App Service plan) määrab, mitu ja kui suurt masinat taustal töötab, aga neid masinaid sa ei näe.

<figure style="max-width:690px;margin:.8em auto" class="lx" markdown="0">
<svg viewBox="0 0 690 265" role="img" aria-label="Virtuaalmasina puhul haldad koodi, käituskeskkonda, veebiserverit ja operatsioonisüsteemi ise, App Service puhul ainult koodi" xmlns="http://www.w3.org/2000/svg">
<style>.lx svg{width:100%;height:auto;font-family:var(--md-text-font-family,sans-serif)}.lx .box{fill:var(--md-code-bg-color);stroke:var(--md-default-fg-color--lighter);stroke-width:1.2}.lx .hi{fill:var(--md-primary-fg-color);fill-opacity:.16;stroke:var(--md-primary-fg-color);stroke-width:1.5}.lx .ok{fill:#2e7d32;fill-opacity:.14;stroke:#2e7d32;stroke-width:1.3}.lx .bad{fill:#c62828;fill-opacity:.12;stroke:#c62828;stroke-width:1.3}.lx .t{fill:var(--md-default-fg-color);font-size:15px;font-weight:700}.lx .b{fill:var(--md-default-fg-color);font-size:14.5px;font-weight:600}.lx .s{fill:var(--md-default-fg-color--light);font-size:13px}.lx .c{fill:var(--md-default-fg-color);font-size:12.5px;font-family:var(--md-code-font-family,monospace)}.lx .w{fill:var(--md-accent-fg-color);font-size:13.5px;font-weight:700}.lx .a{stroke:var(--md-default-fg-color--light);stroke-width:1.5;fill:none}.lx .d{stroke-dasharray:4 3}.lx .h{fill:var(--md-default-fg-color--light)}</style>
<defs><marker id="lxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<text class="t" x="240" y="22" text-anchor="middle">Virtual Machine</text>
<text class="t" x="520" y="22" text-anchor="middle">App Service</text>
<text class="s" x="85" y="60" text-anchor="middle">Rakenduse kood</text>
<rect class="hi" x="170" y="35" width="140" height="34" rx="6"/><text class="b" x="240.0" y="57.0" text-anchor="middle">sina</text>
<rect class="hi" x="450" y="35" width="140" height="34" rx="6"/><text class="b" x="520.0" y="57.0" text-anchor="middle">sina</text>
<text class="s" x="85" y="102" text-anchor="middle">Käituskeskkond</text>
<rect class="hi" x="170" y="77" width="140" height="34" rx="6"/><text class="b" x="240.0" y="99.0" text-anchor="middle">sina</text>
<rect class="ok" x="450" y="77" width="140" height="34" rx="6"/><text class="b" x="520.0" y="99.0" text-anchor="middle">Microsoft</text>
<text class="s" x="85" y="144" text-anchor="middle">Veebiserver, HTTPS</text>
<rect class="hi" x="170" y="119" width="140" height="34" rx="6"/><text class="b" x="240.0" y="141.0" text-anchor="middle">sina</text>
<rect class="ok" x="450" y="119" width="140" height="34" rx="6"/><text class="b" x="520.0" y="141.0" text-anchor="middle">Microsoft</text>
<text class="s" x="85" y="186" text-anchor="middle">Operatsioonisüsteem</text>
<rect class="hi" x="170" y="161" width="140" height="34" rx="6"/><text class="b" x="240.0" y="183.0" text-anchor="middle">sina</text>
<rect class="ok" x="450" y="161" width="140" height="34" rx="6"/><text class="b" x="520.0" y="183.0" text-anchor="middle">Microsoft</text>
<text class="s" x="85" y="228" text-anchor="middle">Masin, võrk, ketas</text>
<rect class="hi" x="170" y="203" width="140" height="34" rx="6"/><text class="b" x="240.0" y="225.0" text-anchor="middle">sina</text>
<rect class="ok" x="450" y="203" width="140" height="34" rx="6"/><text class="b" x="520.0" y="225.0" text-anchor="middle">Microsoft</text>
<text class="s" x="345" y="255" text-anchor="middle">Mida vähem haldad, seda vähem saad muuta.</text>
</svg>
<figcaption>Joonis 5.1. Kes mida haldab: VM ja App Service (Talvik, 2026).</figcaption>
</figure>

??? question "Olukord: väike ettevõtte veebileht"
    Ettevõttel on PHP-s kirjutatud koduleht. IT-s on üks inimene, kes ei taha servereid paigata. Kas valida virtuaalmasin või App Service?

    ??? success "Vastus"
        App Service. Operatsioonisüsteemi ja veebiserveri paigad teeb Microsoft, HTTPS-sertifikaadi saab tasuta ja tagasipööramine eelmisele versioonile on üks nupp. Virtuaalmasin on vaja siis, kui rakendus vajab tarkvara või seadistust, mida App Service ei luba.

## 6. Hübriidpilv ja kasutajad

Azure'i suurim eelis on seos Microsoft 365-ga ja serveriruumi Windowsi keskkonnaga. Serveriruumi **Active Directory** kasutajad sünkroniseeritakse **Entra Connect**'iga **Entra ID**-sse. Töötaja logib sama parooliga sisse oma arvutisse, Microsoft 365-sse, Azure'i portaali ja ühekordse sisselogimisega ka AWS-i.

**Intune** haldab töötajate sülearvuteid ja telefone pilvest: paigaldab rakendused ja uuendused, nõuab krüpteerimist ja kustutab kadunud seadme. **Azure Arc** toob serveriruumi ja teiste pilvede serverid Azure'i portaali, kus neile kehtivad samad reeglid ja jälgimine. Serveriruum ühendatakse Azure'iga **VPN Gateway** või **ExpressRoute**'i kaudu.

<figure style="max-width:690px;margin:.8em auto" class="lx" markdown="0">
<svg viewBox="0 0 690 235" role="img" aria-label="Uus sülearvuti registreerub töötaja Entra ID kontoga Intune'is, saab rakendused ja reeglid ning pääseb andmetele ligi ainult siis, kui vastab reeglitele" xmlns="http://www.w3.org/2000/svg">
<style>.lx svg{width:100%;height:auto;font-family:var(--md-text-font-family,sans-serif)}.lx .box{fill:var(--md-code-bg-color);stroke:var(--md-default-fg-color--lighter);stroke-width:1.2}.lx .hi{fill:var(--md-primary-fg-color);fill-opacity:.16;stroke:var(--md-primary-fg-color);stroke-width:1.5}.lx .ok{fill:#2e7d32;fill-opacity:.14;stroke:#2e7d32;stroke-width:1.3}.lx .bad{fill:#c62828;fill-opacity:.12;stroke:#c62828;stroke-width:1.3}.lx .t{fill:var(--md-default-fg-color);font-size:15px;font-weight:700}.lx .b{fill:var(--md-default-fg-color);font-size:14.5px;font-weight:600}.lx .s{fill:var(--md-default-fg-color--light);font-size:13px}.lx .c{fill:var(--md-default-fg-color);font-size:12.5px;font-family:var(--md-code-font-family,monospace)}.lx .w{fill:var(--md-accent-fg-color);font-size:13.5px;font-weight:700}.lx .a{stroke:var(--md-default-fg-color--light);stroke-width:1.5;fill:none}.lx .d{stroke-dasharray:4 3}.lx .h{fill:var(--md-default-fg-color--light)}</style>
<defs><marker id="lxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<rect class="box" x="10" y="50" width="120" height="56" rx="6"/><text class="b" x="70.0" y="75.0" text-anchor="middle">Uus sülearvuti</text><text class="s" x="70.0" y="91.0" text-anchor="middle">karbist</text>
<line class="a" x1="130" y1="78" x2="168" y2="78" marker-end="url(#lxa)"/><text class="s" x="149.0" y="72.0" text-anchor="middle">1</text>
<rect class="hi" x="170" y="50" width="130" height="56" rx="6"/><text class="b" x="235.0" y="75.0" text-anchor="middle">Entra ID</text><text class="s" x="235.0" y="91.0" text-anchor="middle">töötaja konto</text>
<line class="a" x1="300" y1="78" x2="338" y2="78" marker-end="url(#lxa)"/><text class="s" x="319.0" y="72.0" text-anchor="middle">2</text>
<rect class="ok" x="340" y="50" width="130" height="56" rx="6"/><text class="b" x="405.0" y="75.0" text-anchor="middle">Intune</text><text class="s" x="405.0" y="91.0" text-anchor="middle">reeglid, rakendused</text>
<line class="a" x1="470" y1="78" x2="508" y2="78" marker-end="url(#lxa)"/><text class="s" x="489.0" y="72.0" text-anchor="middle">3</text>
<rect class="ok" x="510" y="50" width="170" height="56" rx="6"/><text class="b" x="595.0" y="75.0" text-anchor="middle">Valmis arvuti</text><text class="s" x="595.0" y="91.0" text-anchor="middle">Office, VPN, krüpteeritud</text>
<rect class="bad" x="340" y="140" width="130" height="50" rx="6"/><text class="b" x="405.0" y="162.0" text-anchor="middle">Kontroll</text><text class="s" x="405.0" y="178.0" text-anchor="middle">vastab reeglitele?</text>
<line class="a" x1="405" y1="106" x2="405" y2="138" marker-end="url(#lxa)"/>
<line class="a" x1="470" y1="165" x2="508" y2="165" marker-end="url(#lxa)"/>
<rect class="box" x="510" y="140" width="170" height="50" rx="6"/><text class="b" x="595.0" y="162.0" text-anchor="middle">Ligipääs andmetele</text><text class="s" x="595.0" y="178.0" text-anchor="middle">Outlook, SharePoint</text>
<text class="s" x="345" y="225" text-anchor="middle">1 töötaja logib sisse · 2 arvuti registreerub · 3 seaded ja rakendused tulevad ise</text>
</svg>
<figcaption>Joonis 6.1. Uus sülearvuti Intune'iga (Talvik, 2026).</figcaption>
</figure>

Joonis, teenuste tabel kolme pakkuja kohta ja olukord „töötaja lahkub“ on lehel [Kolm pilve kõrvuti: hübriidpilv ja kasutajahaldus](../kolm-pilve.md#hubriidpilv-ja-kasutajahaldus).

??? question "Kontrolli ennast"
    Ettevõttes on 50 Windowsi sülearvutit ja serveriruumis Active Directory. Uus töötaja saab karbis uue sülearvuti. Mida peab IT tegema, et arvuti oleks kasutusvalmis?

    ??? success "Vastus"
        Kui Entra Connect ja Intune koos Windows Autopilotiga on seadistatud, ei pea IT arvutit puudutama. Töötaja logib esimest korda sisse oma ettevõtte kontoga, arvuti registreerub Intune'is ja saab vajalikud rakendused, reeglid ja uuendused ise.

## 7. Töövood ilma koodita: Logic Apps

Paljud IT-ülesanded on „kui juhtub X, tee Y“: kui alarm käivitub, saada kiri; kui uus fail tuleb, teavita; kui keegi küsib ligipääsu, küsi juhilt kinnitust. **Logic Apps** on Azure'i teenus, kus selline töövoog pannakse kokku valmis plokkidest ilma koodi kirjutamata ([Logic Apps](https://learn.microsoft.com/azure/logic-apps/logic-apps-overview)).

Plokke nimetatakse **konnektoriteks**. Neid on sadu: Azure'i teenused, Microsoft 365, Teams, SharePoint, aga ka Salesforce, GitHub ja SAP. **Office 365 Outlooki konnektor** oskab saata kirju, lugeda postkasti, luua kalendrikutseid ja küsida kirja kaudu kinnitust nuppudega „Kinnita“ ja „Keeldu“ ([Office 365 Outlooki konnektor](https://learn.microsoft.com/azure/connectors/connectors-create-api-office365-outlook?tabs=consumption)). Konnektor logib sisse ettevõtte Entra ID kontoga, nii et parooli töövoogu ei kirjutata.

<figure style="max-width:690px;margin:.8em auto" class="lx" markdown="0">
<svg viewBox="0 0 690 250" role="img" aria-label="Logic App saadab juhile Outlooki kirja kinnitusnuppudega ja annab vastuse järgi rolli või saadab keeldumise" xmlns="http://www.w3.org/2000/svg">
<style>.lx svg{width:100%;height:auto;font-family:var(--md-text-font-family,sans-serif)}.lx .box{fill:var(--md-code-bg-color);stroke:var(--md-default-fg-color--lighter);stroke-width:1.2}.lx .hi{fill:var(--md-primary-fg-color);fill-opacity:.16;stroke:var(--md-primary-fg-color);stroke-width:1.5}.lx .ok{fill:#2e7d32;fill-opacity:.14;stroke:#2e7d32;stroke-width:1.3}.lx .bad{fill:#c62828;fill-opacity:.12;stroke:#c62828;stroke-width:1.3}.lx .t{fill:var(--md-default-fg-color);font-size:15px;font-weight:700}.lx .b{fill:var(--md-default-fg-color);font-size:14.5px;font-weight:600}.lx .s{fill:var(--md-default-fg-color--light);font-size:13px}.lx .c{fill:var(--md-default-fg-color);font-size:12.5px;font-family:var(--md-code-font-family,monospace)}.lx .w{fill:var(--md-accent-fg-color);font-size:13.5px;font-weight:700}.lx .a{stroke:var(--md-default-fg-color--light);stroke-width:1.5;fill:none}.lx .d{stroke-dasharray:4 3}.lx .h{fill:var(--md-default-fg-color--light)}</style>
<defs><marker id="lxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<rect class="box" x="10" y="40" width="120" height="56" rx="6"/><text class="b" x="70.0" y="65.0" text-anchor="middle">Vorm</text><text class="s" x="70.0" y="81.0" text-anchor="middle">töötaja küsib</text>
<line class="a" x1="130" y1="68" x2="163" y2="68" marker-end="url(#lxa)"/>
<rect class="hi" x="165" y="40" width="120" height="56" rx="6"/><text class="b" x="225.0" y="65.0" text-anchor="middle">Logic App</text><text class="s" x="225.0" y="81.0" text-anchor="middle">töövoog</text>
<line class="a" x1="285" y1="68" x2="318" y2="68" marker-end="url(#lxa)"/>
<rect class="ok" x="320" y="40" width="130" height="56" rx="6"/><text class="b" x="385.0" y="65.0" text-anchor="middle">Outlook</text><text class="s" x="385.0" y="81.0" text-anchor="middle">juhi kiri</text>
<text class="b" x="300" y="122" text-anchor="middle">juht vajutab nuppu</text>
<line class="a" x1="385" y1="96" x2="385" y2="140" marker-end="url(#lxa)"/>
<rect class="hi" x="320" y="142" width="130" height="50" rx="6"/><text class="b" x="385.0" y="164.0" text-anchor="middle">Logic App</text><text class="s" x="385.0" y="180.0" text-anchor="middle">vastus käes</text>
<line class="a" x1="450" y1="160" x2="498" y2="110" marker-end="url(#lxa)"/><text class="s" x="490" y="128" text-anchor="middle">Kinnita</text>
<line class="a" x1="450" y1="175" x2="498" y2="190" marker-end="url(#lxa)"/><text class="s" x="490" y="200" text-anchor="middle">Keeldu</text>
<rect class="ok" x="500" y="80" width="180" height="50" rx="6"/><text class="b" x="590.0" y="102.0" text-anchor="middle">Azure RBAC</text><text class="s" x="590.0" y="118.0" text-anchor="middle">roll antakse</text>
<rect class="bad" x="500" y="165" width="180" height="50" rx="6"/><text class="b" x="590.0" y="187.0" text-anchor="middle">Outlook</text><text class="s" x="590.0" y="203.0" text-anchor="middle">töötajale keeldumine</text>
<text class="s" x="345" y="240" text-anchor="middle">Konnektorid logivad sisse Entra ID kaudu, töövoos paroole ei ole.</text>
</svg>
<figcaption>Joonis 7.1. Kinnitusega ligipääs Logic Appiga (Talvik, 2026).</figcaption>
</figure>

??? example "Näide: kinnitusega ligipääs"
    1. Töötaja täidab vormi: „Vajan ligipääsu ressursirühmale rg-veeb.“
    2. Logic App saadab tema juhile Outlooki kirja nuppudega **Kinnita** ja **Keeldu**.
    3. Kui juht kinnitab, annab töövoog töötajale rolli ressursirühmal ja saadab talle kirja.
    4. Kõik sammud on töövoo ajaloos ja neid saab hiljem kontrollida.

Kontoris kasutatakse sama tehnoloogiat nime all **Power Automate**: töövood Microsoft 365 jaoks, mida teeb tavakasutaja ise ([Power Automate](https://learn.microsoft.com/power-automate/getting-started)). AWS-is tehakse sama Step Functionsi ja EventBridge'iga ning kiri saadetakse teenusega SES, Google Cloudis on Workflows ja Application Integration. Need vajavad rohkem seadistust, sest Microsoft 365-ga otseühendust neil ei ole.

??? question "Kontrolli ennast"
    Azure Monitori alarm teatab, et veebiserveri ketas on 90% täis. Kuidas saab sellest teha kirja IT-tiimi Outlooki ja sõnumi Teamsi?

    ??? success "Vastus"
        Alarmi tegevusrühm (action group) käivitab Logic Appi. Töövoos on kaks konnektorit: Office 365 Outlook saadab kirja ja Microsoft Teams postitab kanalisse. Lihtsa kirja saab saata ka tegevusrühm otse, Logic Appi on vaja siis, kui sõnumit on vaja vormindada või saata mitmesse kohta.

## 8. Käsurida ja kood

Azure'i käsurida on **Azure CLI** (`az`), see on olemas brauseris töötavas **Cloud Shell**'is ([Azure CLI](https://learn.microsoft.com/cli/azure/what-is-azure-cli), [Cloud Shell](https://learn.microsoft.com/azure/cloud-shell/overview)). Windowsi administraatorid kasutavad sageli PowerShelli moodulit Az. Taristu koodina on Azure'i oma keel **Bicep**, aga OpenTofu ja Terraform töötavad Azure'is sama hästi providerga `azurerm`.

```bash
az group create --name rg-veeb --location swedencentral
az vm create --resource-group rg-veeb --name vm-veeb --image Ubuntu2404 \
  --size Standard_B1s --custom-data cloud-init.txt --assign-identity \
  --admin-username azureuser --generate-ssh-keys
az vm open-port --resource-group rg-veeb --name vm-veeb --port 80
az group delete --name rg-veeb --yes
```

Käsk `az vm create` loob korraga VNeti, alamvõrgu, NSG, avaliku IP, võrgukaardi, ketta ja masina. AWS-is oli selleks vaja mitut käsku.

??? abstract "Kokkuvõte"
    | Mõiste | Lühidalt |
    |---|---|
    | Microsoft 365 ja Azure | töökoha teenused (SaaS) ja pilveplatvorm (IaaS, PaaS), ühine Entra ID |
    | Tenant, tellimus, ressursirühm | kasutajad, arve, rakenduse osad koos |
    | Põhiteenused | VM, App Service, Functions, Storage account, SQL Database, VNet, NSG, Load Balancer, Key Vault, Monitor |
    | IaaS ja PaaS | masin haldad ise, App Service'is ainult koodi |
    | Hallatud identiteet | masina õigused ilma võtmeta, nagu AWS-i IAM-roll |
    | Hübriid | AD ja Entra Connect, Entra ID, Intune, Azure Arc, VPN ja ExpressRoute |
    | Logic Apps | töövood konnektoritest, näiteks Outlooki kiri kinnitusnuppudega |
    | Tööriistad | portaal, Cloud Shell, `az`, PowerShell, Bicep, OpenTofu |
