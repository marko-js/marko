// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $if_content__m__OR__a = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/m+a#4", 7, ($scope) => _text($scope["#text/0"], $scope.m + $scope.a));
const $if_content__m = /*@__PURE__*/ _const("m", $if_content__m__OR__a);
const $if_content__k__OR__v = ($scope) => $if_content__m($scope, $scope.v ? $scope.k : "x");
const $if_content__obj = _let("obj/2", ($scope) => {
	$if_content__k($scope, $scope.obj.k);
	$if_content__v($scope, $scope.obj.v);
	$if_content__k__OR__v($scope);
});
const $if_content__input_o = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_o#2", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $if_content__obj($scope, $scope._.input_o)));
const $if_content__setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$if_content__obj($scope, {
		k: "K",
		v: false
	});
}));
const $if_content__setup = ($scope) => {
	$if_content__input_o._($scope);
	$if_content__input_a._($scope);
	$if_content__setup__script($scope);
};
const $if_content__a = /*@__PURE__*/ _const("a", $if_content__m__OR__a);
const $if_content__input_a = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_a#3", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $if_content__a($scope, $scope._.input_a + "")));
const $if_content__k = /*@__PURE__*/ _const("k");
const $if_content__v = /*@__PURE__*/ _const("v");
const $if = /*@__PURE__*/ _if("#text/0", "<b> </b><button>flip</button>", "D l ", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_o($scope, input.o);
	$input_a($scope, input.a);
};
const $input_o = /*@__PURE__*/ _const("input_o", $if_content__input_o);
const $input_a = /*@__PURE__*/ _const("input_a", $if_content__input_a);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
