// template.marko
const $template = "<html lang=en><head><title>x</title></head><body><main><!><p class=counts><!>:<!></p><button class=hit>hit</button><button class=toggle>toggle</button></main></body></html>";
const $walks = "DbE%bD%c%lb n";
const $if_content__b__script = _script("__tests__/template.marko_1_b#0:5", ($scope) => _portal_on($scope, 0, _portal_el("body"), "click", function() {
	$b($scope._, +$scope._.b + 1);
}));
const $if_content__b = /*@__PURE__*/ _if_closure("#text/0", 0, $if_content__b__script);
const $if_content__setup = $if_content__b;
const $a__script = _script("__tests__/template.marko_0_a#4", ($scope) => _portal_on($scope, 0, _portal_el("body"), "click", function() {
	$a($scope, +$scope.a + 1);
}));
const $a = /*@__PURE__*/ _let("a/4", ($scope) => {
	_text($scope["#text/1"], $scope.a);
	$a__script($scope);
});
const $b = /*@__PURE__*/ _let("b/5", ($scope) => {
	_text($scope["#text/2"], $scope.b);
	$if_content__b($scope);
});
const $if = /*@__PURE__*/ _if("#text/0", 0, 0, $if_content__setup);
const $open = /*@__PURE__*/ _let("open/6", ($scope) => $if($scope, $scope.open ? 0 : 1));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/3"], "click", function(e) {
	e.stopPropagation();
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$a($scope, 0);
	$b($scope, 0);
	$open($scope, true);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
