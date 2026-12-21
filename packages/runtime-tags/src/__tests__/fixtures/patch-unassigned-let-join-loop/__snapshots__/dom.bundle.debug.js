// template.marko
const $template = "<ul></ul>";
const $walks = " b";
const $setup = ($_) => {};
const $for_content__input_b__OR__x__OR__i = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_b+x+i#4", 3, ($scope) => _text($scope["#text/0"], $scope._.x + $scope._.input_b + $scope.i), 2);
const $for_content__input_b = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_b#2", /*@__PURE__*/ _for_closure("#ul/0", $for_content__input_b__OR__x__OR__i, 7));
const $for_content__setup = ($scope) => {
	$for_content__input_b._($scope);
	$for_content__x._($scope);
};
const $for_content__x = /*@__PURE__*/ _register("__tests__/template.marko/setup/x#3", /*@__PURE__*/ _for_closure("#ul/0", $for_content__input_b__OR__x__OR__i, 8));
const $for_content__i = /*@__PURE__*/ _const("i", $for_content__input_b__OR__x__OR__i);
const $for_content__$params = $for_content__i;
const $x = _fill_resume("__tests__/template.marko/fill/x#0", /*@__PURE__*/ _fill_let("x/6", $for_content__x));
const $input_a = $x;
const $for = /*@__PURE__*/ _for_of_unkeyed("#ul/0", "<li> </li>", "D ", $for_content__setup, $for_content__$params);
const $input_items = ($scope, input_items) => $for($scope, [input_items]);
const $input = ($scope, input) => {
	$input_a($scope, input.a);
	$input_items($scope, input.items);
	$input_b($scope, input.b);
};
const $input_b = /*@__PURE__*/ _const("input_b", $for_content__input_b);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, " b", 0, $input);
