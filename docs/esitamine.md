# Töö esitamine

Praktikumi tulemuse esitad GitHubis. Iga kohtumise jaoks on eraldi ülesanne ja iga ülesande jaoks saad oma privaatse repositooriumi. Faili üleslaadimise järel kontrollib automaatkontroll, kas tulemus on õige, ja näitab, mis puudu on.

## Kuidas see töötab

**GitHub** on veebikeskkond, kus hoitakse faile ja nende muudatuste ajalugu. Iga failide kogum on **repositoorium**. Kursuse repositooriumid on organisatsioonis `hkhk-pilv`, kuhu õpetaja sind kutsub.

**Classroom 50** on tööriist, mis teeb igale õppijale ülesande jaoks repositooriumi. Repositooriumis on alguses juhend `README.md` ja tühjad kaustad. Kui laed sinna faili, käivitub GitHubis automaatkontroll: see vaatab sinu faile ja annab iga kontrolli kohta tulemuse.

Repositoorium on privaatne: seda näed ainult sina ja õpetaja.

## 1. Konto ja kutse

1. Kui sul pole GitHubi kontot, tee see aadressil [github.com/signup](https://github.com/signup). Kasuta kooli e-posti aadressi.
2. Ütle õpetajale oma GitHubi kasutajanimi.
3. Õpetaja kutsub sind organisatsiooni `hkhk-pilv`. Kutse tuleb e-postiga, ava see ja vajuta **Join hkhk-pilv**. Kutse leiad ka aadressilt [github.com/orgs/hkhk-pilv/invitation](https://github.com/orgs/hkhk-pilv/invitation).

## 2. Ülesandega nõustumine

Õpetaja jagab kohtumisel ülesande lingi. Ava see GitHubi sisse logituna ja nõustu ülesandega. Mõne sekundi pärast tekib sulle repositoorium ja leht näitab selle aadressi. Repositooriumi leiad hiljem ka oma GitHubi avalehelt.

## 3. Faili üleslaadimine

1. Ava oma repositoorium ja seal kaust `logid`.
2. Vali **Add file → Upload files**.
3. Lohista fail aknasse, näiteks `01-masinad.txt`. Failinimi peab olema täpselt see, mida juhend ütleb.
4. Vajuta **Commit changes**.

Faili võid üles laadida mitu korda. Arvesse läheb viimane versioon enne tähtaega.

## 4. Tulemuse vaatamine

Ava repositooriumis vaheleht **Actions**. Iga üleslaadimise järel on seal käivitus nimega **Autograde**: roheline märk tähendab, et kõik kontrollid läbisid, punane, et mõni ei läbinud. Klõpsa käivitusel ja vaata, milline kontroll ebaõnnestus ja miks. Teate järgi paranda fail ja laadi uuesti üles.

Tähtaeg ja punktid on Classroom 50-s.

??? tip "Käsurealt, kui oskad Giti"
    Kui sul on Git ja SSH-võti GitHubis, saad repositooriumi kloonida ja muudatused saata käsurealt:

    ```bash
    git clone git@github.com:hkhk-pilv/<sinu-repositooriumi-nimi>.git k01
    cd k01
    cp ~/Downloads/01-masinad.txt logid/
    git add logid
    git commit -m "K1"
    git push
    ```

    SSH-võtme lisamise juhend on [GitHubi dokumentatsioonis](https://docs.github.com/authentication/connecting-to-github-with-ssh/adding-a-new-ssh-key-to-your-github-account).
