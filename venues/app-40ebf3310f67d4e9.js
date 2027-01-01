try {
  const { default: init } = await import("/ccfddl-760249fb75019e9b.js");
  await init({ module_or_path: "/ccfddl-760249fb75019e9b_bg.wasm" });
  if (!document.querySelector('#directory-controls-root .conference-controls')) throw new Error('Directory controls did not mount');
  window.dispatchEvent(new Event('DirectoryControlsReady'));
} catch (error) {
  console.error('Directory controls failed to load', error);
  window.dispatchEvent(new Event('DirectoryControlsFailed'));
}
