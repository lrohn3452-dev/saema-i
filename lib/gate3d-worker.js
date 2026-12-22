// SAEMA-I 3D 번개 워커: 화면이 멈추지 않게 WebGL 준비·그리기를 여기서 해요 (lib/gate3d.js의 makeScene 사용)
import * as THREE from './three/three.module.min.js';
import { makeScene } from './gate3d.js?v=9';

let api = null;
const queue = [];
const handle = m => { if (m.type === 'size') api.resize(m.w, m.h, m.dpr); else if (m.type === 'play') api.play(m.on); };
self.onmessage = async e => {
  const m = e.data || {};
  if (m.type === 'init') {
    try {
      api = await makeScene(THREE, m.canvas, m.o, false);
      self.postMessage({ type: 'ready' });
      queue.splice(0).forEach(handle);
    } catch (err) { self.postMessage({ type: 'fail', msg: String(err && err.message || err) }); }
  } else if (api) handle(m);
  else queue.push(m);
};
