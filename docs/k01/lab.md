---
tags:
  - AWS
  - EC2
  - Praktikum
---

# Praktikum: esimene masin konsoolis

Täna lood AWS-i veebikonsoolis oma esimese virtuaalmasina `veeb-1`, logid sellesse SSH-ga ja haldad seda edasi CloudShellis käsurealt. Vaatad, kust masina saab, millest see koosneb, mida see maksab ja mis juhtub, kui seda seisata. Proovid masina suuruse muutmist, lisaketast ja automaatset taastamist.

## Algseis ja tulemus

Sul on AWS-i konto Free planiga ja brauser. Midagi ei pea oma arvutisse paigaldama.

??? info "Versioonid"
    Amazon Linux 2023, `t3.micro`, regioon `eu-north-1` (Stockholm).

    Dokumentatsioon: [EC2 kasutusjuhend](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/), [CloudShell](https://docs.aws.amazon.com/cloudshell/latest/userguide/).

Sinu ülesanne:

- kontrollida kontot: kaheastmeline kinnitamine, eelarvehäired ja regioon;
- leida konsoolist regioonid, tsoonid, masina tüübid ja Free plani jääk;
- luua masin `veeb-1` ja turvagrupp `veeb-sg` ning lisada sildid;
- leida masin CloudShellis siltide järgi ja vaadata selle olekut;
- logida SSH-ga oma arvutist sisse ja sulgeda siis port 22;
- muuta käsurealt masina suurust, lisada kustutamise kaitse, lisaketas ja taastamise alarm;
- esitada CloudShellis tehtud tõend `logid/01-masinad.txt`.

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
- **Key pair name**: vajuta **Create new key pair**, nimi `veeb-voti`, tüüp **ED25519**, vorming **.pem**. Brauser laadib alla faili `veeb-voti.pem`: see on sinu privaatne võti ja seda ei saa hiljem uuesti alla laadida. Osas 5 logid sellega SSH-ga sisse;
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

## Osa 4 · CloudShell: masin käsurealt

Konsoolis tegid masina klõpsudega. Edasine töö käib käsureal, nagu süsteemiadministraatori igapäevatöö. **CloudShell** on brauseris töötav Linuxi terminal, kus AWS CLI on juba sinu kasutajaga sisse logitud ([CloudShell](https://docs.aws.amazon.com/cloudshell/latest/userguide/welcome.html)). Ava see konsooli alt vasakult nupuga **CloudShell**.

### 4.1 Leia masin siltide järgi

Ühes kontos võib olla sadu masinaid. Neid otsitakse siltide järgi, mitte ID järgi. Salvesta masina andmed muutujatesse ja faili `k01.env`, sest CloudShell võib vahepeal sulguda.

```bash
mkdir -p ~/k01/logid && cd ~/k01
ID=$(aws ec2 describe-instances --filters Name=tag:Name,Values=veeb-1 Name=instance-state-name,Values=running \
  --query 'Reservations[0].Instances[0].InstanceId' --output text)
SG=$(aws ec2 describe-instances --instance-ids $ID --query 'Reservations[0].Instances[0].SecurityGroups[0].GroupId' --output text)
IP=$(aws ec2 describe-instances --instance-ids $ID --query 'Reservations[0].Instances[0].PublicIpAddress' --output text)
printf 'ID=%s\nSG=%s\nIP=%s\n' $ID $SG $IP | tee k01.env
aws ec2 describe-instances --filters Name=tag:Kursus,Values=pilveteenused \
  --query 'Reservations[].Instances[].[Tags[?Key==`Name`]|[0].Value,InstanceId,InstanceType,State.Name,Placement.AvailabilityZone,PublicIpAddress]' \
  --output table | tee logid/01-masinad.txt
```

Võti `--query` valib JSON-vastusest vajalikud väljad ja `--output table` teeb neist tabeli. Kui CloudShell vahepeal sulgub, alustab uus seanss kodukaustast ja muutujad on tühjad. Mine tagasi kausta ja loe muutujad uuesti: `cd ~/k01 && source k01.env`. Muidu ei lähe järgmiste käskude väljund faili `logid/01-masinad.txt`.

??? success "Oodatav tulemus"
    `k01.env` failis on masina ID `i-0…`, turvagrupi ID `sg-0…` ja avalik IP. Tabelis on rida `veeb-1`, `t3.micro`, `running`, tsoon ja IP.

??? warning "Kui ID on `None`"
    Masinal pole silti `Name=veeb-1` või masin ei tööta. Kontrolli konsoolis nime ja olekut.

### 4.2 Olek ja süsteemilogi

```bash
aws ec2 describe-instance-status --instance-ids $ID \
  --query 'InstanceStatuses[0].[SystemStatus.Status,InstanceStatus.Status]' --output text
aws ec2 get-console-output --instance-id $ID --latest --output text | tail -20
```

??? success "Oodatav tulemus"
    Esimene käsk näitab `ok ok`. Teine näitab masina käivituse viimaseid ridu, nagu oleks masinal monitor: kerneli teated ja `cloud-init` lõpp.

??? question "Kontrolli ennast"
    Mis vahe on **System status** ja **Instance status** vahel?

    ??? success "Vastus"
        System status kontrollib AWS-i poolt: füüsilist serverit ja võrku. Kui see ebaõnnestub, aitab masina seiskamine ja käivitamine, sest siis kolib masin teise serverisse. Instance status kontrollib sinu operatsioonisüsteemi, näiteks täis ketast või vigast seadistust.

## Osa 5 · SSH oma arvutist

Linuxi serverisse logitakse tavaliselt SSH-ga. Selleks on vaja avatud porti 22 ja võtmepaari: avalik võti on masinas, privaatne võti on sinu arvutis failis `veeb-voti.pem` (samm 3.1). Selle osa teed oma arvuti terminalis, mitte CloudShellis.

### 5.1 Ava port 22 ainult endale

Port 22 kõigile lahti olla ei tohi: robotid proovivad seda pidevalt. Ava konsoolis **EC2 → Security Groups → veeb-sg → Edit inbound rules → Add rule**: **Type** `SSH`, **Source** **My IP**. Vajuta **Save rules**.

??? success "Oodatav tulemus"
    Turvagrupis on kaks reeglit: HTTP kõikjalt ja SSH ainult sinu aadressilt kujul `x.x.x.x/32`. `/32` tähendab täpselt ühte aadressi.

### 5.2 Logi sisse

Privaatne võti peab olema loetav ainult sulle, muidu SSH keeldub seda kasutamast. Vali masin, vajuta **Connect**, vaheleht **SSH client**: seal on sinu masina jaoks valmis käsk ([SSH-ga ühendamine](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/connect-linux-inst-ssh.html)).

=== "Linux, macOS, WSL"

    ```bash
    mkdir -p ~/.ssh && mv ~/Downloads/veeb-voti.pem ~/.ssh/
    chmod 400 ~/.ssh/veeb-voti.pem
    ssh -i ~/.ssh/veeb-voti.pem ec2-user@<avalik-IP>
    ```

=== "Windows PowerShell"

    Windowsis on SSH klient olemas, eraldi programmi pole vaja.

    ```powershell
    Move-Item $HOME\Downloads\veeb-voti.pem $HOME\.ssh\
    icacls $HOME\.ssh\veeb-voti.pem /inheritance:r /grant:r "$($env:USERNAME):R"
    ssh -i $HOME\.ssh\veeb-voti.pem ec2-user@<avalik-IP>
    ```

Esimesel ühendusel küsib SSH, kas usaldad masinat: kirjuta `yes`.

??? success "Oodatav tulemus"
    Viip muutub kujule `[ec2-user@ip-172-31-… ~]$`. Oled masinas.

??? warning "Kui ühendus ei õnnestu"
    - `Permission denied (publickey)`: vale võtmefail või vale kasutaja. Amazon Linuxi kasutaja on `ec2-user`.
    - `UNPROTECTED PRIVATE KEY FILE`: faili õigused on liiga laiad, korda `chmod 400` või `icacls` käsku.
    - `Connection timed out`: port 22 pole sinu aadressile lahti. Kooli võrgus võib port 22 väljapoole olla kinni, siis kasuta CloudShelli (vihje allpool).

??? tip "Vihje: SSH CloudShellist ajutise võtmega"
    Kui oma arvutist ei saa, logi sisse CloudShellist. **EC2 Instance Connect** saadab masinale ajutise võtme, mis kehtib 60 sekundit ([EC2 Instance Connect](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/connect-linux-inst-eic.html)). Ava port 22 CloudShelli aadressile (`curl -s https://checkip.amazonaws.com`) ja käivita:

    ```bash
    ssh-keygen -t ed25519 -f ~/.ssh/k01 -N '' -q
    aws ec2-instance-connect send-ssh-public-key --instance-id $ID --instance-os-user ec2-user --ssh-public-key file://~/.ssh/k01.pub
    ssh -i ~/.ssh/k01 ec2-user@$IP
    ```

### 5.3 Vaata masinat seestpoolt

Masin saab enda kohta andmeid **metaandmete teenusest** aadressil `169.254.169.254`, mis vastab ainult masina seest. Esimene päring küsib lühiajalise võtme, järgmised kasutavad seda ([metaandmed](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instancedata-data-retrieval.html)).

```bash
whoami; hostname; uptime
df -h /; free -m; ip -br addr
T=$(curl -s -X PUT http://169.254.169.254/latest/api/token -H "X-aws-ec2-metadata-token-ttl-seconds: 60")
for k in instance-id instance-type placement/availability-zone public-ipv4 local-ipv4; do
  echo "$k: $(curl -s -H "X-aws-ec2-metadata-token: $T" http://169.254.169.254/latest/meta-data/$k)"
done
exit
```

??? success "Oodatav tulemus"
    Kasutaja on `ec2-user`, ketas 8 GB, mälu umbes 900 MB. `ip` näitab ainult privaatset aadressi `172.31.…`. Metaandmetes on sama ID, tüüp, tsoon ja avalik IP, mida nägid konsoolis.

??? question "Kontrolli ennast"
    Miks ei ole avalik IP masina enda võrguliidesel?

    ??? success "Vastus"
        Masinal on ainult privaatne aadress. Avaliku aadressi tõlgib AWS-i võrk privaatseks (NAT). Masin teab oma avalikku aadressi ainult metaandmetest.

### 5.4 Sulge port 22

Kui töö masinas on tehtud, eemalda konsoolis turvagrupist `veeb-sg` SSH reegel. Kontrolli CloudShellis:

```bash
aws ec2 describe-security-groups --group-ids $SG --query 'SecurityGroups[0].IpPermissions[].FromPort' --output text | tee -a logid/01-masinad.txt
```

??? success "Oodatav tulemus"
    Ainult `80`. Port 22 on jälle kinni.

??? question "Kontrolli ennast"
    SSH-ga sisselogimiseks oli vaja avada port, teada oma IP-d ja hoida võtmefaili. Mis juhtub, kui serveriruumis on 30 serverit ja 5 administraatorit?

    ??? success "Vastus"
        Igal serveril peab olema iga administraatori võti ja port 22 lubatud kõigilt administraatorite aadressidelt. Kui keegi lahkub või võtmefail läheb kaotsi, tuleb võtmed kõigis serverites vahetada. Järgmises praktikumis teed sama ilma avatud pordi ja võtmeta, Session Manageriga.

## Osa 6 · Masina haldus käsurealt

### 6.1 Seiska, muuda suurust, käivita

<figure style="max-width:690px;margin:.8em auto" class="lx" markdown="0">
<svg viewBox="0 0 690 330" role="img" aria-label="EC2 masina elutsükkel: pending, running, stopping, stopped, shutting-down ja terminated; running ja stopped vahel Stop ja Start" xmlns="http://www.w3.org/2000/svg">
<style>.lx svg{width:100%;height:auto;font-family:var(--md-text-font-family,sans-serif)}.lx .box{fill:var(--md-code-bg-color);stroke:var(--md-default-fg-color--lighter);stroke-width:1.2}.lx .hi{fill:var(--md-primary-fg-color);fill-opacity:.16;stroke:var(--md-primary-fg-color);stroke-width:1.5}.lx .ok{fill:#2e7d32;fill-opacity:.14;stroke:#2e7d32;stroke-width:1.3}.lx .bad{fill:#c62828;fill-opacity:.12;stroke:#c62828;stroke-width:1.3}.lx .t{fill:var(--md-default-fg-color);font-size:15px;font-weight:700}.lx .b{fill:var(--md-default-fg-color);font-size:14.5px;font-weight:600}.lx .s{fill:var(--md-default-fg-color--light);font-size:13px}.lx .c{fill:var(--md-default-fg-color);font-size:12.5px;font-family:var(--md-code-font-family,monospace)}.lx .w{fill:var(--md-accent-fg-color);font-size:13.5px;font-weight:700}.lx .a{stroke:var(--md-default-fg-color--light);stroke-width:1.5;fill:none}.lx .d{stroke-dasharray:4 3}.lx .h{fill:var(--md-default-fg-color--light)}</style>
<defs><marker id="lxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<rect class="box" x="10" y="20" width="110" height="44" rx="6"/><text class="b" x="65.0" y="47.0" text-anchor="middle">AMI</text>
<line class="a" x1="120" y1="42" x2="158" y2="42" marker-end="url(#lxa)"/><text class="s" x="139.0" y="36.0" text-anchor="middle">Launch</text>
<rect class="box" x="160" y="20" width="120" height="44" rx="6"/><text class="b" x="220.0" y="47.0" text-anchor="middle">pending</text>
<line class="a" x1="220" y1="64" x2="220" y2="98" marker-end="url(#lxa)"/>
<rect class="ok" x="160" y="100" width="120" height="44" rx="6"/><text class="b" x="220.0" y="119.0" text-anchor="middle">running</text><text class="s" x="220.0" y="135.0" text-anchor="middle">maksab</text>
<line class="a" x1="280" y1="122" x2="338" y2="122" marker-end="url(#lxa)"/><text class="s" x="309.0" y="116.0" text-anchor="middle">Stop</text>
<rect class="box" x="340" y="100" width="120" height="44" rx="6"/><text class="b" x="400.0" y="127.0" text-anchor="middle">stopping</text>
<line class="a" x1="460" y1="122" x2="518" y2="122" marker-end="url(#lxa)"/>
<rect class="hi" x="520" y="100" width="150" height="44" rx="6"/><text class="b" x="595.0" y="119.0" text-anchor="middle">stopped</text><text class="s" x="595.0" y="135.0" text-anchor="middle">ketas maksab</text>
<path class="a" d="M 595 100 V 42 H 282" marker-end="url(#lxa)"/>
<text class="s" x="440" y="36" text-anchor="middle">Start</text>
<line class="a" x1="220" y1="144" x2="220" y2="178" marker-end="url(#lxa)"/><text class="s" x="220.0" y="155.0" text-anchor="middle">Terminate</text>
<rect class="box" x="160" y="180" width="120" height="44" rx="6"/><text class="b" x="220.0" y="207.0" text-anchor="middle">shutting-down</text>
<line class="a" x1="220" y1="224" x2="220" y2="248" marker-end="url(#lxa)"/>
<rect class="bad" x="160" y="250" width="120" height="44" rx="6"/><text class="b" x="220.0" y="269.0" text-anchor="middle">terminated</text><text class="s" x="220.0" y="285.0" text-anchor="middle">ei maksa</text>
<path class="a" d="M 595 144 V 272 H 282" marker-end="url(#lxa)"/>
<text class="s" x="440" y="266" text-anchor="middle">Terminate</text>
<text class="s" x="10" y="320" text-anchor="start">Seisatud masina saab uuesti käivitada, kustutatud masinat mitte.</text>
</svg>
<figcaption>Joonis 6.1. Masina olekud (Talvik, 2026).</figcaption>
</figure>


Masina tüüpi saab muuta ainult seisatud masinal. Avalik IP muutub seiskamisel, sellepärast küsid selle pärast uuesti ([suuruse muutmine](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-resize.html), [masina elutsükkel](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-lifecycle.html)).

```bash
aws ec2 stop-instances --instance-ids $ID --query 'StoppingInstances[0].CurrentState.Name' --output text
aws ec2 wait instance-stopped --instance-ids $ID
aws ec2 modify-instance-attribute --instance-id $ID --instance-type t3.small
aws ec2 start-instances --instance-ids $ID --query 'StartingInstances[0].CurrentState.Name' --output text
aws ec2 wait instance-running --instance-ids $ID
aws ec2 describe-instances --instance-ids $ID --query 'Reservations[0].Instances[0].[InstanceType,PublicIpAddress]' --output text
```

??? success "Oodatav tulemus"
    Tüüp on `t3.small` ja avalik IP on teine kui enne. Masina ID ja ketas on samad.

Muuda tüüp samamoodi tagasi `t3.micro`-ks: seiska, `modify-instance-attribute` väärtusega `t3.micro`, käivita. `t3.small` ei kuulu Free plani tasuta tüüpide hulka.

??? question "Kontrolli ennast"
    Mis on vertikaalne ja mis horisontaalne skaleerimine?

    ??? success "Vastus"
        Vertikaalne on suurem masin, nagu siin: vajab seiskamist. Horisontaalne on rohkem masinaid koormusjaoturi taga, seda teed järgmises praktikumis.

### 6.2 Kaitse kogemata kustutamise eest

```bash
aws ec2 modify-instance-attribute --instance-id $ID --disable-api-termination
aws ec2 terminate-instances --instance-ids $ID
```

??? success "Oodatav tulemus"
    Teine käsk annab vea `OperationNotPermitted`: masinal on kustutamise kaitse. Kaitse jääb sisse, sest `veeb-1` on vaja järgmistes praktikumides. Välja lülitab selle `--no-disable-api-termination`.

### 6.3 Lisaketas

Andmed hoitakse operatsioonisüsteemist eraldi kettal. Ketas peab olema masinaga samas tsoonis ([ketta loomine](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-creating-volume.html)).

```bash
AZ=$(aws ec2 describe-instances --instance-ids $ID --query 'Reservations[0].Instances[0].Placement.AvailabilityZone' --output text)
VOL=$(aws ec2 create-volume --availability-zone $AZ --size 2 --volume-type gp3 \
  --tag-specifications 'ResourceType=volume,Tags=[{Key=Name,Value=veeb-andmed},{Key=Kursus,Value=pilveteenused}]' \
  --query VolumeId --output text)
echo "VOL=$VOL" >> k01.env
aws ec2 wait volume-available --volume-ids $VOL
aws ec2 attach-volume --volume-id $VOL --instance-id $ID --device /dev/sdf --query State --output text
```

??? success "Oodatav tulemus"
    `attaching`. Konsoolis on masina vahelehel **Storage** nüüd kaks ketast. Järgmises praktikumis vormindad lisaketta ja võtad kasutusele.

??? question "Kontrolli ennast"
    Mis juhtub, kui lood ketta teises tsoonis kui masin?

    ??? success "Vastus"
        `attach-volume` annab vea. EBS-ketas on ühes tsoonis ja seda saab lisada ainult sama tsooni masinale. Teise tsooni saab ketta viia snapshot'i kaudu.

### 6.4 Masin taastab end ise

Kui füüsiline server, millel masin töötab, läheb katki, ebaõnnestub **System status check**. CloudWatchi alarm taastab masina siis automaatselt teises serveris ([taastamine](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-recover.html)).

```bash
aws cloudwatch put-metric-alarm --alarm-name veeb-1-taastamine \
  --namespace AWS/EC2 --metric-name StatusCheckFailed_System --dimensions Name=InstanceId,Value=$ID \
  --statistic Maximum --period 60 --evaluation-periods 2 --threshold 1 --comparison-operator GreaterThanOrEqualToThreshold \
  --alarm-actions arn:aws:automate:eu-north-1:ec2:recover
aws cloudwatch describe-alarms --alarm-names veeb-1-taastamine --query 'MetricAlarms[0].[AlarmName,StateValue]' --output text
```

??? success "Oodatav tulemus"
    `veeb-1-taastamine OK` või esimestel minutitel `INSUFFICIENT_DATA`. Kümme alarmi on Free planil tasuta.

## Osa 7 · Tõend ja seiskamine

Tõendi fail tehakse ühe käsuga uuesti, masina praeguse seisu järgi. See käsk töötab ka siis, kui CloudShell vahepeal sulgus, sest leiab masina nime järgi:

```bash
mkdir -p ~/k01/logid && cd ~/k01
ID=$(aws ec2 describe-instances --filters Name=tag:Name,Values=veeb-1 Name=instance-state-name,Values=running \
  --query 'Reservations[0].Instances[0].InstanceId' --output text)
SG=$(aws ec2 describe-instances --instance-ids $ID --query 'Reservations[0].Instances[0].SecurityGroups[0].GroupId' --output text)
{
  aws ec2 describe-instances --filters Name=tag:Kursus,Values=pilveteenused \
    --query 'Reservations[].Instances[].[Tags[?Key==`Name`]|[0].Value,InstanceId,InstanceType,State.Name,Placement.AvailabilityZone,PublicIpAddress]' \
    --output table
  aws ec2 describe-security-groups --group-ids $SG --query 'SecurityGroups[0].IpPermissions[].FromPort' --output text
  aws ec2 describe-instances --instance-ids $ID \
    --query 'Reservations[0].Instances[0].[InstanceType,State.Name,BlockDeviceMappings[].DeviceName]' --output text
} | tee logid/01-masinad.txt
```

??? success "Oodatav tulemus"
    Tabelis on rida `veeb-1`, `t3.micro`, `running`. Selle all on eraldi rida `80`, siis `t3.micro running` ja kaks ketast, näiteks `/dev/xvda /dev/sdf`.

??? warning "Kui ID on `None`"
    Masin ei tööta. Käivita see konsoolis (**Instance state → Start instance**) ja tee käsk uuesti.

??? warning "Kui real on `22` või ketast on üks"
    Port 22 on veel lahti: tee osa 5.4. Lisaketas puudub: tee osa 6.3. Siis tee tõendi käsk uuesti.

Seiska masin järgmiseks praktikumiks:

```bash
aws ec2 stop-instances --instance-ids $ID --query 'StoppingInstances[0].CurrentState.Name' --output text
```

Ava **Billing and Cost Management → Free plan** ja vaata, kui palju krediiti kulus. Seisatud masin ei maksa tööaja eest, ketas maksab edasi.

## Töö esitamine

Esitad faili `logid/01-masinad.txt`. Laadi see CloudShellist alla (**Actions → Download file**, tee `k01/logid/01-masinad.txt`) ja üles oma repositooriumi kausta `logid`, vaata [Töö esitamine](../esitamine.md).

Praktikum 1 annab 20 punkti 60-st. Automaatkontroll otsib failist:

| Kontroll | Punktid | Kust see tuleb |
|---|---|---|
| fail `logid/01-masinad.txt` on olemas | 5 | |
| masin `veeb-1` tüübiga `t3.micro` ja turvagrupis ainult port `80` | 10 | osad 3 ja 5.4 |
| masinal on kaks ketast | 5 | osad 6.3 ja 7 |

Laboritahvlil on praktikum 1 vahelehel **P1**. Kui kontroll on punane, näitab vihje, mis failist puudub.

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
