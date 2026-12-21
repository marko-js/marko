// template.marko
const $Box_content__walks = "D l b";
const $Box_content__template = "<i> </i><button>flip</button>";
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $Box_content__a__OR__m = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/a+m#4", 8, ($scope) => _text($scope["#text/0"], $scope.m + $scope.a));
const $Box_content__m = /*@__PURE__*/ _const("m", $Box_content__a__OR__m);
const $Box_content__obj = _let("obj/6", ($scope) => $Box_content__m($scope, $scope.obj + "!"));
const $Box_content__o = $Box_content__obj;
const $Box_content__a = /*@__PURE__*/ _const("a", $Box_content__a__OR__m);
const $Box_content__setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/1"], "click", function() {
	$Box_content__obj($scope, "K");
}));
const $Box_content__setup = $Box_content__setup__script;
const $Box_content__$params = ($scope, $params2) => $Box_content__$temp($scope, $params2[0]);
const $Box_content__$temp = ($scope, $temp) => {
	$Box_content__o($scope, $temp.o);
	$Box_content__a($scope, $temp.a);
};
const $if_content__input_o = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_o#3", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $Box_content__o($scope["#childScope/0"], $scope._.input_o)));
const $if_content__setup = ($scope) => {
	$if_content__input_o._($scope);
	$Box_content__setup($scope["#childScope/0"]);
	$Box_content__a($scope["#childScope/0"], "A");
};
const $if = /*@__PURE__*/ _if("#text/0", $Box_content__template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($Box_content__walks), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_o($scope, input.o);
};
const $input_o = /*@__PURE__*/ _const("input_o", $if_content__input_o);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
