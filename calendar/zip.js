// Adapted from the ticket editor's uncompressed ZIP writer.
const calendarZip = (() => {
  var crcTable = (function () {
    var table = [];
    for (var number = 0; number < 256; number++) {
      var value = number;
      for (var bit = 0; bit < 8; bit++) value = value & 1 ? 0xedb88320 ^ value >>> 1 : value >>> 1;
      table[number] = value >>> 0;
    }
    return table;
  })();
  function crc32(bytes) { var value = 0xffffffff; for (var index = 0; index < bytes.length; index++) value = crcTable[(value ^ bytes[index]) & 255] ^ value >>> 8; return (value ^ 0xffffffff) >>> 0; }
  function utf8(text) { return new TextEncoder().encode(text); }
  function concat(parts) { var length = parts.reduce(function (sum, part) { return sum + part.length; }, 0); var output = new Uint8Array(length); var offset = 0; parts.forEach(function (part) { output.set(part, offset); offset += part.length; }); return output; }
  function header(size, writer) { var bytes = new Uint8Array(size); var view = new DataView(bytes.buffer); writer(view); return bytes; }
  function makeZip(files) {
    var locals = [];
    var centrals = [];
    var offset = 0;
    var now = new Date();
    var time = now.getHours() << 11 | now.getMinutes() << 5 | now.getSeconds() >> 1;
    var date = now.getFullYear() - 1980 << 9 | now.getMonth() + 1 << 5 | now.getDate();
    Object.keys(files).forEach(function (name) {
      var nameBytes = utf8(name);
      var data = files[name];
      var crc = crc32(data);
      var local = header(30, function (view) { view.setUint32(0, 0x04034b50, true); view.setUint16(4, 20, true); view.setUint16(6, 0x800, true); view.setUint16(8, 0, true); view.setUint16(10, time, true); view.setUint16(12, date, true); view.setUint32(14, crc, true); view.setUint32(18, data.length, true); view.setUint32(22, data.length, true); view.setUint16(26, nameBytes.length, true); });
      locals.push(local, nameBytes, data);
      var central = header(46, function (view) { view.setUint32(0, 0x02014b50, true); view.setUint16(4, 20, true); view.setUint16(6, 20, true); view.setUint16(8, 0x800, true); view.setUint16(10, 0, true); view.setUint16(12, time, true); view.setUint16(14, date, true); view.setUint32(16, crc, true); view.setUint32(20, data.length, true); view.setUint32(24, data.length, true); view.setUint16(28, nameBytes.length, true); view.setUint32(42, offset, true); });
      centrals.push(central, nameBytes);
      offset += local.length + nameBytes.length + data.length;
    });
    var centralData = concat(centrals);
    var end = header(22, function (view) { view.setUint32(0, 0x06054b50, true); view.setUint16(8, Object.keys(files).length, true); view.setUint16(10, Object.keys(files).length, true); view.setUint32(12, centralData.length, true); view.setUint32(16, offset, true); });
    // Keep large PNG entries separate instead of allocating a second contiguous archive.
    return new Blob([...locals, centralData, end], {type:'application/zip'});
  }
  return makeZip;
})();
