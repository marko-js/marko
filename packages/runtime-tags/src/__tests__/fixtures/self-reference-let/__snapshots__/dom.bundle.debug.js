// template.marko
const $template = "<p> </p><button>log</button>";
const $walks = "D l b";
const $a2 = /*@__PURE__*/ _let("a/6");
const $b = /*@__PURE__*/ _let("b/5", ($scope) => {
	_text($scope["#text/0"], $scope.b);
	$a2($scope, {
		v: $scope.b,
		self: $a($scope),
		get me() {
			return $scope.a;
		}
	});
});
const $input_x = $b;
const $setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/1"], "click", function() {
	console.log($scope.a.v, $scope.a.self() === $scope.a, $scope.a.me === $scope.a);
}));
const $setup = $setup__script;
const $input = ($scope, input) => $input_x($scope, input.x);
const $a = ($scope) => () => $scope.a;
_resumed["__tests__/template.marko/fn/$a#0"] = $a;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
