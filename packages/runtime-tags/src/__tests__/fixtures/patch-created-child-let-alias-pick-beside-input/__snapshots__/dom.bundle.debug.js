// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $if_content__input_o = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_o#1", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $input_o$1($scope["#childScope/0"], $scope._.input_o)));
const $if_content__setup = ($scope) => {
	$if_content__input_o._($scope);
	$if_content__input_a._($scope);
	$setup$1($scope["#childScope/0"]);
};
const $if_content__input_a = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_a#2", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $input_a$1($scope["#childScope/0"], $scope._.input_a)));
const $if = /*@__PURE__*/ _if("#text/0", /*@__PURE__*/ ((_w0) => `<!>${_w0}`)($template$1), /*@__PURE__*/ ((_w0) => `b/${_w0}&`)($walks$1), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_o($scope, input.o);
	$input_a($scope, input.a);
};
const $input_o = /*@__PURE__*/ _const("input_o", $if_content__input_o);
const $input_a = /*@__PURE__*/ _const("input_a", $if_content__input_a);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);

// tags/alias-box.marko
const $template = "<!><!><button>flip</button>";
const $walks = "b%b b";
const $if_content__out = /*@__PURE__*/ _register("__tests__/tags/alias-box.marko/setup/out#3", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => _text($scope["#text/0"], $scope._.out)));
const $if_content__setup = $if_content__out;
const $if = /*@__PURE__*/ _if("#text/0", "<b> </b>", "D ", $if_content__setup);
const $setup__script = _script("__tests__/tags/alias-box.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$obj($scope, {
		k: "K",
		v: false
	});
}));
function $setup($scope) {
	$if($scope, true ? 0 : 1);
	$setup__script($scope);
}
const $out = /*@__PURE__*/ _const("out", $if_content__out);
const $input_a__OR__m = /*@__PURE__*/ _or_setup("__tests__/tags/alias-box.marko/setup/input_a+m#1", 11, ($scope) => $out($scope, $scope.m + $scope.input_a));
const $m = /*@__PURE__*/ _const("m", $input_a__OR__m);
const $k__OR__v = ($scope) => $m($scope, $scope.v ? $scope.k : "x");
const $obj = _let("obj/7", ($scope) => {
	$k($scope, $scope.obj.k);
	$v($scope, $scope.obj.v);
	$k__OR__v($scope);
});
const $k = /*@__PURE__*/ _const("k");
const $v = /*@__PURE__*/ _const("v");
const $input_o = $obj;
const $input_a = /*@__PURE__*/ _const("input_a", $input_a__OR__m);
const $input = ($scope, input) => {
	$input_o($scope, input.o);
	$input_a($scope, input.a);
};
var alias_box_default = /*@__PURE__*/ _template("__tests__/tags/alias-box.marko", $template, $walks, $setup, $input);
