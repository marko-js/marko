// template.marko
const $template = "<button>+</button><ul></ul>";
const $walks = " b b";
const $for_content2__setup__$global_x = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_x#2", ($scope) => _text($scope["#text/0"], $scope._["#LoopKey"] + "." + $scope["#LoopKey"] + $scope.$global.x), "x");
const $for_content2__setup = $for_content2__setup__$global_x;
const $for_content__for = /*@__PURE__*/ _for_until_unkeyed("#text/0", "<b> </b>", "D ", $for_content2__setup);
const $for_content__setup = ($scope) => $for_content__for($scope, [2]);
const $for = /*@__PURE__*/ _for_until_unkeyed("#ul/1", "<!><!><!>", "b%", $for_content__setup);
const $n = /*@__PURE__*/ _fill("__tests__/template.marko/fill/n#1", /*@__PURE__*/ _fill_let("n/2", ($scope) => $for($scope, [$scope.n])));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$n($scope, +$scope.n + 1);
}));
function $setup($scope) {
	$n($scope, 2);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
