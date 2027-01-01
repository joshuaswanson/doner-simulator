import { unpackLight } from './sharedexponent.js';

self.onmessage = ({ data: { id, file } }) => {
  try {
    const unpacked = unpackLight(file);
    self.postMessage({ id, ...unpacked }, [unpacked.light.buffer]);
  } catch (error) {
    self.postMessage({ id, error: String(error) });
  }
};

self.postMessage({ ready: true });
