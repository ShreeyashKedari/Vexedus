export const G=6.6743e-11;
export const C=299792458;
export const M_SUN=1.98847e30;
export function schwarzschildRadius(solarMasses){if(!Number.isFinite(solarMasses)||solarMasses<=0)return NaN;return 2*G*solarMasses*M_SUN/(C*C)}
export function escapeVelocity(solarMasses,radiusM){if(!Number.isFinite(solarMasses)||solarMasses<=0||!Number.isFinite(radiusM)||radiusM<=0)return NaN;return Math.sqrt(2*G*solarMasses*M_SUN/radiusM)}
export function timeRate(solarMasses,radiusM){if(!Number.isFinite(radiusM))return NaN;const rs=schwarzschildRadius(solarMasses);return Number.isFinite(rs)&&radiusM>rs?Math.sqrt(1-rs/radiusM):NaN}
export const fmt=(n,d=2)=>new Intl.NumberFormat('en-US',{maximumFractionDigits:d}).format(n);
