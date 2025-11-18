# Git-Workflows & GitOps - CI/CD mit Docker und Git

## Vorbereitung
Starte die compose.yaml mit der Docker Container Engine.
Führe hierzu folgenden Befehl aus:

```bash
docker compose up -d
```

Nach dem du den Compose Stack erfolgreich hochgefahren hast, prüfe ob das Gitlab nun erreichbar ist. 
> Achtung! Die Gitlab Instanz ist nicht direkt erreichbar. Diese benötigt ein bisschen Zeit zum starten.

## Hosts Datei anpassen

Die Datei muss mit Administrator Rechten geöffnet werden, sonst hat dies keine Auswirkung!

Unter Windows
> C:\Windows\System32\drivers\etc\hosts

Unter Unix
> /etc/hosts

Hier entsprechend folgende Zeile hinzufügen:
```ini
127.0.0.1 my-local-gitlab.local
```

Rufe hierzu folgende Domain im Browser auf:
http://my-local-gitlab.local


Sobald die Login Maske von Gitlab zu sehen ist, fahren wir fort.


### Admin Passwort ändern

Gitlab hat zum Start ein Random Passwort für den Root Nutzer angelegt. I.d.R. wirft Gitlab diesen in dem Log aus.
Dies nun heraus zu suchen ist etwas mühsam und kostet uns etwas zu viel Zeit.

Wir setzen über die Rake Komponente von Gitlab das Passwort zurück:
Führe hierzu folgenden Befehl aus:

```bash
docker compose exec gitlab_core gitlab-rake "gitlab:password:reset"
```

Hier fragt dich Rake ab, welchen Nutzer es betrifft. Gebe hierzu folgendes ein:
Username: root

Passwort: Deine Persönliche Wahl. 
> Es muss Sonderzeichen, Zahlen, Groß und Kleinbuchstaben und insgesammt 8 Zeichen enthalten.
> Ich verwende hierzu gerne !ChangeMe4 - Dies enthält alle notwendigen Vorgaben.
> Da es sich hierbei um eine "Test Instanz" handelt ist damit die Sicherheit trivial.


## Gitlab Runner
Nun müssen wir den Gitlab Runner konfigurieren.
Hierzu erzeugen wir uns einen Runner Token im Gitlab. Admin -> CI/CD -> Runners -> "Create instance runner"

Den dort gezeigen Token müssen wir in der config.toml unter /runner/config/ entsprechend eintragen.
Danach muss nur der Gitlab Runner neugestartet werden.

```bash
docker compose stop runner && docker compose up -d
```

Nun sind wir "ready to go"



@TODO 
CI / CD : References, Conditional Includes 