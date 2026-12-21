// template.marko
const $template = "<p><!> <!></p><button class=b>b</button><button class=log>log</button>";
const $walks = "D%c%l b b";
const $a2 = /*@__PURE__*/ _let("a/8", ($scope) => $a_v($scope, $scope.a?.v));
const $b = /*@__PURE__*/ _let("b/7", ($scope) => {
	_text($scope["#text/0"], $scope.b);
	$a2($scope, {
		v: $scope.b,
		self: $a($scope)
	});
});
const $input_x = $b;
const $a_v = /*@__PURE__*/ _const("a_v", ($scope) => _text($scope["#text/1"], $scope.a_v));
const $setup__script = _script("__tests__/template.marko/effect#1", ($scope) => {
	_on($scope["#button/2"], "click", function() {
		$b($scope, $scope.b + "!");
	});
	_on($scope["#button/3"], "click", function() {
		console.log($scope.a.v, $scope.a.self() === $scope.a);
	});
});
const $setup = $setup__script;
const $input = ($scope, input) => $input_x($scope, input.x);
const $a = ($scope) => () => $scope.a;
_resumed["__tests__/template.marko/fn/$a#0"] = $a;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
