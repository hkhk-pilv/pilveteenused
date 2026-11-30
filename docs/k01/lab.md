---
tags:
  - AWS
  - EC2
  - Praktikum
---

# Praktikum: esimene masin konsoolis

Täna lood AWS-i veebikonsoolis oma esimese virtuaalmasina `veeb-1`. Käsurida põhiosas vaja ei ole. Vaatad, kust masina saab, millest see koosneb, mida see maksab ja mis juhtub, kui seda seisata. Proovid masina suuruse muutmist, lisaketast ja automaatset taastamist.

## Algseis ja tulemus

Sul on AWS-i konto Free planiga ja brauser. Midagi ei pea oma arvutisse paigaldama.

??? info "Versioonid"
    Amazon Linux 2023, `t3.micro`, regioon `eu-north-1` (Stockholm).

    Dokumentatsioon: [EC2 kasutusjuhend](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/), [CloudShell](https://docs.aws.amazon.com/cloudshell/latest/userguide/).

Sinu ülesanne:

- kontrollida kontot: kaheastmeline kinnitamine, eelarvehäired ja regioon;
- leida konsoolist regioonid, tsoonid, masina tüübid ja Free plani jääk;
- luua masin `veeb-1` ja turvagrupp `veeb-sg` ning lisada sildid;
- jälgida masinat süsteemilogi, olekukontrollide ja graafikutega;
- seisata ja käivitada masin;
- muuta masina suurust, lisada kustutamise kaitse, lisaketas ja taastamise alarm;
- teha ekraanipilt masinate loendist ja laadida see GitHubi faili `logid/01-masinad.png`.

Esitad ühe faili: ekraanipildi `logid/01-masinad.png`. Automaatkontroll kontrollib, et see on olemas ja on PNG-pilt.

??? abstract "Õpiväljundid"
    1. Seadistad AWS-i konto nii, et igapäevane töö ei käi root-kasutajaga ja kulu on jälgitav.
    2. Leiad konsoolist regiooni, tsooni, masina tüübi ja hinna.
    3. Lood konsoolis EC2 masina ja selgitad, mida teevad AMI, masina tüüp, turvagrupp ja avalik IP.
    4. Jälgid masina olekut ilma sisse logimata.
    5. Selgitad, mis muutub masina seiskamisel.
    6. Muudad masina tüüpi ja lisad masinale eraldi andmeketta.

Kohtumise õpiväljundid on [K1 kava lehel](index.md).

Proovi iga samm kõigepealt ise. Oodatava tulemuse ava vajaduse korral.

!!! warning "Tähelepanu: GitHub enne tundi"
    Võta vastu organisatsiooni `hkhk-pilv` kutse ja nõustu ülesandega Classroom 50-s. Sammud on lehel [Töö esitamine](../esitamine.md).

## Abi ja taastamine

Küsi õpetajalt. Lisa küsimusele veateade tekstina. Enne saatmist eemalda konto number, võtmed ja paroolid.

Kui masin ei tööta ja põhjust ei leia, kustuta see ja tee uuesti sama nimega. Kui oled sisse lülitanud kustutamise kaitse (samm 6.2), lülita see enne välja: **Actions → Instance settings → Change termination protection**. Siis **Instance state → Terminate instance**. Turvagrupp `veeb-sg` jääb alles: uue masina loomisel vali **Select existing security group** ja `veeb-sg`, muidu annab konsool nimekonflikti vea.

## Osa 1 · Konto valmis

Kui tegid konto juba kodus, kontrolli siin ainult tulemust. Kui ei teinud, tee [AWS-i konto juhend](../aws-konto.md) nüüd läbi.

1. Konsooli paremas ülanurgas on projekti nimi ja sinu nimi. CloudShellis näitab `aws sts get-caller-identity` rida `assumed-role/AccountFullAccessRole`.

2. **Billing and Cost Management** näitab kaarti **Free plan** krediidi ja päevade jäägiga.
3. **Budgets** all on kaks eelarvet: null kulu eelarve, mis teatab esimesest sendist, ja kuueelarve 10 dollarit ([konto juhend](../aws-konto.md)).
4. Brauseri aadressis on regioon `eu-north-1`.

## Osa 2 · Konsool ja regioon

Enne masina loomist vaatad, kus ja millest masina saab teha. Kõik valikud, mida järgmises osas teed, on siin näha.

### 2.1 Regioonid ja tsoonid

Regioon on kirjas brauseri aadressiribal: `eu-north-1` on Stockholm. Ava konsooli alt vasakult **CloudShell** ja vaata, milliseid regioone AWS-il on ja kas sa pääsed neisse ([regioonid ja tsoonid](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-regions-availability-zones.html)):

```bash
aws ec2 describe-regions --query 'Regions[].RegionName' --output table
aws ec2 describe-instances --region eu-north-1 --query 'length(Reservations)'
aws ec2 describe-instances --region eu-central-1 --query 'length(Reservations)'
```

??? success "Oodatav tulemus"
    Esimene käsk näitab umbes 17 regiooni, Stockholm `eu-north-1` ja Frankfurt `eu-central-1` nende seas. Stockholmi päring vastab numbriga. Frankfurdi päring annab vea `UnauthorizedOperation`.

??? question "Kontrolli ennast"
    Miks ei pääse sa Frankfurdi regiooni, kuigi see on olemas?

    ??? success "Vastus"
        Uus Free plani konto on AWS-i organisatsioonis, mille poliitika (SCP) lubab kasutada ainult ühte regiooni. Ettevõtted teevad sama: näiteks lubatakse ainult ELi regioonid, et isikuandmed ei satuks kogemata EList välja. AWS-i dokumentatsioonis on see üks SCP näidistest ([SCP-poliitikad](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html), [näide: regioonide piiramine](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps_examples_general.html)). Free plani piirangud on kirjas [Free plani juhendis](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/free-tier-plans.html) ja [KKK-s](https://aws.amazon.com/free/free-tier-faqs/). Seda, et uus konto lubab ainult ühte regiooni, AWS seal otse ei ütle: see on meie proovi tulemus novembris 2026.

Ava **EC2 → Dashboard** ja leia paremalt **Zones** või **Service health**. Mitu käideldavustsooni on regioonis `eu-north-1` ja mis nimed neil on ([regioonid ja tsoonid](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-regions-availability-zones.html))?

??? success "Oodatav tulemus"
    Kolm tsooni: `eu-north-1a`, `eu-north-1b` ja `eu-north-1c`.

### 2.2 Masina tüübid ja hinnad

Ava **EC2 → Instance Types**. Otsi `t3.micro` ja `t3.large` ning võrdle vCPU-de arvu ja mälu. Leia veerust **On-Demand Linux pricing** tunnihind ([masina tüübid](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html)).

??? question "Kontrolli ennast"
    Mitu korda kallim on `t3.large` kui `t3.micro` ja mitu korda rohkem on tal mälu?

    ??? success "Vastus"
        `t3.micro` on 2 vCPU ja 1 GiB, Linuxiga 0,0108 dollarit tunnis. `t3.large` on 2 vCPU ja 8 GiB, 0,0864 dollarit tunnis (Stockholm, november 2026). Hind on 8 korda suurem, sama palju kui mälu. Protsessoreid on mõlemal kaks. Veerus **Free tier** on `t3.micro` juures `true` ja `t3.large` juures `false`: Free planiga saab kasutada ainult väikseid tüüpe. Windowsiga on hind peaaegu kaks korda suurem, sest selles on Windowsi litsents.

### 2.3 Free plan ja kulu

Ava **Billing and Cost Management → Free plan** (või **Free tier**). Kirjuta üles, kui palju krediiti on alles ja mitu päeva on plaanil jäänud ([Free Tier](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/free-tier.html)).

??? success "Oodatav tulemus"
    Krediit on umbes 100–200 dollarit ja päevi alla 183. Pärast praktikumi kontrolli uuesti, kas krediit vähenes.

## Osa 3 · Masin konsoolis

### 3.1 Masina loomine

Masin koosneb mitmest valikust. **AMI** on mall, millest masin tehakse: siin Amazon Linux 2023. **Masina tüüp** määrab protsessori ja mälu. **Turvagrupp** (security group) on masina tulemüür AWS-i poolel. **Avalik IP** on aadress, millega masin internetis paistab.

Ava **EC2**, vasakult **Instances**, ja vajuta **Launch instance**. Joonisel 3.1 on vorm ja see, mida igasse plokki valid.

<figure style="max-width:690px;margin:.8em auto" class="lx" markdown="0">
<svg viewBox="0 0 690 400" role="img" aria-label="Launch instance vormi plokid ülevalt alla ja mida igasse kirjutad: nimi, AMI, tüüp, võtmepaar, võrk, ketas ja user data" xmlns="http://www.w3.org/2000/svg">
<style>.lx svg{width:100%;height:auto;font-family:var(--md-text-font-family,sans-serif)}.lx .box{fill:var(--md-code-bg-color);stroke:var(--md-default-fg-color--lighter);stroke-width:1.2}.lx .hi{fill:var(--md-primary-fg-color);fill-opacity:.16;stroke:var(--md-primary-fg-color);stroke-width:1.5}.lx .ok{fill:#2e7d32;fill-opacity:.14;stroke:#2e7d32;stroke-width:1.3}.lx .bad{fill:#c62828;fill-opacity:.12;stroke:#c62828;stroke-width:1.3}.lx .t{fill:var(--md-default-fg-color);font-size:15px;font-weight:700}.lx .b{fill:var(--md-default-fg-color);font-size:14.5px;font-weight:600}.lx .s{fill:var(--md-default-fg-color--light);font-size:13px}.lx .c{fill:var(--md-default-fg-color);font-size:12.5px;font-family:var(--md-code-font-family,monospace)}.lx .w{fill:var(--md-accent-fg-color);font-size:13.5px;font-weight:700}.lx .a{stroke:var(--md-default-fg-color--light);stroke-width:1.5;fill:none}.lx .d{stroke-dasharray:4 3}.lx .h{fill:var(--md-default-fg-color--light)}</style>
<defs><marker id="lxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<rect class="box" x="10" y="10" width="440" height="380" rx="8"/>
<rect x="10" y="10" width="440" height="30" rx="8" fill="#232f3e"/>
<text x="25" y="30" style="font-size:13px;fill:#fff;font-weight:700">Launch an instance</text>
<rect class="box" x="25" y="52" width="410" height="32" rx="4"/>
<text class="b" x="35" y="73" text-anchor="start">Name and tags</text>
<line class="a d" x1="440" y1="68" x2="478" y2="68"/>
<text class="s" x="485" y="73" text-anchor="start">veeb-1</text>
<rect class="box" x="25" y="92" width="410" height="32" rx="4"/>
<text class="b" x="35" y="113" text-anchor="start">Application and OS Images</text>
<line class="a d" x1="440" y1="108" x2="478" y2="108"/>
<text class="s" x="485" y="113" text-anchor="start">Amazon Linux 2023</text>
<rect class="box" x="25" y="132" width="410" height="32" rx="4"/>
<text class="b" x="35" y="153" text-anchor="start">Instance type</text>
<line class="a d" x1="440" y1="148" x2="478" y2="148"/>
<text class="s" x="485" y="153" text-anchor="start">t3.micro</text>
<rect class="box" x="25" y="172" width="410" height="32" rx="4"/>
<text class="b" x="35" y="193" text-anchor="start">Key pair</text>
<line class="a d" x1="440" y1="188" x2="478" y2="188"/>
<text class="s" x="485" y="193" text-anchor="start">Proceed without a key pair</text>
<rect class="box" x="25" y="212" width="410" height="32" rx="4"/>
<text class="b" x="35" y="233" text-anchor="start">Network settings</text>
<line class="a d" x1="440" y1="228" x2="478" y2="228"/>
<text class="s" x="485" y="233" text-anchor="start">avalik IP sees, veeb-sg port 80</text>
<rect class="box" x="25" y="252" width="410" height="32" rx="4"/>
<text class="b" x="35" y="273" text-anchor="start">Configure storage</text>
<line class="a d" x1="440" y1="268" x2="478" y2="268"/>
<text class="s" x="485" y="273" text-anchor="start">8 GiB gp3, vaikimisi</text>
<rect class="box" x="25" y="292" width="410" height="32" rx="4"/>
<text class="b" x="35" y="313" text-anchor="start">Summary</text>
<line class="a d" x1="440" y1="308" x2="478" y2="308"/>
<text class="s" x="485" y="313" text-anchor="start">Number of instances: 1</text>
<rect x="300" y="340" width="0" height="0"/>
<rect x="280" y="340" width="155" height="34" rx="6" fill="#ec7211"/>
<text x="357" y="362" text-anchor="middle" style="font-size:14px;fill:#fff;font-weight:700">Launch instance</text>
</svg>
<figcaption>Joonis 3.1. Launch instance vorm: mida kuhu valid (Talvik, 2026).</figcaption>
</figure>

- **Name**: `veeb-1`;
- **Application and OS Images**: **Amazon Linux 2023**, vaikimisi valik;
- **Instance type**: `t3.micro`;
- **Key pair name**: jäta tühjaks. Kui vajutad lõpus **Launch instance**, küsib AWS hüpikaknas võtme kohta: vali **Proceed without key pair** ja vajuta uuesti **Launch instance**. SSH-võtit pole vaja, masinasse saad järgmises praktikumis brauseri kaudu;
- **Default AWS service access**: jäta märkimata. See annaks masinale kohe valmis IAM-rolli. Praktikumis 2 teed rolli ise ja näed, mis juhtub, kui rolli pole;
- **Network settings**: vajuta **Edit**. **Auto-assign public IP**: **Enable**. Vali **Create security group**, nimi `veeb-sg`, kirjeldus „Veebiserver“. Eemalda SSH reegel ja lisa reegel **HTTP**, allikas **Anywhere**. Õppimiseks sobib see nii, töökohas kasutatakse HTTPS-i (port 443) ja vajadusel piiratakse allikaid. Järgmises praktikumis paned masinasse veebiserveri ja siis on port 80 juba lahti;
- ülejäänu jäta vaikimisi.

??? info "Mis on plokis Advanced details"
    Enamik välju jääb vaikimisi. Mõned on seotud loenguga:

    | Väli | Mis see on | Praktikumis |
    |---|---|---|
    | **IAM instance profile** | masina roll | tühi, rolli lisad praktikumis 2 |
    | **Credit specification** | `t3` masin võib lühiajaliselt kasutada rohkem protsessorit. **Unlimited** lubab seda piiramatult lisatasu eest, **Standard** mitte | vali **Standard**, siis lisatasu ei teki |
    | **Purchasing option** | hinnamudel: vaikimisi On-Demand, **Spot instances** on odavam, aga AWS võib masina ära võtta (loengu osa 6) | jäta **None** |
    | **Detailed CloudWatch monitoring** | mõõdikud iga minuti asemel iga 5 minuti järel, maksab lisaks | jäta valimata |
    | **Tenancy** | kas masin jagab füüsilist serverit teistega (**Shared**) või on serveris üksi (**Dedicated**, kallis) | jäta vaikimisi |
    | **Termination protection** | kaitse kogemata kustutamise eest | lülitad sisse sammus 6.2 |
    | **User data** | skript, mille masin käivitab esimesel käivitusel | tühi, vaata lisaülesannet 1 |

Vajuta **Launch instance**. Juhend piltidega: [EC2 masina käivitamine](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-launch-instance-wizard.html).

??? success "Oodatav tulemus"
    Loendis **Instances** on `veeb-1`, olek **Running** ja veerus **Status check** mõne minuti pärast `3/3 checks passed`.

Nimed `veeb-1` ja `veeb-sg` on olulised, sest K5-s leiad ressursid nende järgi ja impordid need koodi.

### 3.2 Masina andmed

Vali `veeb-1` ja vaata allpool vahelehti **Details**, **Security**, **Networking** ja **Storage**. Leia:

- masina ID (`i-0…`);
- tsoon (**Availability Zone**);
- avalik ja privaatne IP-aadress;
- turvagrupi reeglid;
- ketta suurus.

<figure style="max-width:690px;margin:.8em auto" class="lx" markdown="0">
<svg viewBox="0 0 690 205" role="img" aria-label="Masina veeb-1 andmed vahelehtedel: tsoon, privaatne ja avalik IP, turvagrupp, ketas ja sildid" xmlns="http://www.w3.org/2000/svg">
<style>.lx svg{width:100%;height:auto;font-family:var(--md-text-font-family,sans-serif)}.lx .box{fill:var(--md-code-bg-color);stroke:var(--md-default-fg-color--lighter);stroke-width:1.2}.lx .hi{fill:var(--md-primary-fg-color);fill-opacity:.16;stroke:var(--md-primary-fg-color);stroke-width:1.5}.lx .ok{fill:#2e7d32;fill-opacity:.14;stroke:#2e7d32;stroke-width:1.3}.lx .bad{fill:#c62828;fill-opacity:.12;stroke:#c62828;stroke-width:1.3}.lx .t{fill:var(--md-default-fg-color);font-size:15px;font-weight:700}.lx .b{fill:var(--md-default-fg-color);font-size:14.5px;font-weight:600}.lx .s{fill:var(--md-default-fg-color--light);font-size:13px}.lx .c{fill:var(--md-default-fg-color);font-size:12.5px;font-family:var(--md-code-font-family,monospace)}.lx .w{fill:var(--md-accent-fg-color);font-size:13.5px;font-weight:700}.lx .a{stroke:var(--md-default-fg-color--light);stroke-width:1.5;fill:none}.lx .d{stroke-dasharray:4 3}.lx .h{fill:var(--md-default-fg-color--light)}</style>
<defs><marker id="lxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<rect class="hi" x="250" y="70" width="190" height="60" rx="6"/><text class="b" x="345.0" y="97.0" text-anchor="middle">veeb-1</text><text class="s" x="345.0" y="113.0" text-anchor="middle">i-0abc…</text>
<rect class="box" x="10" y="10" width="180" height="46" rx="6"/><text class="b" x="100.0" y="30.0" text-anchor="middle">Tsoon</text><text class="s" x="100.0" y="46.0" text-anchor="middle">nt eu-north-1a</text>
<rect class="box" x="10" y="80" width="180" height="46" rx="6"/><text class="b" x="100.0" y="100.0" text-anchor="middle">Privaatne IP</text><text class="s" x="100.0" y="116.0" text-anchor="middle">172.31.x.x</text>
<rect class="ok" x="10" y="150" width="180" height="46" rx="6"/><text class="b" x="100.0" y="170.0" text-anchor="middle">Avalik IP</text><text class="s" x="100.0" y="186.0" text-anchor="middle">13.48.x.x</text>
<rect class="bad" x="500" y="10" width="180" height="46" rx="6"/><text class="b" x="590.0" y="30.0" text-anchor="middle">Turvagrupp</text><text class="s" x="590.0" y="46.0" text-anchor="middle">veeb-sg: port 80</text>
<rect class="box" x="500" y="80" width="180" height="46" rx="6"/><text class="b" x="590.0" y="100.0" text-anchor="middle">Ketas</text><text class="s" x="590.0" y="116.0" text-anchor="middle">8 GiB gp3</text>
<rect class="box" x="500" y="150" width="180" height="46" rx="6"/><text class="b" x="590.0" y="170.0" text-anchor="middle">Sildid</text><text class="s" x="590.0" y="186.0" text-anchor="middle">Kursus, Keskkond</text>
<line class="a" x1="190" y1="33" x2="248" y2="85" marker-end="url(#lxa)"/>
<line class="a" x1="190" y1="103" x2="248" y2="100" marker-end="url(#lxa)"/>
<line class="a" x1="190" y1="173" x2="248" y2="118" marker-end="url(#lxa)"/>
<line class="a" x1="500" y1="33" x2="442" y2="85" marker-end="url(#lxa)"/>
<line class="a" x1="500" y1="103" x2="442" y2="100" marker-end="url(#lxa)"/>
<line class="a" x1="500" y1="173" x2="442" y2="118" marker-end="url(#lxa)"/>
</svg>
<figcaption>Joonis 3.2. Mida masina vahelehtedelt leiad (Talvik, 2026).</figcaption>
</figure>

??? success "Oodatav tulemus"
    ID algab `i-0`, tsoon on näiteks `eu-north-1a`. Avalik IP on internetis nähtav, privaatne IP algab `172.31.` ja on ainult AWS-i võrgus. Turvagrupp lubab sisse ainult porti 80. Ketas on 8 GiB.

??? question "Kontrolli ennast"
    Miks on masinal kaks IP-aadressi?

    ??? success "Vastus"
        Privaatse aadressiga suhtlevad masinad omavahel AWS-i võrgus. Avalik aadress on vajalik, et masin oleks internetist kättesaadav. Andmebaasil avalikku aadressi tavaliselt ei ole.

### 3.3 Sildid

Silt (tag) on võti ja väärtus, mille paned ressursile. Siltide järgi leiad ressursse, jagad kulu ja K5-s haldad masinaid korraga ([sildid](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_Tags.html)).

Vali `veeb-1`, vaheleht **Tags → Manage tags** ja lisa:

- `Kursus` = `pilveteenused`
- `Keskkond` = `test`
- `Omanik` = sinu kasutajanimi

??? success "Oodatav tulemus"
    Masinal on neli silti: `Name` ja kolm uut. **Instances** loendis saad otsinguribal filtreerida näiteks `Keskkond = test`.

## Osa 4 · Masina jälgimine

Masinasse sisse veel ei saa: SSH-võtit pole ja port 22 on kinni. Konsool näitab siiski palju.

### 4.1 Süsteemilogi ja ekraanipilt

Vali `veeb-1` ja **Actions → Monitor and troubleshoot → Get system log**. Logi on see, mida masin kirjutab käivitumisel ekraanile. Leia logist Amazon Linuxi versioon ja rida, kus `cloud-init` lõpetab. Siis vali **Get instance screenshot**.

??? success "Oodatav tulemus"
    Logi lõpus on rida `Cloud-init ... finished at ...`. Ekraanipildil on Linuxi sisselogimisaken, nagu oleks masinal monitor ([masinale ei pääse ligi](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/troubleshoot-unreachable-instance.html)).

### 4.2 Olekukontrollid ja mõõdikud

Ava vaheleht **Status and alarms**, siis **Monitoring**. Vaata graafikuid **CPU utilization** ja **Network in**. Andmed tulevad viieminutilise viivitusega ([mõõdikud](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/viewing_metrics_with_cloudwatch.html)).

??? question "Kontrolli ennast"
    Mis vahe on **System status check** ja **Instance status check** vahel?

    ??? success "Vastus"
        System status check kontrollib AWS-i poolt: füüsilist serverit ja võrku. Kui see ebaõnnestub, on viga pakkuja poolel ja aitab masina seiskamine ja käivitamine, sest siis kolib masin teise serverisse. Instance status check kontrollib sinu operatsioonisüsteemi: näiteks täis ketast või vigast seadistust.

## Osa 5 · Seiskamine ja käivitamine


Kirjuta üles masina avalik IP. Vali **Instance state → Stop instance**, oota olekut **Stopped**, siis **Start instance** ([masina elutsükkel](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-lifecycle.html)).

**Mõtle enne:** mis on pärast käivitamist teistsugune?

??? success "Oodatav tulemus"
    Avalik IP on uus. Masina ID, ketas, tsoon ja sildid on samad. Sellepärast ei anta kasutajale masina IP-d, vaid nimi või koormusjaoturi aadress (praktikum 2).

## Osa 6 · Suurus, kaitse ja lisaketas

### 6.1 Masina suuruse muutmine

Kui masinal jääb mälu väheks, saab tüüpi muuta ilma uut masinat tegemata. Selleks peab masin seisma ([suuruse muutmine](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-resize.html)).

1. Seiska `veeb-1`.
2. **Actions → Instance settings → Change instance type**, vali `t3.small` ja vajuta **Change**.
3. Käivita masin ja vaata vahelehelt **Details**, mis tüüp on.
4. Muuda tüüp tagasi `t3.micro`-ks samamoodi.

??? success "Oodatav tulemus"
    Pärast käivitamist on tüüp `t3.small`, masina ID ja ketas on samad. Tagasi muutmisel jälle `t3.micro`.

??? question "Kontrolli ennast"
    Miks ei saa töötava masina tüüpi muuta?

    ??? success "Vastus"
        Uus tüüp tähendab teist füüsilist serverit, kus on rohkem protsessoreid ja mälu. Masin tuleb peatada, et AWS saaks selle teise serverisse käivitada. Seda nimetatakse **vertikaalseks skaleerimiseks**. Masinate lisamine on **horisontaalne skaleerimine**, seda teed järgmises praktikumis.

### 6.2 Kaitse kogemata kustutamise eest

Vali `veeb-1` ja **Actions → Instance settings → Change termination protection**, märgi **Enable** ja salvesta. Proovi nüüd masinat kustutada: **Instance state → Terminate instance** ([kustutamise kaitse](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_ChangingDisableAPITermination.html)).

??? success "Oodatav tulemus"
    AWS annab vea, et masinal on kustutamise kaitse. Masin jääb tööle. Kaitse jääb sisse, sest `veeb-1` on vaja järgmistes kohtumistes.

### 6.3 Lisaketas

Andmed hoitakse tavaliselt operatsioonisüsteemist eraldi kettal. Siis saab ketta teise masinasse tõsta või eraldi varundada ([ketta loomine](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-creating-volume.html)).

1. Vaata `veeb-1` vahelehelt **Details** tema tsoon.
2. Ava **EC2 → Volumes → Create volume**. Tüüp `gp3`, suurus `2` GiB, **Availability Zone** sama mis `veeb-1`-l. Lisa silt `Name` = `veeb-andmed`.
3. Vali uus ketas ja **Actions → Attach volume**, masin `veeb-1`.

??? success "Oodatav tulemus"
    Ketas `veeb-andmed` on olekus **In-use**. Masina vahelehel **Storage** on kaks ketast. Järgmises praktikumis vormindad selle terminalis ja võtad kasutusele.

??? question "Kontrolli ennast"
    Proovi teha ketas teises tsoonis ja lisada see `veeb-1`-le. Mis juhtub ja miks?

    ??? success "Vastus"
        Teises tsoonis ketast masinate loendis ei pakuta. EBS-ketas on ühes tsoonis ja seda saab lisada ainult sama tsooni masinale. Teise tsooni saab ketta viia snapshot'i kaudu (praktikum 2).

### 6.4 Masin taastab end ise

Kui füüsiline server, millel masin töötab, läheb katki, ebaõnnestub **System status check**. Alarm võib siis masina automaatselt teise serverisse taastada ([alarmi tegevused](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/UsingAlarmActions.html)).

Vali `veeb-1`, vaheleht **Status and alarms → Manage CloudWatch alarms → Create an alarm**:

- **Alarm action**: **Recover**;
- **Alarm thresholds**: **Status check failed: system**, 2 järjestikust perioodi 1 minut;
- **Alarm name**: `veeb-1-taastamine`.

??? success "Oodatav tulemus"
    **CloudWatch → Alarms** all on `veeb-1-taastamine` olekus **OK**. Kümme alarmi on Free planil tasuta.

## Osa 7 · Ekraanipilt

Lisa masinate loendisse veerg **Availability Zone**, kui seda pole (hammasrattaikoon tabeli kohal). Tee ekraanipilt loendist, kus on näha `veeb-1`, tema olek, tsoon ja tüüp. Windowsis teeb ekraanipildi klahvikombinatsioon ++win+shift+s++.

Ava **Billing and Cost Management → Free plan** ja vaata, kui palju krediiti kulus. Masin `veeb-1` jääb järgmiseks praktikumiks alles. Kui täna rohkem ei jätka, seiska see: **Instance state → Stop instance**.

## Töö esitamine

Esitad ekraanipildi `01-masinad.png`. Kuidas repositoorium tekib ja kuidas faili üles laadida, on lehel [Töö esitamine](../esitamine.md).


Tulemuse näed Classroom 50-s.

## Lisaülesanded

??? example "1 · Veebiserver user data skriptiga"
    Masinale saab loomisel kaasa anda skripti, mille see käivitab esimesel käivitusel. Seda nimetatakse **user data**. Tee masin `veeb-3` nagu `veeb-1`, aga väljale **Advanced details → User data** kleebi allolev skript. Ava paari minuti pärast brauseris `http://<avalik-IP>`. Kustuta masin pärast.

    ??? example "Skript ja selgitus rida-realt"
        ```bash
        #!/bin/bash
        dnf install -y nginx # (1)!
        TOKEN=$(curl -s -X PUT "http://169.254.169.254/latest/api/token" -H "X-aws-ec2-metadata-token-ttl-seconds: 300") # (2)!
        AZ=$(curl -s -H "X-aws-ec2-metadata-token: $TOKEN" http://169.254.169.254/latest/meta-data/placement/availability-zone) # (3)!
        ID=$(curl -s -H "X-aws-ec2-metadata-token: $TOKEN" http://169.254.169.254/latest/meta-data/instance-id) # (4)!
        cat > /usr/share/nginx/html/index.html <<EOF
        <h1>Tere pilvest!</h1>
        <p>Masin $ID, tsoon $AZ.</p>
        EOF
        systemctl enable --now nginx # (5)!
        ```

        1. Paigaldab veebiserveri nginx. Amazon Linux kasutab paketihaldurit `dnf` nagu AlmaLinux.
        2. Küsib metaandmete teenuselt ajutise võtme, mis kehtib 300 sekundit. Ilma võtmeta teenus ei vasta, see kaitseb masinat ([IMDSv2](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-instance-metadata-service.html)).
        3. Küsib võtmega masina tsooni, näiteks `eu-north-1b`, ja paneb selle muutujasse `AZ`.
        4. Küsib võtmega masina ID, näiteks `i-0abc…`, ja paneb selle muutujasse `ID`.
        5. Käivitab nginxi kohe ja lülitab sisse ka järgmisteks käivitusteks.

        Read `cat > … <<EOF` kuni `EOF` kirjutavad lehe faili `index.html`. Muutujate `$ID` ja `$AZ` asemele tulevad masina andmed.

??? example "2 · Sama masin käsurealt"
    Konsoolis lõid neli asja: turvagrupi, reegli, masina ja user data skripti. CloudShellis teed need käskudega. Võrdle pärast: mis oli konsoolis lihtsam ja mis käsureal?

    Konsoolis tegid masina kümne klõpsuga. Käsurealt teed sama mõne käsuga, mida saab salvestada, korrata ja skripti panna. Iga konsooli nupp kutsub tegelikult AWS-i API-t ja `aws` käsk kutsub sama API-t.

    **CloudShell**

    Ava CloudShell konsooli ülaribal ikoonist `>_` või otsingust. CloudShellis on `aws` käsk juba sinu kasutajaga sisse logitud ja regioon on sama, mis konsoolis. Kodukaust jääb alles ka järgmisel avamisel.

    ```bash
    aws sts get-caller-identity
    aws configure get region
    mkdir -p ~/k01/logid && cd ~/k01
    ```

    ??? success "Oodatav tulemus"
        Väljundis `Arn` on `assumed-role/AccountFullAccessRole` ja regioon on `eu-north-1`.

    ??? warning "Kui regioon on tühi või muu"
        Vali konsooli paremas ülanurgas **Europe (Stockholm)** ja ava CloudShell uuesti. CloudShell töötab regioonis, mis oli valitud selle avamisel.

    **Skript failina**

    Sama user data skript läheb nüüd faili, sest käsk loeb selle failist.

    ```bash
    cat > user-data.sh <<'SKRIPT'
    #!/bin/bash
    dnf install -y nginx
    TOKEN=$(curl -s -X PUT "http://169.254.169.254/latest/api/token" -H "X-aws-ec2-metadata-token-ttl-seconds: 300")
    AZ=$(curl -s -H "X-aws-ec2-metadata-token: $TOKEN" http://169.254.169.254/latest/meta-data/placement/availability-zone)
    ID=$(curl -s -H "X-aws-ec2-metadata-token: $TOKEN" http://169.254.169.254/latest/meta-data/instance-id)
    cat > /usr/share/nginx/html/index.html <<EOF
    <h1>Tere pilvest!</h1>
    <p>Masin $ID, tsoon $AZ.</p>
    EOF
    systemctl enable --now nginx
    SKRIPT
    head -3 user-data.sh
    ```

    ??? success "Oodatav tulemus"
        Skripti kolm esimest rida: `#!/bin/bash`, `dnf install -y nginx` ja rida, mis algab `TOKEN=`.

    Jutumärkides `'SKRIPT'` tähendab, et CloudShell ei asenda faili kirjutamisel muutujaid `$TOKEN` ja `$ID`. Need täidab masin ise käivitusel.

    **Security group**

    Konsoolis tegid grupi ja reegli ühes vaates. Käsureal on need kaks käsku. Grupi ID salvestad muutujasse, sest järgmised käsud vajavad seda.

    ```bash
    SG=$(aws ec2 create-security-group --group-name veeb-cli \
      --description "K1 veebiserver" --query GroupId --output text)
    aws ec2 authorize-security-group-ingress --group-id "$SG" \
      --protocol tcp --port 80 --cidr 0.0.0.0/0
    echo "SG=$SG" > ids.env
    ```

    ??? success "Oodatav tulemus"
        Teine käsk näitab JSON-i, kus on `"Return": true` ja reegel pordiga 80. Failis `ids.env` on rida `SG=sg-0…`.

    **Masin**

    Amazon Linux 2023 masinakujutise ehk **AMI** ID on igas regioonis erinev ja muutub iga uuendusega. Seepärast küsid uusima ID Systems Manageri teenusest Parameter Store, käsuga `aws ssm get-parameter`, mitte ei kirjuta seda käsitsi.

    ```bash
    AMI=$(aws ssm get-parameter \
      --name /aws/service/ami-amazon-linux-latest/al2023-ami-kernel-default-x86_64 \
      --query Parameter.Value --output text)
    ID=$(aws ec2 run-instances --image-id "$AMI" --instance-type t3.micro \
      --security-group-ids "$SG" --user-data file://user-data.sh \
      --tag-specifications 'ResourceType=instance,Tags=[{Key=Name,Value=veeb-cli}]' \
      --query 'Instances[0].InstanceId' --output text)
    echo "ID=$ID" >> ids.env
    aws ec2 wait instance-running --instance-ids "$ID"
    IP=$(aws ec2 describe-instances --instance-ids "$ID" \
      --query 'Reservations[0].Instances[0].PublicIpAddress' --output text)
    echo "$IP"
    ```

    Võti `--query` valib JSON-vastusest ühe välja ja `--output text` annab selle ilma jutumärkideta. Käsk `aws ec2 wait` ootab, kuni masin on olekus `running`.

    ??? success "Oodatav tulemus"
        Viimane rida on avalik IP-aadress, näiteks `13.48.x.x`. Konsooli **Instances** loendis on nüüd kaks masinat: `veeb-1` ja `veeb-cli`.

    ??? warning "Kui run-instances annab vea"
        - `InvalidParameterValue` ja `user-data`: failinimi peab olema kujul `file://user-data.sh` ja käsk tuleb käivitada kaustas `~/k01`.
        - `InvalidGroup.NotFound`: muutuja `SG` on tühi, sest CloudShell avati vahepeal uuesti. Loe ID-d tagasi käsuga `source ids.env`.
        - `VcpuLimitExceeded` või `Unsupported`: Free plan lubab ainult väikesi masinatüüpe. Kontrolli, et tüüp on `t3.micro`.

    **Leht ja masinate loend**

    nginx'i paigaldus võtab pärast käivitust umbes minuti. `curl` proovib uuesti iga kümne sekundi järel, kuni leht vastab.

    ```bash
    curl -s --retry 12 --retry-delay 10 --retry-all-errors "http://$IP" | tee logid/01-leht.txt
    aws ec2 describe-instances --filters "Name=tag:Name,Values=veeb-*" "Name=instance-state-name,Values=pending,running,stopping,stopped" \
      --query 'Reservations[].Instances[].[Tags[?Key==`Name`]|[0].Value,InstanceId,State.Name,Placement.AvailabilityZone,PublicIpAddress]' \
      --output table | tee logid/02-masinad.txt
    ```

    ??? success "Oodatav tulemus"
        Esimene käsk näitab HTML-i lehest „Tere pilvest!“. Tabelis on kaks masinat olekus `running`, mõlemal tsoon ja avalik IP-aadress.

    ??? question "Kontrolli ennast"
        Konsoolis ja käsureal lõid sama masina. Kumb viis sobib, kui sul on vaja homme luua kümme sellist masinat?

        ??? success "Vastus"
            Käsurida. Käsud on kirjas ja neid saab korrata või skripti panna. Konsoolis peaks iga masina jaoks samad väljad uuesti täitma ja eksimise võimalus on iga kord olemas.

    Pärast kustuta masin `veeb-cli` ja selle turvagrupp, `veeb-1` jääb alles. Turvagruppi saab kustutada alles siis, kui masin on kustutatud:

    ```bash
    source ids.env
    aws ec2 terminate-instances --instance-ids "$ID" --output text > /dev/null
    aws ec2 wait instance-terminated --instance-ids "$ID"
    aws ec2 delete-security-group --group-id "$SG"
    ```

??? example "3 · Sama veebileht PaaS-is: Elastic Beanstalk"
    Elastic Beanstalk on AWS-i PaaS: annad rakenduse, AWS teeb ise masina, koormusjaoturi ja skaleerimise ([alustamine](https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/GettingStarted.html)). Ava **Elastic Beanstalk → Create application**, platvorm **Python**, rakendus **Sample application**, **Single instance (free tier eligible)**. Ava loodud aadress brauseris. Vaata siis **EC2 → Instances**: mida Beanstalk sinu eest lõi? Kustuta lõpuks kogu keskkond (**Actions → Terminate environment**).

    ??? success "Vastus"
        Beanstalk lõi EC2 masina, turvagrupi ja Auto Scaling grupi. Sina neid ei seadistanud. See on IaaS-i ja PaaS-i vahe.

??? example "4 · Lihtne server: Lightsail"
    Lightsail on lihtsustatud virtuaalserver kuutasuga, kus võrk, IP ja tulemüür on ühel lehel ([Lightsail](https://docs.aws.amazon.com/lightsail/latest/userguide/what-is-amazon-lightsail.html)). Tee **Lightsail → Create instance** odavaim Linuxi server ja võrdle EC2-ga: mida saad valida, mida mitte, kuidas makstakse? Kustuta server lõpuks.

??? example "5 · Hind enne masinat"
    Ava [AWS Pricing Calculator](https://calculator.aws/), vali EC2, regioon `eu-north-1`, tüüp `t3.micro` ja kasutus 24 tundi päevas terve kuu. Lisa avalik IPv4-aadress ja 8 GB ketas. Võrdle sama masinaga Azure'i ([kalkulaator](https://azure.microsoft.com/pricing/calculator/), `B1s`) ja Google Cloudis ([kalkulaator](https://cloud.google.com/products/calculator), `e2-micro`) Rootsi või Soome regioonis.

??? example "6 · Sama masin Azure'is või Google Cloudis"
    Kui sul on Azure'i või Google Cloudi konto, loo sama masin seal. Azure'is on turvagrupi vaste **Network security group** ja user data vaste **Custom data**, Google Cloudis **firewall rule** ja **startup script**. Kustuta masin pärast lehe kontrollimist.
