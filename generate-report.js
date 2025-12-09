const options = {
    theme: 'bootstrap',
    jsonFile: 'reports/cucumber-report.json',
    output: 'reports/cucumber-report.html',
    reportSuiteAsScenarios: true,
    lauchReport: true,
    medadata: {
        'App Version': '1.0.0',
        'Test Enviroment': 'STAGING',
        'Browser': 'Chromium',
        'Platform': process.platform,
    },
}

reportError.generate(options)