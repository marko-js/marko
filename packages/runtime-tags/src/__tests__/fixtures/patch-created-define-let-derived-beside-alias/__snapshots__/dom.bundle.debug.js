// template.marko
const $Box_content__walks = "D lD l b";
const $Box_content__template = "<b> </b><i> </i><button>flip</button>";
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $Box_content__a__OR__m = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/a+m#6", 10, ($scope) => _text($scope["#text/1"], $scope.m + $scope.a));
const $Box_content__b__OR__Y = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/b+Y#7", 14, ($scope) => _text($scope["#text/0"], $scope.Y + $scope.b));
const $Box_content__Y = /*@__PURE__*/ _const("Y", $Box_content__b__OR__Y);
const $Box_content__n__OR__m = /*@__PURE__*/ _or(11, ($scope) => $Box_content__Y($scope, $scope.m + $scope.obj));
const $Box_content__m = /*@__PURE__*/ _const("m", ($scope) => {
	$Box_content__a__OR__m($scope);
	$Box_content__n__OR__m($scope);
});
const $Box_content__obj = /*@__PURE__*/ _fill("__tests__/template.marko/fill/obj#5", /*@__PURE__*/ _fill_let("obj/8", ($scope) => {
	$Box_content__m($scope, $scope.obj + "!");
	$Box_content__n__OR__m($scope);
}));
const $Box_content__o = $Box_content__obj;
const $Box_content__a = /*@__PURE__*/ _const("a", $Box_content__a__OR__m);
const $Box_content__b = /*@__PURE__*/ _const("b", $Box_content__b__OR__Y);
const $Box_content__setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/2"], "click", function() {
	$Box_content__obj($scope, "K");
}));
const $Box_content__setup = $Box_content__setup__script;
const $Box_content__$params = ($scope, $params2) => $Box_content__$temp($scope, $params2[0]);
const $Box_content__$temp = ($scope, $temp) => {
	$Box_content__o($scope, $temp.o);
	$Box_content__a($scope, $temp.a);
	$Box_content__b($scope, $temp.b);
};
const $if_content__input_o = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_o#3", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $Box_content__o($scope["#childScope/0"], $scope._.input_o)));
const $if_content__setup = ($scope) => {
	$if_content__input_o._($scope);
	$if_content__input_b._($scope);
	$Box_content__setup($scope["#childScope/0"]);
	$Box_content__a($scope["#childScope/0"], "A");
};
const $if_content__input_b = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_b#4", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $Box_content__b($scope["#childScope/0"], $scope._.input_b)));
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
