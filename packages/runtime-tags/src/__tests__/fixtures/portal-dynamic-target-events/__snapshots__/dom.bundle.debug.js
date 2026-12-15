// template.marko
const $template = "<button id=a>A</button><button id=b>B</button><button id=swap>Swap</button><button id=toggle>Toggle</button><output> </output>";
const $walks = "c b bD l";
const $target = /*@__PURE__*/ _let("target/4", ($scope) => _portal_with($scope, $scope.target, (el, fresh) => {
	if (fresh) {
		_portal_on_move($scope, 0, el);
	}
}, 1));
const $hits__OR__enabled__script = _script("__tests__/template.marko_0_hits#5_enabled#6", ($scope) => _portal_on($scope, 0, _portal_resolve($scope["Portal:1"]), "click", $scope.enabled && (() => $hits($scope, +$scope.hits + 1) - 1)));
const $hits__OR__enabled = /*@__PURE__*/ _or(7, $hits__OR__enabled__script);
const $hits = /*@__PURE__*/ _let("hits/5", ($scope) => {
	_text($scope["#text/2"], $scope.hits);
	$hits__OR__enabled($scope);
});
const $enabled = /*@__PURE__*/ _let("enabled/6", $hits__OR__enabled);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => {
	_on($scope["#button/0"], "click", function() {
		$target($scope, $scope.target === "#a" ? "#b" : "head");
	});
	_on($scope["#button/1"], "click", function() {
		$enabled($scope, !$scope.enabled);
	});
});
function $setup($scope) {
	$target($scope, "#a");
	$hits($scope, 0);
	$enabled($scope, true);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
