// template.marko
const $template = "<p> </p><button>log</button>";
const $walks = "D l b";
const $a2 = /*@__PURE__*/ _const("a");
const $pattern2 = ($scope, $pattern) => {
	$v($scope, $pattern.v);
	$self($scope, $pattern.self);
};
const $b = /*@__PURE__*/ _let("b/5", ($scope) => {
	_text($scope["#text/0"], $scope.b);
	$a2($scope, {
		v: $scope.b,
		self: $a($scope)
	});
	$pattern2($scope, {
		v: $scope.b,
		self: $vSelf($scope)
	});
});
const $input_x = $b;
const $c2 = /*@__PURE__*/ _const("c");
const $setup__script = _script("__tests__/template.marko/effect#3", ($scope) => _on($scope["#button/1"], "click", function() {
	console.log($scope.a.v, $scope.a.self() === $scope.a, $scope.c.self() === $scope.c, $scope.v, $scope.self() === $scope.self);
}));
function $setup($scope) {
	$c2($scope, {
		n: 1,
		self: $c($scope)
	});
	$setup__script($scope);
}
const $v = /*@__PURE__*/ _const("v");
const $self = /*@__PURE__*/ _const("self");
const $input = ($scope, input) => $input_x($scope, input.x);
const $a = ($scope) => () => $scope.a;
const $vSelf = ($scope) => () => $scope.self;
const $c = ($scope) => () => $scope.c;
_resumed["__tests__/template.marko/fn/$a#0"] = $a;
_resumed["__tests__/template.marko/fn/$vSelf#2"] = $vSelf;
_resumed["__tests__/template.marko/fn/$c#1"] = $c;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
