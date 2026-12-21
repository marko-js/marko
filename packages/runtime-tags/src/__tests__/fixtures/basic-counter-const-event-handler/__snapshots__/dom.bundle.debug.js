// template.marko
const $template = "<button> </button>";
const $walks = " D l";
const $increment2__script = _script("__tests__/template.marko/effect/increment#1", ($scope) => _on($scope["#button/0"], "click", $scope.increment));
const $increment2 = /*@__PURE__*/ _const("increment", $increment2__script);
const $clickCount = /*@__PURE__*/ _let("clickCount/2", ($scope) => {
	_text($scope["#text/1"], $scope.clickCount);
	$increment2($scope, $increment($scope));
});
function $setup($scope) {
	$clickCount($scope, 0);
}
const $increment = ($scope) => function() {
	$clickCount($scope, +$scope.clickCount + 1);
};
_resumed["__tests__/template.marko/fn/$increment#0"] = $increment;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
