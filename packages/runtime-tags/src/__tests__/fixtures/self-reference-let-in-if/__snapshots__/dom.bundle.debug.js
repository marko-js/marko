// template.marko
const $template = "<button class=toggle>toggle</button><!><!>";
const $walks = " b%c";
const $if_content__a = /*@__PURE__*/ _let("a/2");
const $if_content__b = /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => {
	_text($scope["#text/0"], $scope._.b);
	$if_content__a($scope, {
		v: $scope._.b,
		self: $a($scope)
	});
});
const $if_content__setup__script = _script("__tests__/template.marko/effect#2", ($scope) => _on($scope["#button/1"], "click", function() {
	console.log($scope.a.v, $scope.a.self() === $scope.a);
}));
const $if_content__setup = ($scope) => {
	$if_content__b._($scope);
	$if_content__setup__script($scope);
};
const $b = /*@__PURE__*/ _let("b/5");
const $input_x = $b;
const $if = /*@__PURE__*/ _if("#text/1", "<p> </p><button class=log>log</button>", "D l ", $if_content__setup);
const $show = /*@__PURE__*/ _let("show/6", ($scope) => $if($scope, $scope.show ? 0 : 1));
const $setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/0"], "click", function() {
	$show($scope, !$scope.show);
}));
function $setup($scope) {
	$show($scope, true);
	$setup__script($scope);
}
const $input = ($scope, input) => $input_x($scope, input.x);
const $a = ($scope) => () => $scope.a;
_resumed["__tests__/template.marko/fn/$a#0"] = $a;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
