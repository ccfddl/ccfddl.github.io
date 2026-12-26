try {
  const { default: init } = await import("/ccfddl-fa6b568a5968cd8e.js");
  await init({ module_or_path: "/ccfddl-fa6b568a5968cd8e_bg.wasm" });
  if (!document.querySelector('#directory-controls-root .conference-controls')) throw new Error('Directory controls did not mount');
  window.dispatchEvent(new Event('DirectoryControlsReady'));
} catch (error) {
  console.error('Directory controls failed to load', error);
  window.dispatchEvent(new Event('DirectoryControlsFailed'));
}
