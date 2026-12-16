// template.marko
const $template = "<button>change</button><button>edit</button><p> </p>";
const $walks = " b bD l";
const $value = /*@__PURE__*/ _draft("value/4", ($scope) => _text($scope["#text/2"], $scope.value));
const $count = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_count#3/fill", "count/3", ($scope) => $value($scope, $scope.count));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => {
	_on($scope["#button/0"], "click", function() {
		$count($scope, +$scope.count + 1);
	});
	_on($scope["#button/1"], "click", function() {
		$value($scope, 9);
	});
});
function $setup($scope) {
	$count($scope, 0);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
