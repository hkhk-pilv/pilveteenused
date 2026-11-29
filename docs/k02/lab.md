---
tags:
  - AWS
  - EC2
  - IAM
  - Systems Manager
  - OpenTofu
---

# Praktikum: üks masin kolmel viisil

K1-s tegid veebiserveri, aga masinasse sisse ei pääsenud. Täna lisad masinale IAM-rolli ja avad terminali Session Manageriga, ilma SSH-võtme ja avatud pordita 22. Teed sama masina kolm korda: konsoolis, AWS CLI-ga ja OpenTofuga. Lõpus koristad kõik ära.

Kõik käsud käivitad AWS CloudShellis piirkonnas `eu-north-1` (Stockholm). CloudShell on konsooli sees ja kasutab sinu sisselogimist, nii et pääsuvõtmeid luua ei ole vaja.

## Algseis ja tulemus

Sul on K1-st AWS-i konto ja oskad avada CloudShelli. K1 masinad on kustutatud.

Sinu ülesanne:

- loo konsoolis IAM-roll ja masin, mis kasutab seda rolli;
- ava masinas terminal Session Manageriga;
- tee sama AWS CLI-ga ja salvesta käskude väljund kausta `logid`;
- tee masina kettast snapshot;
- kirjelda sama masin OpenTofu koodina, rakenda ja kustuta;
- koristad kõik, mis tegid.

Logifailid ja OpenTofu koodi laadid üles GitHubi.

??? abstract "Õpiväljundid"
    Pärast praktikumi oskad:

    - luua IAM-rolli ja siduda selle masinaga instance profile kaudu;
    - avada masinas terminali ja käivitada käske Session Manageriga;
    - teha EC2 kettast snapshot'i;
    - kirjutada OpenTofu koodi, mis loob rolli, security group'i ja masina;
    - selgitada `tofu plan` väljundit ja kustutada kõik `tofu destroy` käsuga.

## Abi ja taastamine

Kui mõni samm läheb sassi, kustuta selle osa ressursid ja alusta osa algusest. Osa 5 käsud kustutavad kõik, mis selles praktikumis tehti. Konsoolis näed kõiki masinaid **EC2 → Instances** ja rolle **IAM → Roles**.

## Osa 1 · Konsoolis

### 1.1 IAM-roll

Masin vajab õigust Systems Manageriga suhelda. Õiguse annab roll, mida EC2 tohib kasutada.

1. Ava **IAM → Roles → Create role**.
2. **Trusted entity type**: **AWS service**, **Use case**: **EC2**. Vajuta **Next**.
3. Otsi poliitika `AmazonSSMManagedInstanceCore`, märgi see ja vajuta **Next**.
4. **Role name**: `k02-ssm-konsool`. Vajuta **Create role**.

Juhend piltidega: [Create an IAM role for EC2](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_create_for-service.html).

??? success "Oodatav tulemus"
    Rollide loendis on `k02-ssm-konsool`. Rolli lehel **Permissions** on poliitika `AmazonSSMManagedInstanceCore` ja **Trust relationships** all teenus `ec2.amazonaws.com`.

Konsool lõi koos rolliga ka samanimelise instance profile'i. Seda näed järgmises sammus masina loomisel.

### 1.2 Masin ilma võtmeta

1. Ava **EC2 → Instances → Launch instances**.
2. **Name**: `k02-konsool`. **AMI**: Amazon Linux 2023. **Instance type**: `t3.micro`.
3. **Key pair**: **Proceed without a key pair**.
4. **Network settings → Edit**: **Create security group**, nimi `k02-konsool`. Eemalda SSH reegel, nii et sissetulevaid reegleid ei jää.
5. **Advanced details → IAM instance profile**: `k02-ssm-konsool`.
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
    - Kontrolli, et masinal on **IAM Role** `k02-ssm-konsool` (masina lehe **Security** vaheleht).
    - Kui roll lisati pärast käivitust, taaskäivita masin (**Instance state → Reboot**).

Seansi ajalugu näed **Systems Manager → Session Manager → Session history**. Seal on kirjas, kes ja millal masinasse sisenes.

