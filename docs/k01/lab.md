---
tags:
  - AWS
  - EC2
  - Praktikum
---

# Praktikum: esimene server pilves

Täna teed AWS-is veebiserveri kaks korda: kõigepealt konsoolis hiirega, siis CloudShellis käskudega. Mõlemad masinad paigaldavad esimesel käivitusel nginx'i ja näitavad lehte, kus on masina ID ja käideldavustsoon. Lõpuks kustutad kõik ja kontrollid, et kontole ei jäänud midagi, mis raha maksab.

<figure style="max-width:690px;margin:.8em auto" class="lx" markdown="0">
<svg viewBox="0 0 690 240" role="img" aria-label="Brauser jõuab security groupi kaudu pordile 80, CloudShell loob masina EC2 API kaudu" xmlns="http://www.w3.org/2000/svg">
<style>.lx svg{width:100%;height:auto;font-family:var(--md-text-font-family,sans-serif)}.lx .box{fill:var(--md-code-bg-color);stroke:var(--md-default-fg-color--lighter);stroke-width:1.2}.lx .hi{fill:var(--md-primary-fg-color);fill-opacity:.16;stroke:var(--md-primary-fg-color);stroke-width:1.5}.lx .ok{fill:#2e7d32;fill-opacity:.14;stroke:#2e7d32;stroke-width:1.3}.lx .bad{fill:#c62828;fill-opacity:.12;stroke:#c62828;stroke-width:1.3}.lx .t{fill:var(--md-default-fg-color);font-size:15px;font-weight:700}.lx .b{fill:var(--md-default-fg-color);font-size:14.5px;font-weight:600}.lx .s{fill:var(--md-default-fg-color--light);font-size:13px}.lx .c{fill:var(--md-default-fg-color);font-size:12.5px;font-family:var(--md-code-font-family,monospace)}.lx .w{fill:var(--md-accent-fg-color);font-size:13.5px;font-weight:700}.lx .a{stroke:var(--md-default-fg-color--light);stroke-width:1.5;fill:none}.lx .d{stroke-dasharray:4 3}.lx .h{fill:var(--md-default-fg-color--light)}</style>
<defs><marker id="lxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="h" d="M0,0 L10,5 L0,10 z"/></marker></defs>
<rect class="box" x="10" y="40" width="150" height="56" rx="6"/><text class="b" x="85.0" y="65.0" text-anchor="middle">Sinu brauser</text><text class="s" x="85.0" y="81.0" text-anchor="middle">http://<avalik IP></text>
<rect class="hi" x="10" y="150" width="150" height="56" rx="6"/><text class="b" x="85.0" y="175.0" text-anchor="middle">CloudShell</text><text class="s" x="85.0" y="191.0" text-anchor="middle">aws ec2 run-instances</text>
<rect class="box" x="220" y="10" width="460" height="220" rx="10"/>
<text class="t" x="240" y="32" text-anchor="start">AWS · regioon eu-north-1</text>
<rect class="bad" x="250" y="50" width="170" height="60" rx="6"/><text class="b" x="335.0" y="77.0" text-anchor="middle">security group</text><text class="s" x="335.0" y="93.0" text-anchor="middle">sisse ainult port 80</text>
<rect class="ok" x="480" y="50" width="180" height="160" rx="6"/><text class="b" x="570.0" y="135.0" text-anchor="middle">EC2 t3.micro</text>
<text class="s" x="570" y="110" text-anchor="middle">Amazon Linux 2023</text>
<text class="s" x="570" y="132" text-anchor="middle">user data →</text>
<text class="s" x="570" y="152" text-anchor="middle">nginx, avaleht</text>
<text class="s" x="570" y="172" text-anchor="middle">ID ja tsoon</text>
<rect class="box" x="250" y="150" width="170" height="60" rx="6"/><text class="b" x="335.0" y="177.0" text-anchor="middle">EC2 API</text><text class="s" x="335.0" y="193.0" text-anchor="middle">loob ja kustutab</text>
<line class="a" x1="160" y1="68" x2="248" y2="80" marker-end="url(#lxa)"/><text class="s" x="204.0" y="68.0" text-anchor="middle">HTTP</text>
<line class="a" x1="420" y1="80" x2="478" y2="80" marker-end="url(#lxa)"/>
<line class="a" x1="160" y1="178" x2="248" y2="180" marker-end="url(#lxa)"/><text class="s" x="204.0" y="173.0" text-anchor="middle">API-päring</text>
<line class="a" x1="420" y1="180" x2="478" y2="180" marker-end="url(#lxa)"/>
</svg>
<figcaption>Joonis 1. Mida praktikumis ehitad (Talvik, 2026).</figcaption>
</figure>

## Algseis ja tulemus

Sul on AWS-i konto Free planiga ja brauser. Midagi ei pea oma arvutisse paigaldama: käsud käivitad CloudShellis, mis on brauseris töötav terminal.

Sinu ülesanne:

- teha konto valmis: MFA, IAM-kasutaja `admin`, eelarvehäired ja regioon;
- luua konsoolis veebiserver ja avada selle leht;
- luua sama server CloudShellis AWS CLI käskudega;
- kustutada kõik loodud ressursid ja kontrollida, et midagi ei jäänud;
- laadida kaust `logid` oma repositooriumisse.

Logifaile kontrollib GitHubis automaatkontroll.

??? abstract "Õpiväljundid"
    1. Seadistad AWS-i konto nii, et igapäevane töö ei käi root-kasutajaga ja kulu on jälgitav.
    2. Lood konsoolis EC2 masina, mis seadistab end esimesel käivitusel ise.
    3. Lood sama masina AWS CLI käskudega ja selgitad, mida iga käsk teeb.
    4. Selgitad, mida teevad security group ja user data.
    5. Kustutad kõik loodud ressursid ja kontrollid, et kontol ei maksa midagi.

Proovi iga samm kõigepealt ise. Lahenduse ja oodatava tulemuse ava vajaduse korral.

## Abi ja taastamine

Küsi õpetajalt. Lisa küsimusele käsk ja veateade tekstina. Enne saatmist eemalda konto number, võtmed ja paroolid.

Kui masin ei tööta ja põhjust ei leia, kustuta see (**Instance state → Terminate instance**) ja tee uuesti. Uus masin on minutiga valmis ja vana ei maksa pärast kustutamist midagi.

??? info "Versioonid"
    Amazon Linux 2023, `t3.micro`, regioon `eu-north-1` (Stockholm), AWS CLI 2 CloudShellis.

    Dokumentatsioon: [EC2 kasutusjuhend](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/), [AWS CLI](https://docs.aws.amazon.com/cli/latest/userguide/), [CloudShell](https://docs.aws.amazon.com/cloudshell/latest/userguide/).

## Osa 1 · Konto valmis

Kui tegid konto juba kodus, kontrolli siin ainult tulemust. Kui ei teinud, tee [AWS-i konto juhend](../aws-konto.md) nüüd läbi.

1. Konsooli paremas ülanurgas on `admin @ <konto number>`, mitte root-kasutaja e-posti aadress.
2. **Billing and Cost Management** näitab kaarti **Free plan** krediidi ja päevade jäägiga.
3. **Budgets** all on kaks eelarvet.
4. Regioon paremas ülanurgas on **Europe (Stockholm) eu-north-1**.

??? warning "Kui sisse logitud on root-kasutaja"
    Logi välja ja logi sisse aadressilt, mille kirjutasid üles IAM-kasutaja loomisel (**Console sign-in URL**). Kui aadress kadus, leiad selle root-kasutajana **IAM** avalehelt, rida **Sign-in URL for IAM users**.

## Osa 2 · Veebiserver konsoolis

Kõigepealt teed masina hiirega. Nii näed kõiki valikuid, mida pärast käsureal kirjutad.

### 2.1 Masina skript

**User data** on skript, mille masin käivitab esimesel käivitusel. Selle skriptiga paigaldab masin nginx'i ja kirjutab avalehe. Masina ID ja tsooni küsib skript masina enda metaandmete teenusest aadressil `169.254.169.254`, mis on kättesaadav ainult masina seest.

??? example "Skript: kopeeri see"
    ```bash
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
    ```

Amazon Linux 2023 kasutab paketihaldurit `dnf` nagu AlmaLinux, seega on käsud tuttavad. Esimene `curl` küsib metaandmete teenuselt lühiajalise võtme ja järgmised kasutavad seda. Seda nõuab metaandmete teenuse teine versioon ([IMDSv2](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-instance-metadata-service.html)).

### 2.2 Masina loomine

Ava **EC2**, vasakult **Instances**, ja vajuta **Launch instance**. Täida väljad nii:

- **Name**: `k01-konsool`;
- **Application and OS Images**: **Amazon Linux 2023**, vaikimisi valik;
- **Instance type**: `t3.micro`;
- **Key pair**: **Proceed without a key pair**, sest SSH-d täna ei kasuta;
- **Network settings**: eemalda märge **Allow SSH traffic from** ja märgi **Allow HTTP traffic from the internet**;
- **Advanced details**, väli **User data**: kleebi skript sammust 2.1.

Vajuta **Launch instance**. Juhend piltidega on AWS-i dokumentatsioonis: [EC2 masina käivitamine](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-launch-instance-wizard.html).

??? success "Oodatav tulemus"
    Loendis **Instances** on `k01-konsool`, olek **Running** ja veerus **Status check** mõne minuti pärast `3/3 checks passed`.

**Security group** on masina tulemüür AWS-i poolel. Märge **Allow HTTP traffic from the internet** lõi grupi `launch-wizard-1`, mis lubab porti 80 kõikjalt. Teisi porte grupp ei luba.

### 2.3 Leht brauseris

Vali masin ja kopeeri allpool vahekaardilt **Details** väärtus **Public IPv4 address**. Ava brauseris `http://<aadress>`.

**Mõtle enne:** mida näitab leht, kui teed sama veel ühe masinaga? Mis on samasugune ja mis erineb?

??? success "Oodatav tulemus"
    Lehel on „Tere pilvest!“, masina ID kujul `i-0…` ja tsoon, näiteks `eu-north-1b`. Teisel masinal on teine ID ja võib-olla teine tsoon, sest AWS valib tsooni ise, kui sa seda ei määra.

??? warning "Kui leht ei avane"
    - Brauser vahetas aadressi `https://` vastu. Kirjuta aadressi algusesse `http://`.
    - Masin käivitus alles. nginx'i paigaldus võtab pärast käivitust umbes minuti.
    - Vali masin ja **Actions → Monitor and troubleshoot → Get system log**. Logi lõpus on näha, kas skript töötas ja kas `dnf` andis vea.
    - Vahekaardil **Security** peab grupis olema reegel `HTTP`, port 80, allikas `0.0.0.0/0`.

??? question "Kontrolli ennast"
    Masinal pole SSH-võtit ja port 22 on suletud. Kuidas sai nginx masinasse?

    ??? success "Vastus"
        Masin käivitas user data skripti esimesel käivitusel ise. Masinasse sisse logima ei pidanud keegi.

## Osa 3 · Sama server käsurealt

Konsoolis tegid masina kümne klõpsuga. Käsurealt teed sama nelja käsuga, mida saab salvestada, korrata ja skripti panna. Iga konsooli nupp kutsub tegelikult AWS-i API-t ja `aws` käsk kutsub sama API-t.

### 3.1 CloudShell

Ava CloudShell konsooli ülaribal ikoonist `>_` või otsingust. CloudShellis on `aws` käsk juba sinu kasutajaga sisse logitud ja regioon on sama, mis konsoolis. Kodukaust jääb alles ka järgmisel avamisel.

```bash
aws sts get-caller-identity
aws configure get region
mkdir -p ~/k01/logid && cd ~/k01
```

??? success "Oodatav tulemus"
    Väljundis `Arn` lõpeb `:user/admin` ja regioon on `eu-north-1`.

??? warning "Kui regioon on tühi või muu"
    Vali konsooli paremas ülanurgas **Europe (Stockholm)** ja ava CloudShell uuesti. CloudShell töötab regioonis, mis oli valitud selle avamisel.

### 3.2 Skript failina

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

Jutumärkides `'SKRIPT'` tähendab, et CloudShell ei asenda faili kirjutamisel muutujaid `$TOKEN` ja `$ID`. Need täidab masin ise käivitusel.

### 3.3 Security group

Konsoolis tegi märge **Allow HTTP traffic** grupi ja reegli ühe korraga. Käsureal on need kaks käsku. Grupi ID salvestad muutujasse, sest järgmised käsud vajavad seda.

```bash
SG=$(aws ec2 create-security-group --group-name k01-cli \
  --description "K1 veebiserver" --query GroupId --output text)
aws ec2 authorize-security-group-ingress --group-id "$SG" \
  --protocol tcp --port 80 --cidr 0.0.0.0/0
echo "SG=$SG" > ids.env
```

??? success "Oodatav tulemus"
    Teine käsk näitab JSON-i, kus on `"Return": true` ja reegel pordiga 80. Failis `ids.env` on rida `SG=sg-0…`.

### 3.4 Masin

Amazon Linux 2023 malli ehk **AMI** number on igas regioonis erinev ja muutub iga uuendusega. Seepärast küsid uusima numbri AWS-i parameetrite teenusest, mitte ei kirjuta seda käsitsi.

```bash
AMI=$(aws ssm get-parameter \
  --name /aws/service/ami-amazon-linux-latest/al2023-ami-kernel-default-x86_64 \
  --query Parameter.Value --output text)
ID=$(aws ec2 run-instances --image-id "$AMI" --instance-type t3.micro \
  --security-group-ids "$SG" --user-data file://user-data.sh \
  --tag-specifications 'ResourceType=instance,Tags=[{Key=Name,Value=k01-cli}]' \
  --query 'Instances[0].InstanceId' --output text)
echo "ID=$ID" >> ids.env
aws ec2 wait instance-running --instance-ids "$ID"
IP=$(aws ec2 describe-instances --instance-ids "$ID" \
  --query 'Reservations[0].Instances[0].PublicIpAddress' --output text)
echo "$IP"
```

Võti `--query` valib JSON-vastusest ühe välja ja `--output text` annab selle ilma jutumärkideta. Käsk `aws ec2 wait` ootab, kuni masin on olekus `running`.

??? success "Oodatav tulemus"
    Viimane rida on avalik IP-aadress, näiteks `13.48.x.x`. Konsooli **Instances** loendis on nüüd kaks masinat: `k01-konsool` ja `k01-cli`.

??? warning "Kui run-instances annab vea"
    - `InvalidParameterValue` ja `user-data`: failinimi peab olema kujul `file://user-data.sh` ja käsk tuleb käivitada kaustas `~/k01`.
    - `InvalidGroup.NotFound`: muutuja `SG` on tühi, sest CloudShell avati vahepeal uuesti. Loe ID-d tagasi käsuga `source ids.env`.
    - `VcpuLimitExceeded` või `Unsupported`: Free plan lubab ainult väikesi masinatüüpe. Kontrolli, et tüüp on `t3.micro`.

### 3.5 Leht ja masinate loend

nginx'i paigaldus võtab pärast käivitust umbes minuti. `curl` proovib uuesti iga kümne sekundi järel, kuni leht vastab.

```bash
curl -s --retry 12 --retry-delay 10 --retry-all-errors "http://$IP" | tee logid/01-leht.txt
aws ec2 describe-instances --filters "Name=tag:Name,Values=k01-*" \
  --query 'Reservations[].Instances[].[Tags[?Key==`Name`]|[0].Value,InstanceId,State.Name,Placement.AvailabilityZone,PublicIpAddress]' \
  --output table | tee logid/02-masinad.txt
```

??? success "Oodatav tulemus"
    Esimene käsk näitab HTML-i lehest „Tere pilvest!“. Tabelis on kaks masinat olekus `running`, mõlemal tsoon ja avalik IP-aadress.

??? question "Kontrolli ennast"
    Konsoolis ja käsureal lõid sama masina. Kumb viis sobib, kui sul on vaja homme luua kümme sellist masinat?

    ??? success "Vastus"
        Käsurida. Käsud on kirjas ja neid saab korrata või skripti panna. Konsoolis peaks iga masina jaoks samad väljad uuesti täitma ja eksimise võimalus on iga kord olemas.

## Osa 4 · Koristus

Töötav masin ja avalik IP-aadress maksavad iga tunni eest. Kustuta kõik, mis täna lõid: mõlemad masinad ja mõlemad security groupid. Security group ei maksa, aga mittevajalikud reeglid jäävad muidu kontole segama.

**Mõtle enne:** mis juhtub, kui proovid security groupi kustutada enne, kui masin on täielikult kustutatud?

```bash
source ids.env
IDS=$(aws ec2 describe-instances \
  --filters "Name=tag:Name,Values=k01-*" "Name=instance-state-name,Values=pending,running,stopping,stopped" \
  --query 'Reservations[].Instances[].InstanceId' --output text)
aws ec2 terminate-instances --instance-ids $IDS
aws ec2 wait instance-terminated --instance-ids $IDS
aws ec2 delete-security-group --group-id "$SG"
for g in $(aws ec2 describe-security-groups --filters "Name=group-name,Values=launch-wizard-*" \
  --query 'SecurityGroups[].GroupId' --output text); do
  aws ec2 delete-security-group --group-id "$g"
done
```

??? success "Oodatav tulemus"
    `terminate-instances` näitab kahte masinat, mille olek muutub `shutting-down`. Ootamine võtab umbes minuti. Kustutamise käsud ei näita midagi, kui kustutamine õnnestus.

    Kui security groupi kustutad enne masina kustumist, annab AWS vea `DependencyViolation`, sest grupp on veel masina küljes. Seepärast on enne `wait instance-terminated`.

Kontrolli, et kontole ei jäänud töötavaid masinaid, lahtiseid kettaid ega reserveeritud IP-aadresse.

```bash
{
  echo "Masinad:";   aws ec2 describe-instances --filters "Name=instance-state-name,Values=pending,running,stopping,stopped" --query 'Reservations[].Instances[].InstanceId' --output text
  echo "Kettad:";    aws ec2 describe-volumes --filters "Name=status,Values=available" --query 'Volumes[].VolumeId' --output text
  echo "IP-d:";      aws ec2 describe-addresses --query 'Addresses[].PublicIp' --output text
  echo "Grupid:";    aws ec2 describe-security-groups --query 'SecurityGroups[].GroupName' --output text
} | tee logid/03-koristus.txt
```

??? success "Oodatav tulemus"
    Ridade „Masinad:“, „Kettad:“ ja „IP-d:“ all on tühi. Gruppide all on ainult `default`: see grupp kuulub vaikimisi võrku ja seda ei saa kustutada.

Konsoolis on kustutatud masin loendis veel umbes tund olekus **Terminated**. See ei maksa midagi ja kaob ise.

## Töö esitamine

Repositooriumis on kaust `logid` kolme failiga: leht, masinate loend ja koristuse kontroll. CloudShellist saad failid alla laadida nii:

```bash
cd ~/k01 && zip -r logid.zip logid
```

Vali CloudShelli paremast ülanurgast **Actions → Download file** ja kirjuta `k01/logid.zip`. Paki fail oma arvutis lahti. Ava oma repositoorium GitHubis, vali **Add file → Upload files** ja lohista sinna kaust `logid`.

Tulemuse näed Classroom 50-s.

## Lisaülesanded

??? example "1 · Masin kindlas tsoonis"
    Loo CloudShellis masin, mis on kindlasti tsoonis `eu-north-1c`. Leia [run-instances](https://docs.aws.amazon.com/cli/latest/reference/ec2/run-instances.html) dokumentatsioonist võti, millega tsooni määrata. Kontrolli lehelt, et tsoon on õige, ja kustuta masin.

    ??? success "Vastus"
        Võti on `--placement AvailabilityZone=eu-north-1c`. Teine võimalus on valida selle tsooni alamvõrk võtmega `--subnet-id`.

??? example "2 · Seiskamine või kustutamine"
    Loo masin ja seiska see (**Instance state → Stop instance**). Ava **EC2 → Volumes** ja **Elastic IPs**. Mis jääb seisatud masina puhul alles ja mis maksab edasi? Kustuta masin lõpuks.

    ??? success "Vastus"
        Seisatud masina ketas jääb alles ja maksab edasi. Avalik IP-aadress vabastatakse ja järgmisel käivitusel saab masin uue. Masina tööaja eest seisatud olekus ei maksa.

??? example "3 · Hind enne masinat"
    Ava [AWS Pricing Calculator](https://calculator.aws/), vali EC2, regioon `eu-north-1`, tüüp `t3.micro` ja kasutus 24 tundi päevas terve kuu. Lisa avalik IPv4-aadress ja 8 GB ketas. Kui palju maksaks tänane masin kuus, kui see jääks tööle?
