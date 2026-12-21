// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $if_content2__out = /*@__PURE__*/ _register("__tests__/template.marko/setup/out#8", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => _text($scope["#text/0"], $scope._.out)));
const $if_content2__setup = $if_content2__out;
const $if_content__obj = _let("obj/2", ($scope) => $if_content__k($scope, $scope.obj.k));
const $if_content__input_o = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_o#2", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $if_content__obj($scope, $scope._.input_o)));
const $if_content__setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$if_content__obj($scope, {
		k: "K",
		v: false
	});
}));
const $if_content__setup = ($scope) => {
	$if_content__input_o._($scope);
	$if_content__input_b._($scope);
	$if_content__input_a._($scope);
	$if_content__on._($scope);
	$if_content__setup__script($scope);
};
const $if_content__out = /*@__PURE__*/ _const("out", $if_content2__out);
const $if_content__m__OR__a = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/m+a#6", 7, ($scope) => $if_content__out($scope, $scope.m + $scope.a));
const $if_content__m = /*@__PURE__*/ _const("m", $if_content__m__OR__a);
const $if_content__input_b__OR__k = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_b+k#5", 4, ($scope) => $if_content__m($scope, $scope.k + $scope._.input_b));
const $if_content__input_b = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_b#3", /*@__PURE__*/ _if_closure("#text/0", 0, $if_content__input_b__OR__k));
const $if_content__a = /*@__PURE__*/ _const("a", $if_content__m__OR__a);
const $if_content__input_a = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_a#4", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $if_content__a($scope, $scope._.input_a + "")));
const $if_content__if = /*@__PURE__*/ _if("#text/0", "<b> </b>", "D ", $if_content2__setup);
const $if_content__on = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $if_content__if($scope, $scope._.on ? 0 : 1));
const $if_content__k = /*@__PURE__*/ _const("k", $if_content__input_b__OR__k);
const $on = /*@__PURE__*/ _const("on");
function $setup($scope) {
	$on($scope, true);
}
const $if = /*@__PURE__*/ _if("#text/0", "<!><!><button>flip</button>", "b%b ", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_o($scope, input.o);
	$input_b($scope, input.b);
	$input_a($scope, input.a);
};
const $input_o = /*@__PURE__*/ _const("input_o", $if_content__input_o);
const $input_b = /*@__PURE__*/ _const("input_b", $if_content__input_b);
const $input_a = /*@__PURE__*/ _const("input_a", $if_content__input_a);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
