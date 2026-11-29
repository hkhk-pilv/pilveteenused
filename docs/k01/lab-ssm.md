---
tags:
  - AWS
  - EC2
  - IAM
  - Systems Manager
---

# Praktikum: roll, Session Manager ja varukoopia

Esimeses praktikumis tegid veebiserveri, aga masinasse sisse ei pääsenud. Nüüd lisad masinale IAM-rolli ja avad terminali Session Manageriga, ilma SSH-võtme ja avatud pordita 22. Teed seda konsoolis ja AWS CLI-ga, siis teed kettast varukoopia ja koristad kõik ära.

Kõik käsud käivitad AWS CloudShellis piirkonnas `eu-north-1` (Stockholm). CloudShell on konsooli sees ja kasutab sinu sisselogimist, nii et pääsuvõtmeid luua ei ole vaja.

## Algseis ja tulemus

Esimese praktikumi masinad on kustutatud ja CloudShell on avatud piirkonnas `eu-north-1`.

Sinu ülesanne:

- loo konsoolis IAM-roll ja masin, mis kasutab seda rolli;
- ava masinas terminal Session Manageriga;
- tee sama AWS CLI-ga ja salvesta käskude väljund kausta `logid`;
- tee masina kettast snapshot;
- koristad kõik, mis tegid.

Logifailid laadid üles GitHubi.

??? abstract "Õpiväljundid"
    Pärast praktikumi oskad:

    - luua IAM-rolli ja siduda selle masinaga instance profile kaudu;
    - avada masinas terminali ja käivitada käske Session Manageriga;
    - teha EC2 kettast snapshot'i;
    - koristada kõik loodud ressursid ja kontrollida, et midagi ei jäänud alles.

## Abi ja taastamine

Kui mõni samm läheb sassi, kustuta selle osa ressursid ja alusta osa algusest. Osa 5 käsud kustutavad kõik, mis selles praktikumis tehti. Konsoolis näed kõiki masinaid **EC2 → Instances** ja rolle **IAM → Roles**.

## Osa 1 · Konsoolis

### 1.1 IAM-roll

Masin vajab õigust Systems Manageriga suhelda. Õiguse annab roll, mida EC2 tohib kasutada.

1. Ava **IAM → Roles → Create role**.
2. **Trusted entity type**: **AWS service**, **Use case**: **EC2**. Vajuta **Next**.
3. Otsi poliitika `AmazonSSMManagedInstanceCore`, märgi see ja vajuta **Next**.
4. **Role name**: `k1b-ssm-konsool`. Vajuta **Create role**.

Juhend piltidega: [Create an IAM role for EC2](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_create_for-service.html).

??? success "Oodatav tulemus"
    Rollide loendis on `k1b-ssm-konsool`. Rolli lehel **Permissions** on poliitika `AmazonSSMManagedInstanceCore` ja **Trust relationships** all teenus `ec2.amazonaws.com`.

Konsool lõi koos rolliga ka samanimelise instance profile'i. Seda näed järgmises sammus masina loomisel.

### 1.2 Masin ilma võtmeta

1. Ava **EC2 → Instances → Launch instances**.
2. **Name**: `k1b-konsool`. **AMI**: Amazon Linux 2023. **Instance type**: `t3.micro`.
3. **Key pair**: **Proceed without a key pair**.
4. **Network settings → Edit**: **Create security group**, nimi `k1b-konsool`. Eemalda SSH reegel, nii et sissetulevaid reegleid ei jää.
5. **Advanced details → IAM instance profile**: `k1b-ssm-konsool`.
6. Vajuta **Launch instance**.

??? success "Oodatav tulemus"
    Masin on loendis olekus **Running**. Security group'il ei ole ühtegi **Inbound rule**'i.

??? question "Kontrolli ennast"
    Masinal ei ole võtit ega avatud porti. Kuidas sa sellesse sisse saad?

    ??? success "Vastus"
        SSM Agent masinas ühendub ise väljapoole Systems Manageri teenusesse. Seanss tuleb sama ühenduse kaudu, sissetulevat porti pole vaja.

### 1.3 Session Manager brauseris

Agent registreerib masina Systems Manageris paari minuti jooksul pärast käivitust.

1. Vali masin ja vajuta **Connect**.
2. Vali vaheleht **Session Manager** ja vajuta **Connect**.
3. Avanenud terminalis käivita:

```bash
whoami
cat /etc/os-release | head -2
sudo systemctl status amazon-ssm-agent --no-pager | head -3
```

??? success "Oodatav tulemus"
    Kasutaja on `ssm-user`, süsteem `Amazon Linux 2023` ja teenus `amazon-ssm-agent` on olekus `active (running)`.

??? warning "Kui Session Manager ütleb, et masin pole ühendatud"
    - Oota veel 2–3 minutit ja proovi uuesti.
    - Kontrolli, et masinal on **IAM Role** `k1b-ssm-konsool` (masina lehe **Security** vaheleht).
    - Kui roll lisati pärast käivitust, taaskäivita masin (**Instance state → Reboot**).

Seansi ajalugu näed **Systems Manager → Session Manager → Session history**. Seal on kirjas, kes ja millal masinasse sisenes.

