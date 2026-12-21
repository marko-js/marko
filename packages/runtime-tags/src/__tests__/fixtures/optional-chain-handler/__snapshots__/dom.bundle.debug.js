// template.marko
const $template = "<output> </output><button>toggle</button>";
const $walks = "D l b";
const $item = /*@__PURE__*/ _let("item/2", ($scope) => $item_onRead($scope, $scope.item?.onRead));
const $item_onRead = /*@__PURE__*/ _const("item_onRead", ($scope) => _text($scope["#text/0"], $scope.item_onRead?.() ?? "none"));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$item($scope, $scope.item ? undefined : { onRead: () => 1 });
}));
function $setup($scope) {
	$item($scope, undefined);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
