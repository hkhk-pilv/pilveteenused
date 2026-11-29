# K4 · Azure ja Microsoft 365

[Loeng](loeng.md), [praktikum](lab.md), [kodutöö](kodutoo.md)

Klassis 180 minutit: loeng 50, praktikum Azure 60, praktikum Microsoft 365 60, kokkuvõte 10.

**Loeng.** Microsofti kaks pilve: Microsoft 365 töökoha teenused ja Azure pilveplatvorm, ühine Entra ID. Azure'i ülesehitus: tenant, tellimus, ressursirühm. Sama veebiserver Azure'is: VNet, NSG, VM, App Service, hallatud identiteet. Microsoft 365 administraatori töö: kasutajad ja litsentsid, MFA, postkastid, Intune'i seadmehaldus. Hübriidpilv: Active Directory, Entra Connect, Azure Arc.

**Praktikum, osa 1: Azure.** Õpetaja tellimuses on igal õppijal oma ressursirühm. Sinna tehakse sama veebiserver nagu K1-s ja sama rakendus App Service'is. Lõpus kustutatakse ressursirühm.

**Praktikum, osa 2: Microsoft 365 administraator.** Õpetaja Microsoft 365 katsetenantis on igal õppijal administraatori roll ([rollid](https://learn.microsoft.com/entra/identity/role-based-access-control/permissions-reference)). Õppija loob uue töötaja: kasutaja, grupp ja litsents, MFA ning postkast Outlookis ([kasutaja lisamine](https://learn.microsoft.com/microsoft-365/admin/add-users/add-users)). Intune'is teeb ta reegli, mis nõuab ketta krüpteerimist ja ekraanilukku. Logic App saadab Outlooki kirja, kui uus kasutaja luuakse. Lõpus eemaldab ta töötaja ligipääsu nagu töölt lahkumisel.

**Hübriid demona.** Õpetaja näitab, kuidas Entra Connect toob serveriruumi Active Directory kasutajad pilve ja Azure Arc serveriruumi serveri Azure'i portaali.

**Iseseisev töö, 13 h.** Microsoft Learn: Azure Fundamentals (4 h) ja Intune'i alused sertifikaadi MD-102 õppematerjalist ([Microsoft 365 Endpoint Administrator](https://learn.microsoft.com/credentials/certifications/modern-desktop/)) (3 h). Praktikumi lõpetamine (2 h). Kodutöö: uue töötaja töökoha juhend, mis kasutaja, grupi, litsentsi ja seadme reegliga peab olema (2 h). Loengu lugemine (2 h).

??? abstract "Õpiväljundid"
    - võrdled tabelis Azure'i tenanti, tellimust ja ressursirühma AWS-i konto ja siltidega;
    - lood Azure'is veebiserveri, mille NSG lubab sisse ainult pordi 80;
    - lood Microsoft 365-s uue töötaja koos grupi, litsentsi ja MFA-ga;
    - seadistad Intune'i reegli, mis nõuab seadmelt ketta krüpteerimist;
    - eemaldad lahkuva töötaja ligipääsu kõigist teenustest ühest kohast.
