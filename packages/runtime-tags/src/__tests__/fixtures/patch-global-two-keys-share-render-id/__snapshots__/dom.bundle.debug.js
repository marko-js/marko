// template.marko
const $template = "<button>t</button><p> </p><i> </i>";
const $walks = " bD lD l";
const $n__$global_a__OR__$global_b = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_a+$global_b#1", /*@__PURE__*/ _global_or(4, ($scope) => {
	_text($scope["#text/1"], $scope.n + _debug_global_read($scope.$global, "a") + _debug_global_read($scope.$global, "b"));
	_text($scope["#text/2"], _debug_global_read($scope.$global, "b") + $scope.n + _debug_global_read($scope.$global, "a"));
}), "a", "b");
const $n = /*@__PURE__*/ _fill("__tests__/template.marko/fill/n#2", /*@__PURE__*/ _fill_let("n/3", $n__$global_a__OR__$global_b));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$n($scope, +$scope.n + 1);
}));
function $setup($scope) {
	$n($scope, 0);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
