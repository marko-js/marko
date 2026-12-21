// template.marko
const $template = "<button> </button>";
const $walks = " D l";
const $a2 = /*@__PURE__*/ _fill("__tests__/template.marko/fill/a#2", /*@__PURE__*/ _fill_let("a/2", ($scope) => $a_self($scope, $scope.a?.self)));
const $a_self = /*@__PURE__*/ _const("a_self", ($scope) => _text($scope["#text/1"], typeof $scope.a_self));
const $setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/0"], "click", function() {
	$a2($scope, { self: () => $scope.a.self() });
}));
function $setup($scope) {
	$a2($scope, { self: $a($scope) });
	$setup__script($scope);
}
const $a = ($scope) => () => $scope.a;
_resumed["__tests__/template.marko/fn/$a#0"] = $a;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
