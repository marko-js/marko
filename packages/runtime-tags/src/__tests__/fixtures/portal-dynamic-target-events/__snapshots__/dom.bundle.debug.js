// template.marko
const $template = "<button id=a>A</button><button id=b>B</button><button id=swap>Swap</button><output> </output>";
const $walks = "c bD l";
const $target__OR__hits__script = _script("__tests__/template.marko_0_target#2_hits#3", ($scope) => _portal_with($scope, $scope.target, (el) => _portal_on($scope, 0, el, "click", function() {
	$hits($scope, +$scope.hits + 1);
})));
const $target__OR__hits = /*@__PURE__*/ _or(4, $target__OR__hits__script);
const $target = /*@__PURE__*/ _let("target/2", $target__OR__hits);
const $hits = /*@__PURE__*/ _let("hits/3", ($scope) => {
	_text($scope["#text/1"], $scope.hits);
	$target__OR__hits($scope);
});
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$target($scope, $scope.target === "#a" ? "#b" : "#a");
}));
function $setup($scope) {
	$target($scope, "#a");
	$hits($scope, 0);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
