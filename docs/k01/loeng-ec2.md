---
tags:
  - AWS
  - EC2
  - IAM
  - Systems Manager
---

# Loeng: EC2 lähemalt, IAM-roll ja Session Manager

Esimeses praktikumis tegid veebiserveri konsoolis ja AWS CLI-ga. Masinasse sisse ei saanud, sest SSH-võtit ega avatud porti 22 ei olnud. Täna saad masinasse sisse ilma SSH-ta: masin saab IAM-rolli kaudu õiguse ühenduda AWS Systems Manageriga ja sina avad terminali brauserist või CloudShellist.

??? abstract "Õpiväljundid"
    Pärast loengut ja praktikumi oskad:

    - valida EC2 masina tüübi, AMI ja ketta ning selgitada, mis neist maksab;
    - eristada IAM-kasutajat, IAM-rolli ja poliitikat;
    - selgitada, kuidas masin saab rolli kaudu õigused ilma võtmeteta;
    - võrrelda SSH-d ja Session Managerit turvalisuse ja halduse järgi;
    - selgitada, miks sama masina saab luua konsoolis, CLI-ga ja koodina ning millal mida kasutada.

<figure style="max-width:690px;margin:.8em auto" class="lx" markdown="0">
<svg viewBox="0 0 690 135" role="img" aria-label="Sama masin kolmel viisil: konsoolis, AWS CLI-ga ja OpenTofuga" xmlns="http://www.w3.org/2000/svg">
<style>.lx svg{width:100%;height:auto;font-family:var(--md-text-font-family,sans-serif)}.lx .box{fill:var(--md-code-bg-color);stroke:var(--md-default-fg-color--lighter);stroke-width:1.2}.lx .hi{fill:var(--md-primary-fg-color);fill-opacity:.16;stroke:var(--md-primary-fg-color);stroke-width:1.5}.lx .ok{fill:#2e7d32;fill-opacity:.14;stroke:#2e7d32;stroke-width:1.3}.lx .bad{fill:#c62828;fill-opacity:.12;stroke:#c62828;stroke-width:1.3}.lx .t{fill:var(--md-default-fg-color);font-size:15px;font-weight:700}.lx .b{fill:var(--md-default-fg-color);font-size:14.5px;font-weight:600}.lx .s{fill:var(--md-default-fg-color--light);font-size:13px}.lx .c{fill:var(--md-default-fg-color);font-size:12.5px;font-family:var(--md-code-font-family,monospace)}.lx .w{fill:var(--md-accent-fg-color);font-size:13.5px;font-weight:700}.lx .a{stroke:var(--md-default-fg-color--light);stroke-width:1.5;fill:none}.lx .d{stroke-dasharray:4 3}.lx .h{fill:var(--md-default-fg-color--light)}</style>
<defs><marker id="lxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<rect class="box" x="10" y="30" width="200" height="60" rx="6"/><text class="b" x="110.0" y="57.0" text-anchor="middle">1 · Konsool</text><text class="s" x="110.0" y="73.0" text-anchor="middle">näed kõiki valikuid</text>
<line class="a" x1="210" y1="60" x2="238" y2="60" marker-end="url(#lxa)"/>
<rect class="box" x="240" y="30" width="200" height="60" rx="6"/><text class="b" x="340.0" y="57.0" text-anchor="middle">2 · AWS CLI</text><text class="s" x="340.0" y="73.0" text-anchor="middle">käsud, skript</text>
<line class="a" x1="440" y1="60" x2="468" y2="60" marker-end="url(#lxa)"/>
<rect class="hi" x="470" y="30" width="210" height="60" rx="6"/><text class="b" x="575.0" y="57.0" text-anchor="middle">3 · OpenTofu</text><text class="s" x="575.0" y="73.0" text-anchor="middle">kood Gitis, plaan, olek</text>
<text class="s" x="345" y="120" text-anchor="middle">Sama tulemus kolm korda. Iga samm on eelmisest korratavam.</text>
</svg>
<figcaption>Joonis 1.1. Sama masin kolmel viisil (Talvik, 2026).</figcaption>
</figure>

## 1. EC2 masina osad

EC2 masin koosneb mitmest eraldi ressursist. **Masina tüüp** määrab protsessori ja mälu, näiteks `t3.micro` on 2 vCPU ja 1 GB mälu. **AMI** (Amazon Machine Image) on mall, millest masin luuakse: operatsioonisüsteem ja eelpaigaldatud tarkvara. **EBS-ketas** on masina ketas, mis on masinast eraldi ressurss ja jääb seisatud masina juures alles.

??? note "Tabel 1.1. EC2 masina osad ja vasted"
    | Osa | Mida määrab | Kas maksab eraldi | Dokumentatsioon |
    |---|---|---|---|
    | Masina tüüp | vCPU, mälu, võrgu kiirus | jah, töötamise ajal | [Instance types](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html) |
    | AMI | operatsioonisüsteem ja tarkvara | AWS-i AMI-d ei, Marketplace'i osa jah | [AMIs](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/AMIs.html) |
    | EBS-ketas | ketta suurus ja kiirus | jah, ka seisatud masina juures | [EBS](https://docs.aws.amazon.com/ebs/latest/userguide/what-is-ebs.html) |
    | Snapshot | ketta varukoopia S3-s | jah, gigabaidi kohta | [EBS snapshots](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-snapshots.html) |
    | Elastic IP | püsiv avalik aadress | jah, kui see on reserveeritud | [Elastic IP](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/elastic-ip-addresses-eip.html) |
    | Key pair | SSH-võti sisselogimiseks | ei | [Key pairs](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-key-pairs.html) |

Masin saab tavaliselt iga käivitusega uue avaliku IP-aadressi. Kui aadress peab jääma samaks, näiteks DNS-kirje jaoks, seotakse masinaga **Elastic IP**. Varukoopia jaoks tehakse kettast snapshot või kogu masinast oma AMI, millest saab hiljem samasuguse masina luua.

??? question "Kontrolli ennast"
    Seiskad masina õhtul ja käivitad hommikul uuesti. Mis on teistsugune ja mis jääb samaks?

    ??? success "Vastus"
        Ketas ja selle sisu jäävad samaks. Avalik IP-aadress on uus, kui masinal pole Elastic IP-d. Seiskamise ajal maksab ainult ketas.

## 2. IAM-kasutaja, roll ja poliitika

**IAM-kasutaja** on inimene või programm, kellel on püsiv parool või püsivad võtmed. **Poliitika** on JSON-dokument, mis ütleb, milliseid toiminguid millistel ressurssidel tohib teha. **IAM-roll** on õiguste komplekt, millel ei ole püsivat parooli ega võtit. Rolli võtab ajutiselt kasutusele keegi teine: masin, teine teenus või inimene teisest kontost.

<figure style="max-width:690px;margin:.8em auto" class="lx" markdown="0">
<svg viewBox="0 0 690 140" role="img" aria-label="Poliitika on lisatud IAM-rollile, roll on instance profile sees ja see on masina küljes" xmlns="http://www.w3.org/2000/svg">
<style>.lx svg{width:100%;height:auto;font-family:var(--md-text-font-family,sans-serif)}.lx .box{fill:var(--md-code-bg-color);stroke:var(--md-default-fg-color--lighter);stroke-width:1.2}.lx .hi{fill:var(--md-primary-fg-color);fill-opacity:.16;stroke:var(--md-primary-fg-color);stroke-width:1.5}.lx .ok{fill:#2e7d32;fill-opacity:.14;stroke:#2e7d32;stroke-width:1.3}.lx .bad{fill:#c62828;fill-opacity:.12;stroke:#c62828;stroke-width:1.3}.lx .t{fill:var(--md-default-fg-color);font-size:15px;font-weight:700}.lx .b{fill:var(--md-default-fg-color);font-size:14.5px;font-weight:600}.lx .s{fill:var(--md-default-fg-color--light);font-size:13px}.lx .c{fill:var(--md-default-fg-color);font-size:12.5px;font-family:var(--md-code-font-family,monospace)}.lx .w{fill:var(--md-accent-fg-color);font-size:13.5px;font-weight:700}.lx .a{stroke:var(--md-default-fg-color--light);stroke-width:1.5;fill:none}.lx .d{stroke-dasharray:4 3}.lx .h{fill:var(--md-default-fg-color--light)}</style>
<defs><marker id="lxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<rect class="box" x="10" y="40" width="170" height="56" rx="6"/><text class="b" x="95.0" y="65.0" text-anchor="middle">Poliitika</text><text class="s" x="95.0" y="81.0" text-anchor="middle">AmazonSSMManaged…</text>
<line class="a" x1="180" y1="68" x2="228" y2="68" marker-end="url(#lxa)"/><text class="s" x="204.0" y="62.0" text-anchor="middle">lisatud</text>
<rect class="hi" x="230" y="40" width="150" height="56" rx="6"/><text class="b" x="305.0" y="65.0" text-anchor="middle">IAM-roll</text><text class="s" x="305.0" y="81.0" text-anchor="middle">k02-ssm-roll</text>
<line class="a" x1="380" y1="68" x2="428" y2="68" marker-end="url(#lxa)"/><text class="s" x="404.0" y="62.0" text-anchor="middle">sees</text>
<rect class="box" x="430" y="40" width="120" height="56" rx="6"/><text class="b" x="490.0" y="73.0" text-anchor="middle">Instance profile</text>
<line class="a" x1="550" y1="68" x2="588" y2="68" marker-end="url(#lxa)"/>
<rect class="ok" x="590" y="40" width="90" height="56" rx="6"/><text class="b" x="635.0" y="73.0" text-anchor="middle">EC2</text>
<text class="s" x="345" y="128" text-anchor="middle">Masin saab rolli kaudu ajutised võtmed. Kettal ega koodis võtmeid ei ole.</text>
</svg>
<figcaption>Joonis 2.1. Kuidas masin saab õigused (Talvik, 2026).</figcaption>
</figure>

Masin saab rolli **instance profile** kaudu. Masinas töötav tarkvara küsib metaandmete teenuselt ajutised võtmed, mis vahetuvad ise iga paari tunni järel. Koodi ega kettale võtmeid kirjutada ei ole vaja ja neid ei saa ka kogemata Giti panna ([IAM roles](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html), [instance profiles](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_switch-role-ec2_instance-profiles.html)).

??? example "Näide: rolli usaldus ja õigused"
    Rollil on kaks poolt. Usalduspoliitika ütleb, kes tohib rolli võtta, siin EC2 teenus:

    ```json
    {
      "Version": "2012-10-17",
      "Statement": [{
        "Effect": "Allow",
        "Principal": { "Service": "ec2.amazonaws.com" },
        "Action": "sts:AssumeRole"
      }]
    }
    ```

    Õiguste poliitika ütleb, mida rolliga teha tohib. Session Manageri jaoks on AWS-il valmis poliitika [AmazonSSMManagedInstanceCore](https://docs.aws.amazon.com/aws-managed-policy/latest/reference/AmazonSSMManagedInstanceCore.html).

??? question "Kontrolli ennast"
    Masinas töötav skript peab S3-st faile lugema. Miks on parem anda masinale roll kui panna skripti IAM-kasutaja võtmed?

    ??? success "Vastus"
        Rolli võtmed on ajutised ja vahetuvad ise. Püsivad võtmed võivad lekkida koodist, logist või varukoopiast ja kehtivad seni, kuni keegi need käsitsi tühistab.

## 3. SSH ja Session Manager

SSH-ga sisselogimiseks peab masinal olema avatud port 22 ja igal administraatoril privaatvõti. Port on internetis nähtav ja seda proovitakse pidevalt. Võtmeid tuleb jagada, hoida ja töölt lahkunud inimese võti eemaldada kõigist masinatest.

**Session Manager** on AWS Systems Manageri osa. Masinas töötab **SSM Agent**, mis ühendub ise HTTPS-iga Systems Manageri teenusesse. Sina avad seansi konsoolist või käsuga `aws ssm start-session` ning seanss jõuab masinani sama ühenduse kaudu. Sissetulevat porti ei ole vaja ([Session Manager](https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager.html)).

<figure style="max-width:690px;margin:.8em auto" class="lx" markdown="0">
<svg viewBox="0 0 690 240" role="img" aria-label="SSH vajab avatud porti 22 ja võtit, Session Manageris ühendub agent ise välja ja sisse ei ole avatud ühtegi porti" xmlns="http://www.w3.org/2000/svg">
<style>.lx svg{width:100%;height:auto;font-family:var(--md-text-font-family,sans-serif)}.lx .box{fill:var(--md-code-bg-color);stroke:var(--md-default-fg-color--lighter);stroke-width:1.2}.lx .hi{fill:var(--md-primary-fg-color);fill-opacity:.16;stroke:var(--md-primary-fg-color);stroke-width:1.5}.lx .ok{fill:#2e7d32;fill-opacity:.14;stroke:#2e7d32;stroke-width:1.3}.lx .bad{fill:#c62828;fill-opacity:.12;stroke:#c62828;stroke-width:1.3}.lx .t{fill:var(--md-default-fg-color);font-size:15px;font-weight:700}.lx .b{fill:var(--md-default-fg-color);font-size:14.5px;font-weight:600}.lx .s{fill:var(--md-default-fg-color--light);font-size:13px}.lx .c{fill:var(--md-default-fg-color);font-size:12.5px;font-family:var(--md-code-font-family,monospace)}.lx .w{fill:var(--md-accent-fg-color);font-size:13.5px;font-weight:700}.lx .a{stroke:var(--md-default-fg-color--light);stroke-width:1.5;fill:none}.lx .d{stroke-dasharray:4 3}.lx .h{fill:var(--md-default-fg-color--light)}</style>
<defs><marker id="lxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<text class="t" x="170" y="22" text-anchor="middle">SSH</text>
<text class="t" x="520" y="22" text-anchor="middle">Session Manager</text>
<rect class="box" x="20" y="40" width="140" height="50" rx="6"/><text class="b" x="90.0" y="62.0" text-anchor="middle">Sinu arvuti</text><text class="s" x="90.0" y="78.0" text-anchor="middle">privaatvõti</text>
<line class="a" x1="160" y1="65" x2="228" y2="65" marker-end="url(#lxa)"/><text class="s" x="194.0" y="59.0" text-anchor="middle">port 22 sisse</text>
<rect class="bad" x="230" y="40" width="110" height="50" rx="6"/><text class="b" x="285.0" y="62.0" text-anchor="middle">EC2</text><text class="s" x="285.0" y="78.0" text-anchor="middle">port 22 lahti</text>
<text class="s" x="170" y="120" text-anchor="middle">võti tuleb hoida ja jagada, port on internetile avatud</text>
<rect class="box" x="370" y="40" width="120" height="50" rx="6"/><text class="b" x="430.0" y="62.0" text-anchor="middle">CloudShell</text><text class="s" x="430.0" y="78.0" text-anchor="middle">aws ssm</text>
<line class="a" x1="490" y1="65" x2="528" y2="65" marker-end="url(#lxa)"/>
<rect class="hi" x="530" y="40" width="140" height="50" rx="6"/><text class="b" x="600.0" y="62.0" text-anchor="middle">Systems Manager</text><text class="s" x="600.0" y="78.0" text-anchor="middle">AWS-i teenus</text>
<rect class="ok" x="530" y="150" width="140" height="50" rx="6"/><text class="b" x="600.0" y="172.0" text-anchor="middle">EC2 + SSM Agent</text><text class="s" x="600.0" y="188.0" text-anchor="middle">sisse ühtegi porti</text>
<line class="a" x1="600" y1="148" x2="600" y2="92" marker-end="url(#lxa)"/><text class="s" x="600.0" y="124" text-anchor="middle">HTTPS välja</text>
<text class="s" x="520" y="225" text-anchor="middle">agent ühendub ise välja, õigused annab IAM-roll</text>
</svg>
<figcaption>Joonis 3.1. SSH ja Session Manager (Talvik, 2026).</figcaption>
</figure>

??? note "Tabel 3.1. SSH ja Session Manager"
    | | SSH | Session Manager |
    |---|---|---|
    | Avatud port | 22 sisse | ei ole |
    | Ligipääs | privaatvõti | IAM-õigus `ssm:StartSession` |
    | Kes tohib | kõik, kellel on võti | määratakse IAM-is, saab kohe ära võtta |
    | Logi | masina enda logis | CloudTrailis ja soovi korral S3-s ([auditeerimine](https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager-auditing.html)) |
    | Masinal on vaja | SSH-serverit ja avalikku aadressi | SSM Agenti, IAM-rolli ja väljaminevat HTTPS-ühendust |

Amazon Linux 2023 AMI-s on SSM Agent juba paigaldatud ([eelpaigaldatud agent](https://docs.aws.amazon.com/systems-manager/latest/userguide/ami-preinstalled-agent.html)). Masin vajab ainult rolli. Ilma avaliku aadressita masin saab Session Manageriga ühenduda VPC lõpp-punktide kaudu ([PrivateLink](https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager-getting-started-privatelink.html)), seda vaatad K3-s.

??? question "Olukord: töötaja lahkus"
    Ettevõttes on 30 serverit. Töötaja, kes lahkus, oli kõigisse SSH-võtmega sisse loginud. Mida tuleb teha SSH puhul ja mida Session Manageri puhul?

    ??? success "Vastus"
        SSH puhul tuleb töötaja avalik võti eemaldada kõigi 30 serveri failist `authorized_keys` ja kontrollida, et ta ei jätnud oma võtit kuhugi mujale. Session Manageri puhul eemaldatakse töötaja IAM-kasutaja või tema õigused ühest kohast ja ligipääs kaob kõigisse serveritesse korraga.

## 4. Kolm viisi sama masina jaoks

Konsoolis näed kõiki valikuid ja saad aru, millest masin koosneb. CLI käsud saab salvestada ja skripti panna. Kui aga skripti teist korda käivitada, loob see teise masina, sest skript ei tea, mis on juba olemas.

**OpenTofu** kirjeldab soovitud olekut ja peab olekufaili. Teisel käivitusel võrdleb see koodi, olekufaili ja tegelikku olukorda ning muudab ainult erinevust. Kood on Gitis, muudatus käib plaani kaudu ja kustutamine on üks käsk. AWS-il on ka oma vahend **CloudFormation**, mis kirjeldab ressursse YAML-is ([CloudFormation](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/Welcome.html)). OpenTofu ja Terraform töötavad lisaks AWS-ile ka Azure'is, Google Cloudis ja Proxmoxis.

??? note "Tabel 4.1. Konsool, CLI ja OpenTofu"
    | | Konsool | AWS CLI | OpenTofu |
    |---|---|---|---|
    | Korratav | ei | jah, aga teine käivitus loob uue masina | jah, teine käivitus ei muuda midagi |
    | Näeb ette, mis muutub | ei | ei | jah, `tofu plan` |
    | Kustutamine | iga ressurss eraldi | iga ressurss eraldi käsuga | `tofu destroy` |
    | Gitis | ei | skript | kood ja muudatuste ajalugu |
    | Sobib | õppimiseks ja vaatamiseks | ühekordseteks ülesanneteks | püsiva taristu jaoks |

K5-s kirjeldad kogu taristu OpenTofu koodina. AWS-i provider ja ressursi kirjeldused on [OpenTofu registris](https://search.opentofu.org/provider/hashicorp/aws/latest/docs/resources/instance).

??? abstract "Kokkuvõte"
    | Mõiste | Lühidalt |
    |---|---|
    | Masina tüüp, AMI, EBS | protsessor ja mälu, mall, ketas, mis jääb seiskamisel alles |
    | Snapshot ja Elastic IP | ketta varukoopia, püsiv avalik aadress |
    | IAM-roll | õigused ilma püsiva võtmeta, masin saab need instance profile kaudu |
    | Session Manager | terminal ilma SSH-võtme ja avatud pordita, logitakse CloudTrailis |
    | Konsool, CLI, OpenTofu | vaatamiseks, ühekordseks tööks, püsivaks ja korratavaks taristuks |
