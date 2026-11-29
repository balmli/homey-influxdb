const chai = require("chai");
const expect = chai.expect;

const InfluxDb = require('../lib/InfluxDb');

describe("_toBody", function () {
  const influxDb = new InfluxDb({ log: () => {} });

  it("Writes tags", function () {
    const body = influxDb._toBody([{ measurement: 'Lamp', tags: { id: 'abc', zone: 'Living_room' }, fields: { onoff: true }, timestamp: 1 }]);
    expect(body).to.eq('Lamp,id=abc,zone=Living_room onoff=true 1');
  });
  it("Leaves out empty and missing tag values (invalid line protocol)", function () {
    const body = influxDb._toBody([{ measurement: 'Lamp', tags: { id: 'abc', zoneId: undefined, zone: '' }, fields: { onoff: true }, timestamp: 1 }]);
    expect(body).to.eq('Lamp,id=abc onoff=true 1');
  });
});
