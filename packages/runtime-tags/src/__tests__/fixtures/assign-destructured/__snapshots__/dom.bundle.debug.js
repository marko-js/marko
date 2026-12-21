// template.marko
const $template = "<button><!>:<!></button>";
const $walks = " D%c%l";
const $bar = /*@__PURE__*/ _let("bar/3", ($scope) => _text($scope["#text/2"], $scope.bar));
const $pattern2 = ($scope, $pattern) => {
	$foo2($scope, $pattern.foo);
	$fooChange2($scope, $pattern.fooChange);
};
function $setup($scope) {
	$bar($scope, 0);
	$pattern2($scope, {
		foo: 1,
		fooChange: $foo($scope)
	});
}
const $foo2 = ($scope, foo) => _text($scope["#text/1"], foo);
const $fooChange2__script = _script("__tests__/template.marko/effect/$fooChange#1", ($scope) => _on($scope["#button/0"], "click", function() {
	$scope.$fooChange($scope.bar + 1);
}));
const $fooChange2 = /*@__PURE__*/ _const("$fooChange", $fooChange2__script);
const $foo = ($scope) => function(v) {
	$bar($scope, v);
};
_resumed["__tests__/template.marko/fn/$foo#0"] = $foo;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
