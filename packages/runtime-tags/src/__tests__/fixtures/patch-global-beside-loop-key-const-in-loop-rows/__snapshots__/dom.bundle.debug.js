// template.marko
const $template = "<button>+</button><ul></ul>";
const $walks = " b b";
const $for_content__k__$global_x = /*@__PURE__*/ _fill_global_for("__tests__/template.marko_1_$global_x#0:10_k#2", "#ul/1", ($scope) => _text($scope["#text/0"], $scope.k + ":" + _debug_global_read($scope.$global, "x")), 3, "x");
const $for_content__k = /*@__PURE__*/ _const("k", $for_content__k__$global_x);
const $for_content__setup = ($scope) => $for_content__k($scope, $scope["#LoopKey"] + "?");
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
