// template.marko
const $Box_content__walks = "D l b";
const $Box_content__template = "<b> </b><button class=flip>flip</button>";
const $template = "<!><!><button class=toggle>toggle</button>";
const $walks = "b%b b";
const $Box_content__a__OR__x__OR__y = /*@__PURE__*/ _or(8, ($scope) => _text($scope["#text/0"], $scope.x + $scope.y + $scope.a), "__tests__/template.marko_2_a#5_x#6_y#7/setup", 2);
const $Box_content__x = _let("x/6", $Box_content__a__OR__x__OR__y);
const $Box_content__y = _let("y/7", $Box_content__a__OR__x__OR__y);
const $Box_content__o = ($scope, o) => {
	$Box_content__x($scope, o);
	$Box_content__y($scope, o);
};
const $Box_content__a = /*@__PURE__*/ _const("a", $Box_content__a__OR__x__OR__y);
const $Box_content__setup__script = _script("__tests__/template.marko_2", ($scope) => _on($scope["#button/1"], "click", function() {
	$Box_content__x($scope, "X");
	$Box_content__y($scope, "Y");
}));
const $Box_content__setup = $Box_content__setup__script;
const $Box_content__$params = ($scope, $params2) => $Box_content__$temp($scope, $params2[0]);
const $Box_content__$temp = ($scope, $temp) => {
	$Box_content__o($scope, $temp.o);
	$Box_content__a($scope, $temp.a);
};
const $if_content__input_o = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $Box_content__o($scope["#childScope/0"], $scope._.input_o), "__tests__/template.marko_1_input_o#0:4/setup");
const $if_content__setup = ($scope) => {
	$if_content__input_o._($scope);
	$if_content__input_a._($scope);
	$Box_content__setup($scope["#childScope/0"]);
};
const $if_content__input_a = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $Box_content__a($scope["#childScope/0"], $scope._.input_a), "__tests__/template.marko_1_input_a#0:5/setup");
const $if = /*@__PURE__*/ _if("#text/0", $Box_content__template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($Box_content__walks), $if_content__setup);
const $open = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_open#6/fill", "open/6", ($scope) => $if($scope, $scope.open ? 0 : 1));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/1"], "click", function() {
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
