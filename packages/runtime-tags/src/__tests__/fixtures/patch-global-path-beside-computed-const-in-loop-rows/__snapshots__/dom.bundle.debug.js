// template.marko
const $template = "<button>+</button><ul></ul>";
const $walks = " b b";
const $for_content__d__$global_x = /*@__PURE__*/ _fill_global_for("__tests__/template.marko_1_$global_x#0:10_d#1", "#ul/1", ($scope) => _text($scope["#text/0"], $scope.d + ":" + _debug_global_read($scope.$global, "x").y), 2, "x", "y", _global_path);
const $for_content__d = /*@__PURE__*/ _const("d", $for_content__d__$global_x);
const $for_content__setup = ($scope) => $for_content__d($scope, [2].map(String)[0]);
const $for = /*@__PURE__*/ _for_until_unkeyed("#ul/1", "<li> </li>", "D ", $for_content__setup);
const $n = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_n#2/fill", "n/2", ($scope) => $for($scope, [$scope.n]));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$n($scope, +$scope.n + 1);
}));
function $setup($scope) {
	$n($scope, 2);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
