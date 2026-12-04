// Trang xem thử biểu đồ phân phối Chuẩn & Nhị thức cho Khách
import { renderDistributionSvg } from '../modules/distribution.js';

const muIn = document.getElementById('norm-mu');
const sigmaIn = document.getElementById('norm-sigma');
const nIn = document.getElementById('bin-n');
const pIn = document.getElementById('bin-p');

function updateNormal() {
  const mu = Number(muIn.value);
  const sigma = Number(sigmaIn.value);
  document.getElementById('val-mu').textContent = mu.toFixed(1);
  document.getElementById('val-sigma').textContent = sigma.toFixed(1);
  const { svg, probability } = renderDistributionSvg({
    type: 'normal',
    params: { mu, sigma },
    a: mu - sigma,
    b: mu + sigma
  });
  document.getElementById('norm-svg').innerHTML = svg;
  document.getElementById('norm-prob').textContent = `P(μ−σ ≤ X ≤ μ+σ) = ${probability.toFixed(4)}`;
}

function updateBinomial() {
  const n = Number(nIn.value);
  const p = Number(pIn.value);
  const kMax = Math.floor(n * p);
  document.getElementById('val-n').textContent = String(n);
  document.getElementById('val-p').textContent = p.toFixed(2);
  const { svg, probability } = renderDistributionSvg({
    type: 'binomial',
    params: { n, p },
    a: 0,
    b: kMax
  });
  document.getElementById('bin-svg').innerHTML = svg;
  document.getElementById('bin-prob').textContent = `P(0 ≤ X ≤ ${kMax}) = ${probability.toFixed(4)}`;
}

muIn.addEventListener('input', updateNormal);
sigmaIn.addEventListener('input', updateNormal);
nIn.addEventListener('input', updateBinomial);
pIn.addEventListener('input', updateBinomial);

updateNormal();
updateBinomial();
