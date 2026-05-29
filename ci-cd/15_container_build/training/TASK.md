# Aufgabe

## 1. Container Pre Build
Pflege bei dir die Dateien:
- .dockerignore
- .gitignore
- Dockerfile
- index.html
- .gitlab/docker/build.yml

ein. Sodass der Job pre_container_build erfolgreich ausgeführt wird

## 2. Bedingungen
Pflege eigenständig Bedingungen ein wie z.B.:
```yaml
rules:
  - exists:
      - Dockerfile
```
damit die Pipeline nur auf Grundlage der Bedingung ausgeführt wird.


## 3. Artefakte
Binde in den pre_container_build eigenständig das Konzept der Artefakte ein,
sodass die erstellte Tarball aus dem `buildah bud` als Artefakt gespeichert wird.

## 4. Implementierung zweite Stage mit Dependency zur pre_container_build
Bind die nächste Stage mit einem Job ein, welche eine Abhängigkeit zur pre_container_build hat.
Dieser Job soll die CVE Prüfung der Tarball Datei übernehmen.

## 5. Optimierung der Ausführungszeit von Trivy
Binde das Konzept von Caching in den zweiten Job ein, welcher den trivycache enthält.
Das führt zu einer beschleunigten Ausführung von Trivy. Der Cache muss nicht neuaufgebaut werden.

## 6. Prod Container build
Erstelle einen Job in einer neuen Stage, dieser soll nur z.B. auf Erstellung eines Tags ausgeführt werden.
Hierbei soll der Container gebaut und in der Registry abgelegt werden.

## 7. Pipeline Scheduler
Lasse die ersten beiden Pipeline Steps regelmäßig, zeitgesteuert, ausführen.
Grund: Wir möchten die neusten Versionen dazu vorliegen haben.

## 8. Wartbarkeit optimieren
Optimiere die Wartbarkeit des Codes durch Referenzierungen von Code Duplikaten und Verwendung von includes

## 9. BONUS
Lasse auf Grundlage von Step 7. die CI Pipeline einen Merge Request erzeugen mit den neusten Änderungen z.B. Versionsänderungen im Container.
Sobald der Merge Request akzeptiert wurde, soll ein Tag automatisch erzeugt werden.