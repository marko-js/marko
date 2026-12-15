// template.marko
const $template = "<p> </p><button>assign</button><button>source</button>";
const $walks = "D l b b";
const $d = /*@__PURE__*/ _draft("d/4", ($scope) => _text($scope["#text/0"], $scope.d));
const $n = /*@__PURE__*/ _let("n/3", ($scope) => $d($scope, $scope.n % 2));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => {
	_on($scope["#button/1"], "click", function() {
		$d($scope, 9);
	});
	_on($scope["#button/2"], "click", function() {
		$n($scope, +$scope.n + 1);
	});
});
function $setup($scope) {
	$n($scope, 1);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
