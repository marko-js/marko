// template.marko
const $template = "<p> </p><button class=set>set</button><button class=x>x</button>";
const $walks = "D l b b";
const $a = /*@__PURE__*/ _let_change("a/7", ($scope) => _text($scope["#text/0"], $scope.a));
const $x = /*@__PURE__*/ _let("x/6", ($scope) => $a($scope, $scope.x, $valueChange($scope)));
const $input_x = $x;
const $setup__script = _script("__tests__/template.marko/effect#1", ($scope) => {
	_on($scope["#button/1"], "click", function() {
		$a($scope, $scope.a + "!");
	});
	_on($scope["#button/2"], "click", function() {
		$x($scope, "b");
	});
});
const $setup = $setup__script;
const $input = ($scope, input) => $input_x($scope, input.x);
const $valueChange = ($scope) => function(next) {
	console.log("change", next, $scope.a);
};
_resumed["__tests__/template.marko/fn/$valueChange#0"] = $valueChange;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