### 1.4 Kustuta konsooli masin

Vali masin ja **Instance state → Terminate instance**. Rolli ja security group'i kustutad osas 5.

## Osa 2 · AWS CLI-ga

### 2.1 Töökaust

Ava CloudShell ja loo kaust. Muutujad salvestad faili `ids.env`, sest CloudShell võib vahepeal sulguda.

```bash
mkdir -p ~/k02/logid && cd ~/k02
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
aws iam create-role --role-name k02-ssm-cli \
  --assume-role-policy-document file://usaldus.json --query Role.Arn --output text
aws iam attach-role-policy --role-name k02-ssm-cli \
  --policy-arn arn:aws:iam::aws:policy/AmazonSSMManagedInstanceCore
aws iam create-instance-profile --instance-profile-name k02-ssm-cli --query InstanceProfile.Arn --output text
aws iam add-role-to-instance-profile --instance-profile-name k02-ssm-cli --role-name k02-ssm-cli
aws iam wait instance-profile-exists --instance-profile-name k02-ssm-cli
```

??? success "Oodatav tulemus"
    Esimene käsk näitab rolli ARN-i `arn:aws:iam::…:role/k02-ssm-cli`, kolmas instance profile'i ARN-i. Ülejäänud käsud ei näita midagi.

### 2.3 Security group ja masin

Security group jääb ilma sissetulevate reegliteta. Väljaminev liiklus on vaikimisi lubatud ja seda agent vajabki.

