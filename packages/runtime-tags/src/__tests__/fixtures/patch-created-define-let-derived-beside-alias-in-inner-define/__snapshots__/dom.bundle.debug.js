// template.marko
const $Inner_content__walks = "D l";
const $Inner_content__template = "<b> </b>";
const $Box_content__walks = /*@__PURE__*/ ((_w0) => `/${_w0}&D l b`)($Inner_content__walks);
const $Box_content__template = /*@__PURE__*/ ((_w0) => `${_w0}<i> </i><button>flip</button>`)($Inner_content__template);
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $Inner_content__Y__OR__z = /*@__PURE__*/ _or(4, ($scope) => _text($scope["#text/0"], $scope._.Y + $scope.z), "__tests__/template.marko_3_Y#2:13_z#3/setup");
const $Inner_content__Y = /*@__PURE__*/ _closure_get("Y/14", $Inner_content__Y__OR__z, "__tests__/template.marko_3_Y#2:13/subscribe");
const $Inner_content__setup = $Inner_content__Y;
const $Inner_content__z = /*@__PURE__*/ _const("z", $Inner_content__Y__OR__z);
const $Inner_content__$params = ($scope, $params3) => $Inner_content__$temp($scope, $params3[0]);
const $Inner_content__$temp = ($scope, $temp2) => $Inner_content__z($scope, $temp2.z);
const $Box_content__a__OR__m = /*@__PURE__*/ _or(10, ($scope) => _text($scope["#text/1"], $scope.m + $scope.a), "__tests__/template.marko_2_a#6_m#9/setup");
const $Box_content__Y__closure = /*@__PURE__*/ _closure($Inner_content__Y);
const $Box_content__Y = /*@__PURE__*/ _const("Y", $Box_content__Y__closure);
const $Box_content__n__OR__m = /*@__PURE__*/ _or(11, ($scope) => $Box_content__Y($scope, $scope.m + $scope.obj));
const $Box_content__m = /*@__PURE__*/ _const("m", ($scope) => {
	$Box_content__a__OR__m($scope);
	$Box_content__n__OR__m($scope);
});
const $Box_content__obj = /*@__PURE__*/ _fill_let("__tests__/template.marko_2_obj#8/fill", "obj/8", ($scope) => {
	$Box_content__m($scope, $scope.obj + "!");
	$Box_content__n__OR__m($scope);
});
const $Box_content__o = $Box_content__obj;
const $Box_content__a = /*@__PURE__*/ _const("a", $Box_content__a__OR__m);
const $Box_content__setup__script = _script("__tests__/template.marko_2", ($scope) => _on($scope["#button/2"], "click", function() {
	$Box_content__obj($scope, "K");
}));
const $Box_content__setup = ($scope) => {
	$scope["#childScope/0"]._ = $scope;
	$Inner_content__setup($scope["#childScope/0"]);
	$Box_content__setup__script($scope);
};
const $Box_content__b = ($scope, b) => $Inner_content__z($scope["#childScope/0"], b);
const $Box_content__$params = ($scope, $params2) => $Box_content__$temp($scope, $params2[0]);
const $Box_content__$temp = ($scope, $temp) => {
	$Box_content__o($scope, $temp.o);
	$Box_content__a($scope, $temp.a);
	$Box_content__b($scope, $temp.b);
};
const $if_content__input_o = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $Box_content__o($scope["#childScope/0"], $scope._.input_o), "__tests__/template.marko_1_input_o#0:4/setup");
const $if_content__setup = ($scope) => {
	$if_content__input_o._($scope);
	$if_content__input_b._($scope);
	$Box_content__setup($scope["#childScope/0"]);
	$Box_content__a($scope["#childScope/0"], "A");
};
const $if_content__input_b = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $Box_content__b($scope["#childScope/0"], $scope._.input_b), "__tests__/template.marko_1_input_b#0:5/setup");
const $if = /*@__PURE__*/ _if("#text/0", $Box_content__template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($Box_content__walks), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_o($scope, input.o);
	$input_b($scope, input.b);
};
const $input_o = /*@__PURE__*/ _const("input_o", $if_content__input_o);
const $input_b = /*@__PURE__*/ _const("input_b", $if_content__input_b);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