### 1.4 Kustuta konsooli masin

Vali masin ja **Instance state → Terminate instance**. Rolli ja security group'i kustutad osas 5.

## Osa 2 · AWS CLI-ga

### 2.1 Töökaust

Ava CloudShell ja loo kaust. Muutujad salvestad faili `ids.env`, sest CloudShell võib vahepeal sulguda.

```bash
mkdir -p ~/k1b/logid && cd ~/k1b
aws configure get region
```

??? success "Oodatav tulemus"
    Viimane rida on `eu-north-1`. Kui on midagi muud, vaheta konsooli paremal üleval piirkond Stockholmiks ja ava CloudShell uuesti.

### 2.2 Roll ja instance profile

CLI-s teed rolli eraldi käskudega: usalduspoliitikaga roll, poliitika lisamine ja instance profile. Usalduspoliitika ütleb, et rolli tohib kasutada EC2.

```bash
cat > usaldus.json <<'JSON'
{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Principal": { "Service": "ec2.amazonaws.com" },
    "Action": "sts:AssumeRole"
  }]
}
JSON
aws iam create-role --role-name k1b-ssm-cli \
  --assume-role-policy-document file://usaldus.json --query Role.Arn --output text
aws iam attach-role-policy --role-name k1b-ssm-cli \
  --policy-arn arn:aws:iam::aws:policy/AmazonSSMManagedInstanceCore
aws iam create-instance-profile --instance-profile-name k1b-ssm-cli --query InstanceProfile.Arn --output text
aws iam add-role-to-instance-profile --instance-profile-name k1b-ssm-cli --role-name k1b-ssm-cli
aws iam wait instance-profile-exists --instance-profile-name k1b-ssm-cli
```

??? success "Oodatav tulemus"
    Esimene käsk näitab rolli ARN-i `arn:aws:iam::…:role/k1b-ssm-cli`, kolmas instance profile'i ARN-i. Ülejäänud käsud ei näita midagi.

### 2.3 Security group ja masin

Security group jääb ilma sissetulevate reegliteta. Väljaminev liiklus on vaikimisi lubatud ja seda agent vajabki.

```bash
SG=$(aws ec2 create-security-group --group-name k1b-cli \
  --description "K1 ilma sissetulevate reegliteta" --query GroupId --output text)
AMI=$(aws ssm get-parameter --name /aws/service/ami-amazon-linux-latest/al2023-ami-kernel-default-x86_64 \
  --query Parameter.Value --output text)
sleep 10
ID=$(aws ec2 run-instances --image-id "$AMI" --instance-type t3.micro \
  --security-group-ids "$SG" --iam-instance-profile Name=k1b-ssm-cli \
  --metadata-options HttpTokens=required \
  --tag-specifications 'ResourceType=instance,Tags=[{Key=Name,Value=k1b-cli}]' \
  --query 'Instances[0].InstanceId' --output text)
printf 'SG=%s\nID=%s\n' "$SG" "$ID" > ids.env
aws ec2 wait instance-status-ok --instance-ids "$ID"
```

`sleep 10` annab IAM-ile aega uue instance profile'i levitamiseks. Käsk `instance-status-ok` ootab, kuni masin on käivitunud ja kontrollid on läbitud, see võtab paar minutit.

??? warning "Kui run-instances annab vea Invalid IAM Instance Profile name"
    Instance profile ei jõudnud veel levida. Oota 20 sekundit ja käivita `run-instances` käsk uuesti.

### 2.4 Käsk masinas ilma terminalita

Session Manager oskab ka üksikut käsku masinas käivitada. Seda kasutatakse skriptides, kus interaktiivset terminali pole. Käsk `send-command` saadab käsu, `get-command-invocation` toob väljundi.

```bash
source ids.env
aws ssm describe-instance-information \
  --query 'InstanceInformationList[].[InstanceId,PingStatus,PlatformName]' --output table \
  | tee logid/01-ssm-masinad.txt
CMD=$(aws ssm send-command --instance-ids "$ID" --document-name AWS-RunShellScript \
  --parameters 'commands=["hostname","whoami","uptime"]' \
  --query Command.CommandId --output text)
sleep 5
aws ssm get-command-invocation --command-id "$CMD" --instance-id "$ID" \
  --query '[Status,StandardOutputContent]' --output text | tee logid/02-kask.txt
```

??? success "Oodatav tulemus"
    Esimeses tabelis on masin olekuga `Online`. Teise käsu väljundis on `Success`, masina hostinimi, kasutaja `root` ja `uptime` rida.

??? question "Kontrolli ennast"
    Miks on kasutaja siin `root`, aga brauseri seansis `ssm-user`?

    ??? success "Vastus"
        `send-command` käivitab käsu agendi nimel, agent töötab administraatori õigustes. Interaktiivne seanss avatakse eraldi kasutajana `ssm-user`, kellel on `sudo` õigus.

Interaktiivse terminali saad CloudShellist käsuga `aws ssm start-session --target "$ID"`. Seansist väljud käsuga `exit`. Käsk vajab Session Manageri pluginat, mis on CloudShellis olemas ([plugin](https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager-working-with-install-plugin.html)).

