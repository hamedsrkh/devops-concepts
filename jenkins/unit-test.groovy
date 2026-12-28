pipeline {
  agent any

  tools {
    // Must match the name in Manage Jenkins > Tools > NodeJS installations.
    nodejs 'node-26'
  }

  options {
    timeout(time: 10, unit: 'MINUTES')
    disableConcurrentBuilds(abortPrevious: true)
    // Shows test colors in the log. Needs the AnsiColor plugin.
    ansiColor('xterm')
  }

  environment {
    CI = 'true'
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
