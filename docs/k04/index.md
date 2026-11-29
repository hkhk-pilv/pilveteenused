# K4 · Azure

[Loeng](loeng.md), [praktikum](lab.md), [kodutöö](kodutoo.md)

Klassis 180 minutit: loeng 60, praktikum 110, kokkuvõte 10.

**Loeng.** Azure'i ülesehitus: Entra ID tenant, tellimus (subscription), ressursirühm, regioonid ja tsoonid. Sama veebirakendus Azure'is: Virtual Network, Network Security Group, Virtual Machine, Blob Storage, Azure SQL, Load Balancer ja Application Gateway, App Service. Rollipõhine ligipääs (RBAC) ja hallatud identiteet IAM-rolli asemel. Hübriidpilv: Active Directory ja Entra Connect, ühekordne sisselogimine, Intune seadmete halduseks, Azure Arc serveriruumi serverite jaoks, VPN Gateway ja ExpressRoute. Azure Monitor, Key Vault, Cost Management.

**Praktikum, Azure'i portaalis ja Cloud Shellis.** Õpetaja Azure'i tellimuses on igal õppijal oma ressursirühm ja külaliskasutaja ([Entra B2B](https://learn.microsoft.com/entra/external-id/what-is-b2b)). Ressursirühma tehakse sama veebiserver nagu K1-s: VNet, NSG pordiga 80, Linuxi VM `custom data` skriptiga ja hallatud identiteet. Sama rakendus App Service'is ilma masinata. Võrdlustabel: mis on AWS-is ja Azure'is sama, mis erineb. Lõpus kustutatakse kogu ressursirühm ühe käsuga.

**Iseseisev töö, 13 h.** Microsoft Learni õpitee [Azure Fundamentals: Describe Azure architecture and services](https://learn.microsoft.com/training/paths/azure-fundamentals-describe-azure-architecture-services/) (6 h). Praktikumi lõpetamine (2 h). Kodutöö: sama veebiserver Azure CLI (`az`) käskudega (3 h). Hübriidpilve ja Microsoft 365 lugemine (2 h).

??? abstract "Õpiväljundid"
    - võrdled tabelis Azure'i tenanti, tellimust ja ressursirühma AWS-i konto ja siltidega;
    - lood Azure'is veebiserveri, mille NSG lubab sisse ainult pordi 80;
    - põhjendad etteantud rakenduse jaoks valikut Azure VM-i ja App Service'i vahel;
    - selgitad joonise põhjal, kuidas töötaja konto jõuab Active Directoryst Microsoft 365-sse ja Azure'i.
