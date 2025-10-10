# Commit Hook

Hier findest du einen commit-msg Hook.

Dieser wird nach dem Ausführen des Befehls "git commit ..." ausgeführt und bevor die Git Commit Message konkret gespeichert wird.

Damit dieser Git Hook gültig bzw ausführbar wird, muss dieser wie folgt behandelt werden:

Ablage des Hooks nach: .git/hooks

Danach ausführen:
```bash
chmod +x commit-msg
```

Die Commit Message Struktur welche durch diesen Hook vorgegeben wird sieht wie folgt aus:

```bash
[<COMMIT_TYPE>]: <IMPERATIVE_COMMIT_MSG_HEADLINE>

<COMMIT_MSG_CONTENT>

[RELATION_TYPE]: #ABC-123
```

COMMIT_TYPE:
- BUGFIX
- TASK
- FEATURE
- SECURITY
- CHORE
- CLEANUP

IMPERATIVE_COMMIT_MSG_HEADLINE = IMPERATIVE_VERB YOUR_MESSAGE
IMPERATIVE_VERB:
- Add
- Fix
- Update
- Remove
- Refactor
- Improve
- Change
- Delete
- Create

RELATION_TYPE:
- ISSUE
- TICKET
- RELATED