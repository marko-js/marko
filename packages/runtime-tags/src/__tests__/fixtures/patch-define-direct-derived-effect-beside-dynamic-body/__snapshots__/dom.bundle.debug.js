// template.marko
const $Panel_content__walks = "D l";
const $Panel_content__template = "<em> </em>";
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<!><button>toggle</button>`)($Panel_content__template);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&%b b`)($Panel_content__walks);
const $Panel_content__shout__script = _script_patch(_filled_id("__tests__/template.marko/effect/shout#2 shout"), ($scope) => document.body.dataset.label = $scope.shout);
const $Panel_content__shout = /*@__PURE__*/ _const("shout", ($scope) => {
	_text($scope["#text/0"], $scope.shout);
	$Panel_content__shout__script($scope);
});
const $Panel_content__label = ($scope, label) => $Panel_content__shout($scope, label + "!");
const $Panel_content__$params = ($scope, $params2) => $Panel_content__$temp($scope, $params2[0]);
const $Panel_content__$temp = ($scope, $temp) => $Panel_content__label($scope, $temp.label);
const $Panel_content = _content_resume("__tests__/template.marko/content#1", $Panel_content__template, $Panel_content__walks, 0, $Panel_content__$params);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1");
const $input_label__OR__open__OR__Panel = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_label+open+Panel#4", 8, ($scope) => $dynamicTag($scope, $scope.open ? "b" : $scope.Panel, ($_) => ({ label: $scope.input_label })), 2);
const $open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#3", /*@__PURE__*/ _fill_let("open/6", $input_label__OR__open__OR__Panel));
const $Panel = /*@__PURE__*/ _const("Panel", $input_label__OR__open__OR__Panel);
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/2"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$open($scope, false);
	$Panel($scope, { content: $Panel_content($scope) });
	$setup__script($scope);
}
const $input_label = /*@__PURE__*/ _const("input_label", ($scope) => {
	$Panel_content__label($scope["#childScope/0"], $scope.input_label);
	$input_label__OR__open__OR__Panel($scope);
});
const $input = ($scope, input) => $input_label($scope, input.label);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
