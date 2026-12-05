import test from 'node:test';
import assert from 'node:assert/strict';
import * as opaque from '@serenity-kit/opaque';
import { performance } from 'node:perf_hooks';

await opaque.ready;
const serverSetup = opaque.server.createSetup();
const password = 'synthetic-only-strong-test-password-2026';
const userIdentifier = 'biosins:synthetic-account';
const keyStretching = 'memory-constrained';
const timings = [];
function measured(label, fn) {
  const before = performance.now();
  const result = fn();
  timings.push({ operation: label, elapsed_ms: Math.round((performance.now()-before)*100)/100 });
  return result;
}
function register() {
  const c = opaque.client.startRegistration({ password });
  const s = measured('server registration response', () => opaque.server.createRegistrationResponse({
    serverSetup, userIdentifier, registrationRequest: c.registrationRequest
  }));
  return opaque.client.finishRegistration({
    clientRegistrationState: c.clientRegistrationState, registrationResponse: s.registrationResponse,
    password, keyStretching
  });
}
function start(record, candidate = password, identifier = userIdentifier) {
  const c = opaque.client.startLogin({ password: candidate });
  const s = measured('server start login', () => opaque.server.startLogin({
    serverSetup, userIdentifier: identifier, registrationRecord: record,
    startLoginRequest: c.startLoginRequest
  }));
  return { c, s, candidate };
}
function finish({ c, s, candidate }) {
  return opaque.client.finishLogin({ clientLoginState: c.clientLoginState, loginResponse: s.loginResponse,
    password: candidate, keyStretching });
}
function serverFinish(s, finishLoginRequest) {
  return measured('server finish login', () => opaque.server.finishLogin({
    serverLoginState: s.serverLoginState, finishLoginRequest
  }));
}
const { registrationRecord, serverStaticPublicKey } = register();
test('registration has expected public key and does not contain plaintext password', () => {
  assert.equal(serverStaticPublicKey, opaque.server.getPublicKey(serverSetup));
  assert.equal(typeof registrationRecord, 'string');
  assert.ok(!registrationRecord.includes(password));
});
test('two independent client login states access same stored account with distinct session keys', () => {
  const sessions = [];
  for (let i = 0; i < 2; i++) {
    const state = start(registrationRecord);
    const client = finish(state);
    assert.ok(client);
    assert.equal(client.serverStaticPublicKey, serverStaticPublicKey);
    const server = serverFinish(state.s, client.finishLoginRequest);
    assert.equal(client.sessionKey, server.sessionKey);
    sessions.push(server.sessionKey);
  }
  assert.notEqual(sessions[0], sessions[1]);
});
test('wrong password cannot finish login', () => {
  const state = start(registrationRecord, 'synthetic-wrong-password');
  assert.ok(!finish(state));
});
test('different user identifier cannot use the original record', () => {
  const state = start(registrationRecord, password, 'biosins:different-account');
  assert.ok(!finish(state));
});
test('finish message from one ceremony cannot authenticate another ceremony', () => {
  const first = start(registrationRecord);
  const second = start(registrationRecord);
  const client = finish(first);
  assert.ok(client);
  assert.throws(() => serverFinish(second.s, client.finishLoginRequest));
});
test('server rejects altered finish message', () => {
  const state = start(registrationRecord);
  const client = finish(state);
  assert.ok(client);
  const original = client.finishLoginRequest;
  const altered = (original[0] === 'A' ? 'B' : 'A') + original.slice(1);
  assert.throws(() => serverFinish(state.s, altered));
});
test.after(() => console.table(timings));
