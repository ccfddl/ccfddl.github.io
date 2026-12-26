try {
  const { default: init } = await import("/ccfddl-cc4baa5c7ce80375.js");
  await init({ module_or_path: "/ccfddl-cc4baa5c7ce80375_bg.wasm" });
  if (!document.querySelector('#directory-controls-root .conference-controls')) throw new Error('Directory controls did not mount');
  window.dispatchEvent(new Event('DirectoryControlsReady'));
} catch (error) {
  console.error('Directory controls failed to load', error);
  window.dispatchEvent(new Event('DirectoryControlsFailed'));
}
