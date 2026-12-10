// template.marko
const $template = "<button>t</button><p> </p><i> </i>";
const $walks = " bD lD l";
const $n__$global_a__OR__$global_b = /*@__PURE__*/ _fill_global("__tests__/template.marko_0_n#3_$global_a#6_$global_b#7", ($scope) => {
	_text($scope["#text/1"], $scope.n + _debug_global_read($scope.$global, "a") + _debug_global_read($scope.$global, "b"));
	_text($scope["#text/2"], _debug_global_read($scope.$global, "b") + $scope.n + _debug_global_read($scope.$global, "a"));
}, 4, "a", "b");
const $n = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_n#3/fill", "n/3", $n__$global_a__OR__$global_b);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$n($scope, +$scope.n + 1);
}));
function $setup($scope) {
	$n($scope, 0);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
