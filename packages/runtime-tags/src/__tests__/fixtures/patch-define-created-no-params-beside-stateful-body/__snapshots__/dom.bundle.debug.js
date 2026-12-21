// template.marko
const $Panel_content__walks = "b";
const $Panel_content__template = "<em>panel</em>";
const $template = "<!><!><!><button>toggle</button>";
const $walks = "b%b%b b";
const $Panel_content = _content_resume("__tests__/template.marko/content#1", $Panel_content__template, $Panel_content__walks);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1");
const $open__OR__Panel = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/open+Panel#3", 8, ($scope) => $dynamicTag($scope, $scope.open ? $scope.Panel : "div"));
const $open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#2", /*@__PURE__*/ _fill_let("open/6", $open__OR__Panel));
const $Panel = /*@__PURE__*/ _const("Panel", $open__OR__Panel);
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/2"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$open($scope, false);
	$Panel($scope, { content: $Panel_content($scope) });
	$setup__script($scope);
}
const $if = /*@__PURE__*/ _if("#text/0", $Panel_content__template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($Panel_content__walks));
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => $input_show($scope, input.show);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