```bash
SG=$(aws ec2 create-security-group --group-name k02-cli \
  --description "K2 ilma sissetulevate reegliteta" --query GroupId --output text)
AMI=$(aws ssm get-parameter --name /aws/service/ami-amazon-linux-latest/al2023-ami-kernel-default-x86_64 \
  --query Parameter.Value --output text)
sleep 10
ID=$(aws ec2 run-instances --image-id "$AMI" --instance-type t3.micro \
  --security-group-ids "$SG" --iam-instance-profile Name=k02-ssm-cli \
  --metadata-options HttpTokens=required \
  --tag-specifications 'ResourceType=instance,Tags=[{Key=Name,Value=k02-cli}]' \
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
SNAP=$(aws ec2 create-snapshot --volume-id "$VOL" --description "K2 varukoopia" \
  --tag-specifications 'ResourceType=snapshot,Tags=[{Key=Name,Value=k02-snap}]' \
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

## Osa 4 · OpenTofuga

### 4.1 Paigalda OpenTofu

CloudShelli kodukaust jääb sessioonide vahel alles, nii et paigaldad OpenTofu sinna üks kord ([OpenTofu paigaldus](https://opentofu.org/docs/intro/install/standalone/)).

```bash
mkdir -p ~/bin && cd /tmp
curl -sLO https://github.com/opentofu/opentofu/releases/download/v1.13.2/tofu_1.13.2_linux_amd64.tar.gz
tar xzf tofu_1.13.2_linux_amd64.tar.gz tofu && mv tofu ~/bin/
export PATH="$HOME/bin:$PATH"
tofu version
```

??? success "Oodatav tulemus"
    `OpenTofu v1.13.2`.

### 4.2 Kirjuta kood

Kood on samas järjekorras nagu CLI-s: roll, instance profile, security group ja masin. AMI loed samast SSM-i parameetrist. OpenTofu leiab ise, mis on mille eeldus, ja loob need õiges järjekorras.

```bash
mkdir -p ~/k02/tofu && cd ~/k02/tofu
```

??? example "Fail `versions.tf`"
    ```hcl
    terraform {
      required_providers {
        aws = {
          source  = "hashicorp/aws"
          version = "~> 6.0"
        }
      }
    }

    provider "aws" {
      region = "eu-north-1"
    }
    ```

??? example "Fail `main.tf`"
    ```hcl
    data "aws_ssm_parameter" "al2023" {
      name = "/aws/service/ami-amazon-linux-latest/al2023-ami-kernel-default-x86_64"
    }

    resource "aws_iam_role" "ssm" {
      name = "k02-ssm-tofu"
      assume_role_policy = jsonencode({
        Version = "2012-10-17"
        Statement = [{
          Effect    = "Allow"
          Principal = { Service = "ec2.amazonaws.com" }
          Action    = "sts:AssumeRole"
        }]
      })
    }

    resource "aws_iam_role_policy_attachment" "ssm" {
      role       = aws_iam_role.ssm.name
      policy_arn = "arn:aws:iam::aws:policy/AmazonSSMManagedInstanceCore"
    }

    resource "aws_iam_instance_profile" "ssm" {
      name = "k02-ssm-tofu"
      role = aws_iam_role.ssm.name
    }

    resource "aws_security_group" "k02" {
      name        = "k02-tofu"
      description = "K2 ilma sissetulevate reegliteta"

      egress {
        from_port   = 0
        to_port     = 0
        protocol    = "-1"
        cidr_blocks = ["0.0.0.0/0"]
      }
    }

    resource "aws_instance" "k02" {
      ami                    = data.aws_ssm_parameter.al2023.insecure_value
      instance_type          = "t3.micro"
      iam_instance_profile   = aws_iam_instance_profile.ssm.name
      vpc_security_group_ids = [aws_security_group.k02.id]

      metadata_options {
        http_tokens = "required"
      }

      tags = {
        Name = "k02-tofu"
      }
    }

    output "instance_id" {
      value = aws_instance.k02.id
    }
    ```

Väli `insecure_value` annab parameetri väärtuse tavalise tekstina. AMI ID ei ole saladus, nii et nii on lubatud. Erinevalt CLI security group'ist tuleb väljamineva liikluse reegel siin kirjutada, sest OpenTofu kustutab AWS-i vaikimisi reegli.

### 4.3 init, plan ja apply

```bash
tofu init
tofu plan
```

Käsk `init` laadib alla AWS-i provideri. `plan` näitab, mis tehakse, ja ei muuda veel midagi.

??? success "Oodatav tulemus"
    Plaani lõpus on `Plan: 5 to add, 0 to change, 0 to destroy.`

```bash
tofu apply
```

Kirjuta küsimuse peale `yes`.

??? success "Oodatav tulemus"
    `Apply complete! Resources: 5 added` ja väljund `instance_id = "i-0…"`.

Kontrolli, et masin on Systems Manageris, ja salvesta tõend:

```bash
ID=$(tofu output -raw instance_id)
aws ec2 wait instance-status-ok --instance-ids "$ID"
CMD=$(aws ssm send-command --instance-ids "$ID" --document-name AWS-RunShellScript \
  --parameters 'commands=["hostname"]' --query Command.CommandId --output text)
sleep 5
aws ssm get-command-invocation --command-id "$CMD" --instance-id "$ID" \
  --query '[Status,StandardOutputContent]' --output text | tee ../logid/04-tofu-kask.txt
```

??? success "Oodatav tulemus"
    `Success` ja masina hostinimi.

### 4.4 Teine plaan ja muudatus

Käivita plaan uuesti, midagi muutmata:

```bash
tofu plan | tail -3 | tee ../logid/05-tofu-plan.txt
```

??? success "Oodatav tulemus"
    `No changes. Your infrastructure matches the configuration.` CLI skript oleks teisel käivitusel loonud uue masina, OpenTofu võrdleb koodi ja olekut ning ei muuda midagi.

Lisa failis `main.tf` masina `tags` plokki rida `Kursus = "ITS-25"` ja vaata plaani:

```bash
tofu plan
```

??? success "Oodatav tulemus"
    `Plan: 0 to add, 1 to change, 0 to destroy.` ja märk `~` sildi juures. Silti saab muuta olemasoleval masinal, uut ei looda. Rakenda muudatus käsuga `tofu apply`.

??? question "Kontrolli ennast"
    Muudad koodis `instance_type` väärtuse `t3.small`-iks. Mida `tofu plan` näitab?

    ??? success "Vastus"
        Muutus `~` masinal: AWS saab tüüpi muuta seisatud masinal, OpenTofu peatab masina, muudab tüübi ja käivitab uuesti. Mõne välja muutmine (näiteks `ami`) nõuab aga masina asendamist, siis on plaanis `-/+` ja `1 to destroy`.

### 4.5 Kustuta kõik

```bash
tofu destroy
```

Kirjuta `yes`.

??? success "Oodatav tulemus"
    `Destroy complete! Resources: 5 destroyed.`

## Osa 5 · Koristus

Kustuta CLI masin, snapshot, security group'id ja rollid. Masin peab olema kustutatud enne, kui security group'i saab kustutada.

```bash
cd ~/k02 && source ids.env
aws ec2 terminate-instances --instance-ids "$ID" --output text > /dev/null
aws ec2 wait instance-terminated --instance-ids "$ID"
aws ec2 delete-snapshot --snapshot-id "$SNAP"
for g in k02-cli k02-konsool; do
  aws ec2 delete-security-group --group-name "$g"
