const { setHeadlessWhen } = require('@codeceptjs/configure');

setHeadlessWhen(process.env.HEADLESS);

exports.config = {
  tests: './tests/**/*.test.ts',
  output: './output',

  helpers: {
    REST: {
      endpoint: 'http://localhost:3000'
    }
  },

  include: {
    I: './steps_file.js'
  },

  require: [
    'ts-node/register'
  ],

  name: 'oms-api-framework'
};