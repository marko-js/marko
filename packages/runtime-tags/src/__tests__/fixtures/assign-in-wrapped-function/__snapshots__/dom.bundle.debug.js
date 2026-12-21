// template.marko
const $template = "<button> </button>";
const $walks = " D l";
function identity(fn) {
	return fn;
}
const $count__script = _script("__tests__/template.marko/effect/count#0", ($scope) => _on($scope["#button/0"], "click", identity(() => {
	$count($scope, +$scope.count + 1);
})));
const $count = /*@__PURE__*/ _let("count/2", ($scope) => {
	_text($scope["#text/1"], $scope.count);
	$count__script($scope);
});
function $setup($scope) {
	$count($scope, 0);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
