```yaml
.default_template: &default_template
  image: node:20
  before_script:
    - npm ci

build:
  <<: *default_template
  script:
    - npm run build

test:
  <<: *default_template
  script:
    - npm test
```

```yaml
.default-job:
  image: alpine
  script:
    - echo "Default step"

my-job:
  extends: .default-job
  script:
    - echo "Custom step"

```

```yaml
.test-template:
  before_script:
    - echo "Setting up"
  script:
    - echo "Running tests"

integration-test:
  before_script:
    - !reference [.test-template, before_script]
  script:
    - !reference [.test-template, script]
    - echo "Integration tests done"
```


```yaml
# .gitlab-ci.yml
include:
  - local: /base-jobs.yml

deploy:
  extends: .base-deploy
  script:
    - echo "Custom step"
```

Code aus der base-jobs.yml
```yaml
.base-deploy:
  image: alpine
  script:
    - echo "Base deploy step"
```