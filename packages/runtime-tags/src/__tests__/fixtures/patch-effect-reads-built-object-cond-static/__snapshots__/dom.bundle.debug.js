// template.marko
const $template = "<output></output>";
const $walks = " b";
const $setup = ($_) => {};
const NONE = { t: "none" };
const $item__script = _script_patch(_filled_id("__tests__/template.marko/effect/item#0 item"), ($scope) => {
	_debug_el_read($scope["#output/0"]).textContent = JSON.stringify($scope.item);
	console.log("run", JSON.stringify($scope.item));
});
const $item = /*@__PURE__*/ _const("item", $item__script);
const $input_flag__OR__input_title = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_flag+input_title#1", 5, ($scope) => $item($scope, $scope.input_flag ? { t: $scope.input_title } : NONE));
const $input_flag = /*@__PURE__*/ _const("input_flag", $input_flag__OR__input_title);
const $input_title = /*@__PURE__*/ _const("input_title", $input_flag__OR__input_title);
const $input = ($scope, input) => {
	$input_flag($scope, input.flag);
	$input_title($scope, input.title);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, " b", $setup, $input);
