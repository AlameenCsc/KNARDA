// Dynamic show/hide for new-submission form
document.addEventListener('DOMContentLoaded', function () {
  const valueChainSel = document.getElementById('valueChain');
  const prodSection    = document.getElementById('productionSection');
  const markSection    = document.getElementById('marketingSection');
  const procSection    = document.getElementById('processingSection');

  const prodTypeSel    = document.getElementById('productionType');
  const cropSection    = document.getElementById('cropSection');
  const liveSection    = document.getElementById('livestockSection');
  const fishSection    = document.getElementById('fisherySection');

  // Show/hide sections based on value chain
  if (valueChainSel) {
    valueChainSel.addEventListener('change', function () {
      prodSection.style.display = this.value === 'production' ? 'block' : 'none';
      markSection.style.display = this.value === 'marketing'   ? 'block' : 'none';
      procSection.style.display = this.value === 'processing'  ? 'block' : 'none';
    });
  }

  // Show/hide subcategories under production
  if (prodTypeSel) {
    prodTypeSel.addEventListener('change', function () {
      cropSection.style.display = this.value === 'crop'      ? 'block' : 'none';
      liveSection.style.display = this.value === 'livestock'? 'block' : 'none';
      fishSection.style.display = this.value === 'fishery'  ? 'block' : 'none';
    });
  }
});
