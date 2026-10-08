
import { test, describe } from 'node:test'
import { equal } from 'node:assert'


import { LumaSDK } from '..'


describe('exists', async () => {

  test('test-mode', () => {
    const testsdk = LumaSDK.test()
    equal(testsdk instanceof LumaSDK, true,
      'LumaSDK.test() must return a client synchronously')
  })

})