## Osa 3 · Varundus snapshot'iga

Masina ketas on eraldi EBS-ressurss. Snapshot on ketta koopia, millest saab hiljem uue ketta või masina luua ([EBS snapshots](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-snapshots.html)).

```bash
source ids.env
VOL=$(aws ec2 describe-instances --instance-ids "$ID" \
  --query 'Reservations[0].Instances[0].BlockDeviceMappings[0].Ebs.VolumeId' --output text)
SNAP=$(aws ec2 create-snapshot --volume-id "$VOL" --description "K1 varukoopia" \
  --tag-specifications 'ResourceType=snapshot,Tags=[{Key=Name,Value=k1b-snap}]' \
  --query SnapshotId --output text)
echo "SNAP=$SNAP" >> ids.env
aws ec2 wait snapshot-completed --snapshot-ids "$SNAP"
aws ec2 describe-snapshots --snapshot-ids "$SNAP" \
  --query 'Snapshots[].[SnapshotId,VolumeSize,State,StartTime]' --output table | tee logid/03-snapshot.txt
```

??? success "Oodatav tulemus"
    Tabelis on snapshot, suurus `8` (GB) ja olek `completed`. Esimene snapshot võtab mõne minuti.

??? question "Kontrolli ennast"
    Snapshot maksab gigabaidi kohta kuus. Miks on see odavam kui teine samasugune masin, mis seisab?

    ??? success "Vastus"
        Snapshot hoiab ainult ketta andmeid S3-s. Seisev masin hoiab EBS-ketast, mis on kallim, ja tööle pannes maksab ka masina tüüp.

## Osa 4 · Koristus

Kustuta CLI masin, snapshot, security group'id ja rollid. Masin peab olema kustutatud enne, kui security group'i saab kustutada.

```bash
cd ~/k1b && source ids.env
aws ec2 terminate-instances --instance-ids "$ID" --output text > /dev/null
aws ec2 wait instance-terminated --instance-ids "$ID"
aws ec2 delete-snapshot --snapshot-id "$SNAP"
for g in k1b-cli k1b-konsool; do
  aws ec2 delete-security-group --group-name "$g"
done
aws iam remove-role-from-instance-profile --instance-profile-name k1b-ssm-cli --role-name k1b-ssm-cli
aws iam delete-instance-profile --instance-profile-name k1b-ssm-cli
aws iam detach-role-policy --role-name k1b-ssm-cli --policy-arn arn:aws:iam::aws:policy/AmazonSSMManagedInstanceCore
aws iam delete-role --role-name k1b-ssm-cli
```

Konsoolis tehtud roll `k1b-ssm-konsool` kustuta konsoolis: **IAM → Roles**, vali roll ja **Delete**. Konsool kustutab koos sellega ka instance profile'i.

Kontrolli, et midagi ei jäänud alles:

```bash
{
  aws ec2 describe-instances --filters "Name=tag:Name,Values=k1b-*" "Name=instance-state-name,Values=running,stopped,pending" \
    --query 'Reservations[].Instances[].InstanceId' --output text
  aws ec2 describe-snapshots --owner-ids self --filters "Name=tag:Name,Values=k1b-*" --query 'Snapshots[].SnapshotId' --output text
  aws ec2 describe-security-groups --filters "Name=group-name,Values=k1b-*" --query 'SecurityGroups[].GroupName' --output text
  aws iam list-roles --query "Roles[?starts_with(RoleName,'k1b-')].RoleName" --output text
} | tee logid/06-koristus.txt
```

??? success "Oodatav tulemus"
    Väljund on tühi ja fail `logid/06-koristus.txt` on tühi.

??? warning "Kui security group'i ei saa kustutada"
    Viga `DependencyViolation` tähendab, et mõni masin kasutab gruppi veel. Kontrolli **EC2 → Instances**, et konsooli masin `k1b-konsool` on olekus **Terminated**, ja proovi uuesti.

## Töö esitamine

Laadi GitHubi üles kaust `logid`. CloudShellis paki need kokku ja laadi alla menüüst **Actions → Download file**:

```bash
cd ~/k1b && zip -r k1b.zip logid
```

Tulemuse näed Classroom 50-s.

## Lisaülesanded

??? example "1 · Taasta masin snapshot'ist"
    Enne koristust tee snapshot'ist uus AMI käsuga `aws ec2 register-image` ([dokumentatsioon](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/creating-an-ami-ebs.html#creating-launching-ami-from-snapshot)) ja käivita sellest masin. Kontrolli Session Manageriga, et see on sama süsteem. Kustuta pärast AMI (`deregister-image`), snapshot ja masin.

??? example "2 · Veebileht rolliga masinas"
    Käivita CLI masin uuesti esimese praktikumi failiga  () ja lisa security group'ile port 80. Ava leht brauseris ja vaata Session Manageriga nginx'i logi: .

??? example "3 · Kes sisenes"
    Ava **CloudTrail → Event history** ja filtreeri sündmuse nimega `StartSession`. Leia oma seanss, selle aeg ja kasutaja.
