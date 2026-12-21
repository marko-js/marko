// template.marko
const $template = "<!><!><!><!>";
const $walks = "b%b%c";
const $if_content3__out = /*@__PURE__*/ _register("__tests__/template.marko/setup/out#10", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => _text($scope["#text/0"], $scope._.out)));
const $if_content3__setup = $if_content3__out;
const $if_content2__out = /*@__PURE__*/ _const("out", $if_content3__out);
const $if_content2__m__OR__a = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/m+a#8", 7, ($scope) => $if_content2__out($scope, $scope.m + $scope.a));
const $if_content2__a = /*@__PURE__*/ _const("a", $if_content2__m__OR__a);
const $if_content2__input_a = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_a#6", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $if_content2__a($scope, $scope._.input_a + "")));
const $if_content2__setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$if_content2__obj($scope, {
		k: "K",
		v: false
	});
}));
const $if_content2__setup = ($scope) => {
	$if_content2__input_a._($scope);
	$if_content2__input_o._($scope);
	$if_content2__on._($scope);
	$if_content2__setup__script($scope);
};
const $if_content2__m = /*@__PURE__*/ _const("m", $if_content2__m__OR__a);
const $if_content2__k__OR__v = ($scope) => $if_content2__m($scope, $scope.v ? $scope.k : "x");
const $if_content2__obj = _let("obj/2", ($scope) => {
	$if_content2__k($scope, $scope.obj.k);
	$if_content2__v($scope, $scope.obj.v);
	$if_content2__k__OR__v($scope);
});
const $if_content2__input_o = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_o#7", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $if_content2__obj($scope, $scope._.input_o)));
const $if_content2__if = /*@__PURE__*/ _if("#text/0", "<b> </b>", "D ", $if_content3__setup);
const $if_content2__on = /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $if_content2__if($scope, $scope._.on ? 0 : 1));
const $if_content2__k = /*@__PURE__*/ _const("k");
const $if_content2__v = /*@__PURE__*/ _const("v");
const $else_content__input_a = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_a#4", /*@__PURE__*/ _if_closure("#text/0", 1, ($scope) => _text($scope["#text/0"], $scope._.input_a)));
const $else_content__setup = $else_content__input_a;
const $if_content__input_a = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_a#2", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => _text($scope["#text/0"], $scope._.input_a)));
const $if_content__setup = $if_content__input_a;
const $if = /*@__PURE__*/ _if("#text/0", "<i> </i>", "D ", $if_content__setup, "<u> </u>", "D ", $else_content__setup);
const $on = /*@__PURE__*/ _const("on");
function $setup($scope) {
	$if($scope, globalThis.__ALIAS_PICK_BRANCH_MOVED__ ? 0 : 1);
	$on($scope, true);
}
const $if2 = /*@__PURE__*/ _if("#text/1", "<!><!><button>flip</button>", "b%b ", $if_content2__setup);
const $input_show = ($scope, input_show) => $if2($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_a($scope, input.a);
	$input_show($scope, input.show);
	$input_o($scope, input.o);
};
const $input_a = /*@__PURE__*/ _const("input_a", ($scope) => {
	$if_content__input_a($scope);
	$else_content__input_a($scope);
	$if_content2__input_a($scope);
});
const $input_o = /*@__PURE__*/ _const("input_o", $if_content2__input_o);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
