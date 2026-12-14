// template.marko
const $Inner_content__walks = "D l";
const $Inner_content__template = "<b> </b>";
const $Box_content__walks = /*@__PURE__*/ ((_w0) => `/${_w0}&%b b`)($Inner_content__walks);
const $Box_content__template = /*@__PURE__*/ ((_w0) => `${_w0}<!><button>flip</button>`)($Inner_content__template);
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $Inner_content__Y__OR__z = /*@__PURE__*/ _or(4, ($scope) => _text($scope["#text/0"], $scope._.Y + $scope.z), "__tests__/template.marko_4_Y#2:14_z#3/setup");
const $Inner_content__Y = /*@__PURE__*/ _closure_get("Y/16", $Inner_content__Y__OR__z, "__tests__/template.marko_4_Y#2:14/subscribe");
const $Inner_content__setup = $Inner_content__Y;
const $Inner_content__z = /*@__PURE__*/ _const("z", $Inner_content__Y__OR__z);
const $Inner_content__$params = ($scope, $params3) => $Inner_content__$temp($scope, $params3[0]);
const $Inner_content__$temp = ($scope, $temp2) => $Inner_content__z($scope, $temp2.z);
const $if_content2__w = /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => _text($scope["#text/0"], $scope._.w), "__tests__/template.marko_3_w#2:13/setup");
const $if_content2__setup = $if_content2__w;
const $Box_content__w = /*@__PURE__*/ _const("w", $if_content2__w);
const $Box_content__a__OR__m = /*@__PURE__*/ _or(11, ($scope) => $Box_content__w($scope, $scope.m + $scope.a), "__tests__/template.marko_2_a#6_m#10/setup");
const $Box_content__Y__closure = /*@__PURE__*/ _closure($Inner_content__Y);
const $Box_content__Y = /*@__PURE__*/ _const("Y", $Box_content__Y__closure);
const $Box_content__n__OR__m = /*@__PURE__*/ _or(12, ($scope) => $Box_content__Y($scope, $scope.m + $scope.obj));
const $Box_content__m = /*@__PURE__*/ _const("m", ($scope) => {
	$Box_content__a__OR__m($scope);
	$Box_content__n__OR__m($scope);
});
const $Box_content__obj = /*@__PURE__*/ _fill_let("__tests__/template.marko_2_obj#9/fill", "obj/9", ($scope) => {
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
const $Box_content__if = /*@__PURE__*/ _if("#text/1", "<i> </i>", "D ", $if_content2__setup);
const $Box_content__f = ($scope, f) => $Box_content__if($scope, f ? 0 : 1);
const $Box_content__$params = ($scope, $params2) => $Box_content__$temp($scope, $params2[0]);
const $Box_content__$temp = ($scope, $temp) => {
	$Box_content__o($scope, $temp.o);
	$Box_content__a($scope, $temp.a);
	$Box_content__b($scope, $temp.b);
	$Box_content__f($scope, $temp.f);
};
const $if_content__input_o = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $Box_content__o($scope["#childScope/0"], $scope._.input_o), "__tests__/template.marko_1_input_o#0:4/setup");
const $if_content__setup = ($scope) => {
	$if_content__input_o._($scope);
	$if_content__input_b._($scope);
	$if_content__input_f._($scope);
	$Box_content__setup($scope["#childScope/0"]);
	$Box_content__a($scope["#childScope/0"], "A");
};
const $if_content__input_b = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $Box_content__b($scope["#childScope/0"], $scope._.input_b), "__tests__/template.marko_1_input_b#0:5/setup");
const $if_content__input_f = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $Box_content__f($scope["#childScope/0"], $scope._.input_f), "__tests__/template.marko_1_input_f#0:6/setup");
const $if = /*@__PURE__*/ _if("#text/0", $Box_content__template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($Box_content__walks), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_o($scope, input.o);
	$input_b($scope, input.b);
	$input_f($scope, input.f);
};
const $input_o = /*@__PURE__*/ _const("input_o", $if_content__input_o);
const $input_b = /*@__PURE__*/ _const("input_b", $if_content__input_b);
const $input_f = /*@__PURE__*/ _const("input_f", $if_content__input_f);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
