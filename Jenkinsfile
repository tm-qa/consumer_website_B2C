pipeline {
  agent any

  options {
    timestamps()
    disableConcurrentBuilds()
  }

  environment {
    CI = 'true'
    PATH = '/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin'
  }

  stages {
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
        sh 'npm run test:ci'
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
