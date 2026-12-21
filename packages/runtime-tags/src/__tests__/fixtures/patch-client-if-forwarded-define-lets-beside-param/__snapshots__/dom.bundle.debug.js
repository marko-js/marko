// template.marko
const $Box_content__walks = "D l b";
const $Box_content__template = "<b> </b><button class=flip>flip</button>";
const $Outer_content__walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)($Box_content__walks);
const $Outer_content__template = $Box_content__template;
const $template = "<!><!><button class=toggle>toggle</button>";
const $walks = "b%b b";
const $Box_content__a2__OR__x__OR__y = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/a2+x+y#7", 8, ($scope) => _text($scope["#text/0"], $scope.x + $scope.y + $scope.a2), 2);
const $Box_content__x = _let("x/6", $Box_content__a2__OR__x__OR__y);
const $Box_content__y = _let("y/7", $Box_content__a2__OR__x__OR__y);
const $Box_content__o = ($scope, o2) => {
	$Box_content__x($scope, o2);
	$Box_content__y($scope, o2);
};
const $Box_content__a = /*@__PURE__*/ _const("a2", $Box_content__a2__OR__x__OR__y);
const $Box_content__setup__script = _script("__tests__/template.marko/effect#3", ($scope) => _on($scope["#button/1"], "click", function() {
	$Box_content__x($scope, "X");
	$Box_content__y($scope, "Y");
}));
const $Box_content__setup = $Box_content__setup__script;
const $Box_content__$params = ($scope, $params3) => $Box_content__$temp($scope, $params3[0]);
const $Box_content__$temp = ($scope, $temp2) => {
	$Box_content__o($scope, $temp2.o2);
	$Box_content__a($scope, $temp2.a2);
};
const $Outer_content__setup = ($scope) => $Box_content__setup($scope["#childScope/0"]);
const $Outer_content__o = ($scope, o) => $Box_content__o($scope["#childScope/0"], o);
const $Outer_content__a = ($scope, a) => $Box_content__a($scope["#childScope/0"], a);
const $Outer_content__$params = ($scope, $params2) => $Outer_content__$temp($scope, $params2[0]);
const $Outer_content__$temp = ($scope, $temp) => {
	$Outer_content__o($scope, $temp.o);
	$Outer_content__a($scope, $temp.a);
};
const $if_content__input_o = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_o#5", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $Outer_content__o($scope["#childScope/0"], $scope._.input_o)));
const $if_content__setup = ($scope) => {
	$if_content__input_o._($scope);
	$if_content__input_a._($scope);
	$Outer_content__setup($scope["#childScope/0"]);
};
const $if_content__input_a = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_a#6", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $Outer_content__a($scope["#childScope/0"], $scope._.input_a)));
const $if = /*@__PURE__*/ _if("#text/0", $Outer_content__template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($Outer_content__walks), $if_content__setup);
const $open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#4", /*@__PURE__*/ _fill_let("open/6", ($scope) => $if($scope, $scope.open ? 0 : 1)));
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
