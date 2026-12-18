try {
  const { default: init } = await import("/ccfddl-91b0eccbd6d9e0f9.js");
  await init({ module_or_path: "/ccfddl-91b0eccbd6d9e0f9_bg.wasm" });
  if (!document.querySelector('#directory-controls-root .conference-controls')) throw new Error('Directory controls did not mount');
  window.dispatchEvent(new Event('DirectoryControlsReady'));
} catch (error) {
  console.error('Directory controls failed to load', error);
  window.dispatchEvent(new Event('DirectoryControlsFailed'));
}
