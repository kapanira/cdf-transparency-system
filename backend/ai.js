function analyze(projects) {
  const risk = projects.filter(p => p.funding > 400000);

  return {
    status: risk.length > 3 ? "HIGH RISK" : "STABLE"
  };
}

module.exports = analyze;
