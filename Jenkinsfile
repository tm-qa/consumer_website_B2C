pipeline {
  agent any

  parameters {
    choice(name: 'Branch', choices: ['Dev_branch', 'newb2c', 'master'], description: 'Git branch to build')
    choice(name: 'groupName', choices: ['Full_suite', 'Smoke', 'Homepage', 'Car'], description: 'Playwright suite to run')
    choice(name: 'Environment', choices: ['Prod', 'Stage', 'Sanity'], description: 'Test environment')
    choice(name: 'server', choices: ['https://app.turtlemintpro.com/', 'https://app.turtlemintinsurance.com/', 'https://app.sanity.turtle-feature.com/'], description: 'Application server')
    choice(name: 'ninjaserver', choices: ['https://ninja.turtlemintinsurance.com/', 'https://ninja.sanity.turtle-feature.com/'], description: 'Ninja server')
  }

  options {
    timestamps()
    disableConcurrentBuilds()
  }

  environment {
    CI = 'true'
    PATH = '/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin'
    BASE_URL = "${params.server ?: 'https://app.turtlemintpro.com/'}"
    NINJA_SERVER = "${params.ninjaserver ?: 'https://ninja.turtlemintinsurance.com/'}"
    TEST_ENVIRONMENT = "${params.Environment ?: 'Prod'}"
  }

  stages {
    stage('Checkout selected branch') {
      steps {
        git url: 'git://127.0.0.1:9418/consumer_website_B2C', branch: "${params.Branch ?: 'newb2c'}"
      }
    }

    stage('Install dependencies') {
      steps {
        sh '''
          rm -rf allure-results allure-report test-results playwright-report
          node --version
          npm --version
          npm ci
          npx playwright install chromium
        '''
      }
    }

    stage('Run Playwright tests') {
      steps {
        sh '''
          echo "Branch: ${params.Branch}"
          echo "Suite: ${params.groupName}"
          echo "Environment: ${params.Environment}"
          echo "Server: ${params.server}"
          echo "Ninja server: ${params.ninjaserver}"

          case "${params.groupName}" in
            Smoke) npx playwright test --project=chromium --grep '@smoke' ;;
            Homepage) npx playwright test --project=chromium --grep '@Hompagevalidation|FindAdvisorePage' ;;
            Car) npx playwright test --project=chromium --grep '@smoke' ;;
            *) npm run test:ci ;;
          esac
        '''
      }
      post {
        always {
          sh 'npx allure-commandline generate allure-results --clean -o allure-report'
          archiveArtifacts artifacts: 'playwright-report/**,test-results/**,allure-results/**,allure-report/**', allowEmptyArchive: true
          allure([
            includeProperties: false,
            jdk: '',
            results: [[path: 'allure-results']]
          ])
        }
      }
    }
  }
}
