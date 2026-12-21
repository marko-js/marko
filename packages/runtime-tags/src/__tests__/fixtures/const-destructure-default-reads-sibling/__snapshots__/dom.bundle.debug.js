// template.marko
const $template = "<p><!> <!></p><button class=both>both</button><button class=a>a</button>";
const $walks = "D%c%l b b";
const $a__OR__value_b = ($scope) => _text($scope["#text/1"], void 0 !== $scope.$b ? $scope.$b : $scope.a);
const $value = /*@__PURE__*/ _let("value/4", ($scope) => {
	$a($scope, $scope.value.a);
	$value_b($scope, $scope.value.b);
	$a__OR__value_b($scope);
});
const $a = /*@__PURE__*/ _const("a", ($scope) => _text($scope["#text/0"], $scope.a));
const $value_b = /*@__PURE__*/ _const("$b");
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => {
	_on($scope["#button/2"], "click", function() {
		$value($scope, {
			a: 2,
			b: 3
		});
	});
	_on($scope["#button/3"], "click", function() {
		$value($scope, { a: 4 });
	});
});
function $setup($scope) {
	$value($scope, { a: 1 });
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
