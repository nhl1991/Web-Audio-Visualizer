import { BASS_BIN_COUNT } from "../visualizers/particles/config";
function getBassIntensity(data: Uint8Array<ArrayBuffer>) {

    const bassData = data.slice(0, BASS_BIN_COUNT);
    const bassSum = bassData.reduce((sum, value) => sum + value, 0);
    const bassAverage = bassSum / bassData.length;
    const bassIntensity = bassAverage / 255;
    return bassIntensity;
}

export default getBassIntensity;