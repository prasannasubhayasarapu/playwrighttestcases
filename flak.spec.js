//playwright provides a mechaism to retrieve the tests and re-run the test again whenever tests failed

//sometimes test cases will failes due to some intermitent issues again ru it will pass
//these type of test are called flaky tests

//Retries and flaky tests:
//1.passed=no retry
//2.failed-retry-failed
//.failed-retry-passed  fleky tests

//#give failing tests 3 retry atttempts
//npx playwright test --retries=3
//goto config -set retries: optio as number of runs

//in command line or config file