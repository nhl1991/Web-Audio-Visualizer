function aggregateFrequencyData(
  data: Uint8Array<ArrayBuffer>,
  barCounts: number,
) {
  const count = data.length / barCounts;
  const reducedData: number[] = [];
  let sum = 0;

  for (let i = 0; i < data.length; i++) {
    sum += data[i];

    if ((i + 1) % count === 0) {
      reducedData.push(sum / count);
      sum = 0;
    }
  }

  return new Uint8Array(reducedData);
}

export default aggregateFrequencyData;