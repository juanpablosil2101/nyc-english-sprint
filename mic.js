class Mic extends AudioWorkletProcessor{process(i){const c=i[0]?.[0];if(c)this.port.postMessage(new Float32Array(c));return true}}
registerProcessor("mic",Mic);
