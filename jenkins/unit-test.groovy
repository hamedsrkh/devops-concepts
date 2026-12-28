pipeline {
  agent any

  tools {
    // Must match the name in Manage Jenkins > Tools > NodeJS installations.
    nodejs 'node-26'
  }

  options {
    timeout(time: 10, unit: 'MINUTES')
    disableConcurrentBuilds(abortPrevious: true)
  }

  environment {
    CI = 'true'
    NO_COLOR = '1'
  }

  stages {
    stage('Install') {
      steps {
        sh 'pnpm install --frozen-lockfile'
      }
    }

    stage('Test') {
      steps {
        sh 'pnpm test'
      }
    }
  }
}