done
aws iam remove-role-from-instance-profile --instance-profile-name k02-ssm-cli --role-name k02-ssm-cli
aws iam delete-instance-profile --instance-profile-name k02-ssm-cli
aws iam detach-role-policy --role-name k02-ssm-cli --policy-arn arn:aws:iam::aws:policy/AmazonSSMManagedInstanceCore
aws iam delete-role --role-name k02-ssm-cli
```

Konsoolis tehtud roll `k02-ssm-konsool` kustuta konsoolis: **IAM → Roles**, vali roll ja **Delete**. Konsool kustutab koos sellega ka instance profile'i.

Kontrolli, et midagi ei jäänud alles:

```bash
{
  aws ec2 describe-instances --filters "Name=tag:Name,Values=k02-*" "Name=instance-state-name,Values=running,stopped,pending" \
    --query 'Reservations[].Instances[].InstanceId' --output text
  aws ec2 describe-snapshots --owner-ids self --filters "Name=tag:Name,Values=k02-*" --query 'Snapshots[].SnapshotId' --output text
  aws ec2 describe-security-groups --filters "Name=group-name,Values=k02-*" --query 'SecurityGroups[].GroupName' --output text
  aws iam list-roles --query "Roles[?starts_with(RoleName,'k02-')].RoleName" --output text
} | tee logid/06-koristus.txt
```

??? success "Oodatav tulemus"
    Väljund on tühi ja fail `logid/06-koristus.txt` on tühi.

??? warning "Kui security group'i ei saa kustutada"
    Viga `DependencyViolation` tähendab, et mõni masin kasutab gruppi veel. Kontrolli **EC2 → Instances**, et konsooli masin `k02-konsool` on olekus **Terminated**, ja proovi uuesti.

## Töö esitamine

Laadi GitHubi üles kaust `logid` ja OpenTofu failid `versions.tf` ja `main.tf`. CloudShellis paki need kokku ja laadi alla menüüst **Actions → Download file**:

```bash
cd ~/k02 && zip -r k02.zip logid tofu/*.tf
```

Tulemuse näed Classroom 50-s.

## Lisaülesanded

??? example "1 · Taasta masin snapshot'ist"
    Enne koristust tee snapshot'ist uus AMI käsuga `aws ec2 register-image` ([dokumentatsioon](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/creating-an-ami-ebs.html#creating-launching-ami-from-snapshot)) ja käivita sellest masin. Kontrolli Session Manageriga, et see on sama süsteem. Kustuta pärast AMI (`deregister-image`), snapshot ja masin.

??? example "2 · Veebileht OpenTofuga"
    Lisa OpenTofu masinale K1 `user-data.sh` (`user_data = file("user-data.sh")`) ja security group'i sissetulev reegel pordile 80. Lisa väljund `public_ip` ja ava leht brauseris. Mida näitab `tofu plan`, kui muudad `user-data.sh` faili?

??? example "3 · Kes sisenes"
    Ava **CloudTrail → Event history** ja filtreeri sündmuse nimega `StartSession`. Leia oma seanss, selle aeg ja kasutaja.
