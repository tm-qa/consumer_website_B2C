pipeline {
  agent any

  parameters {
    choice(name: 'Branch', choices: ['newb2c', 'master', 'Dev_branch'], description: 'Git branch to build')
    choice(name: 'Server', choices: ['Prod', 'Sanity'], description: 'Environment server')
  }

  options {
    timestamps()
    disableConcurrentBuilds()
  }

  environment {
    CI = 'true'
    PATH = '/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin'
    SELECTED_BRANCH = "${params.Branch ?: 'newb2c'}"
    SELECTED_SERVER = "${params.Server ?: 'Prod'}"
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
          if [ "$SELECTED_SERVER" = "Sanity" ]; then
            export BASE_URL='https://www.wpc.sanity.turtle-feature.com/'
            unset OTP_NAMESPACE
          else
            export BASE_URL='https://www.turtlemintinsurance.com/'
            unset OTP_NAMESPACE
          fi

          echo "Branch: $SELECTED_BRANCH"
          echo "Server: $SELECTED_SERVER"
          echo "Base URL: $BASE_URL"

          npm run test:ci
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
