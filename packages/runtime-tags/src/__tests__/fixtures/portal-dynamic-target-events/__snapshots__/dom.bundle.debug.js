// template.marko
const $template = "<button id=a>A</button><button id=b>B</button><button id=swap>Swap</button><output> </output>";
const $walks = "c bD l";
const $target = /*@__PURE__*/ _let("target/3", ($scope) => _portal_with($scope, $scope.target, (el) => {
	const $prev = _portal_resolve($scope["Portal:1"]);
	if ($prev !== el) {
		$scope["Portal:1"] = el;
		_portal_on_move($scope, 0, el);
	}
}));
const $hits__script = _script("__tests__/template.marko_0_hits#4", ($scope) => _portal_on($scope, 0, _portal_resolve($scope["Portal:1"]), "click", function() {
	$hits($scope, +$scope.hits + 1);
}));
const $hits = /*@__PURE__*/ _let("hits/4", ($scope) => {
	_text($scope["#text/1"], $scope.hits);
	$hits__script($scope);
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
