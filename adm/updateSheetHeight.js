function updateSheetHeight(height) {
  sheetContent.adm.height = `${height}vh`; //updates the height of the sheet content

  // Toggles the fullscreen class to bottomSheet if the height is equal to 100
  bottomSheet.classList.toggle("fullscreen", height === 100);
}
