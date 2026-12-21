// tags/member-box.marko
const $template$1 = "<b> </b><button class=flip>flip</button>";
const $walks$1 = "D l b";
const $input_a__OR__m = /*@__PURE__*/ _or_setup("__tests__/tags/member-box.marko/setup/input_a+m#1", 10, ($scope) => _text($scope["#text/0"], $scope.m + $scope.input_a));
const $m = /*@__PURE__*/ _const("m", $input_a__OR__m);
const $obj_v__OR__obj_k = ($scope) => $m($scope, $scope.obj_v ? $scope.obj_k : "x");
const $obj = _let("obj/6", ($scope) => {
	$obj_v($scope, $scope.obj?.v);
	$obj_k($scope, $scope.obj?.k);
	$obj_v__OR__obj_k($scope);
});
const $obj_v = /*@__PURE__*/ _const("obj_v");
const $obj_k = /*@__PURE__*/ _const("obj_k");
const $input_o$1 = $obj;
const $input_a$1 = /*@__PURE__*/ _const("input_a", $input_a__OR__m);
const $setup__script$1 = _script("__tests__/tags/member-box.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$obj($scope, {
		k: "K",
		v: false
	});
}));
const $setup$1 = $setup__script$1;
const $input$1 = ($scope, input) => {
	$input_o$1($scope, input.o);
	$input_a$1($scope, input.a);
};
var member_box_default = /*@__PURE__*/ _template("__tests__/tags/member-box.marko", $template$1, $walks$1, $setup$1, $input$1);

// template.marko
const $template = "<!><!><button class=toggle>toggle</button>";
const $walks = "b%b b";
const $if_content__input_o = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_o#2", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $input_o$1($scope["#childScope/0"], $scope._.input_o)));
const $if_content__setup = ($scope) => {
	$if_content__input_o._($scope);
	$if_content__input_a._($scope);
	$setup$1($scope["#childScope/0"]);
};
const $if_content__input_a = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_a#3", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $input_a$1($scope["#childScope/0"], $scope._.input_a)));
const $if = /*@__PURE__*/ _if("#text/0", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1), $if_content__setup);
const $open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#1", /*@__PURE__*/ _fill_let("open/6", ($scope) => $if($scope, $scope.open ? 0 : 1)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$open($scope, true);
	$setup__script($scope);
}
const $input = ($scope, input) => {
	$input_o($scope, input.o);
	$input_a($scope, input.a);
};
const $input_o = /*@__PURE__*/ _const("input_o", $if_content__input_o);
const $input_a = /*@__PURE__*/ _const("input_a", $if_content__input_a);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
