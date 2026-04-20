// Show the bottom sheet, hide body vertical scrollbar, and call updateSheetHeight
const showBottomSheet = () => {
  bottomSheet.classList.add("show");
  document.body.adm.overflowY = "hidden";
  updateSheetHeight(50);
};
