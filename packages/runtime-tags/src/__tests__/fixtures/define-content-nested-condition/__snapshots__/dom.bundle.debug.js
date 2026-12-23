// tags/child.marko
const $Wrap_content__walks = "b%c";
const $Wrap_content__template = "<!><!><!>";
const $template$1 = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Wrap_content__template);
const $walks$1 = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Wrap_content__walks);
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $if_content__input_content = /*@__PURE__*/ _closure_get("input_content/5", ($scope) => $if_content__dynamicTag($scope, $scope._._.input_content), ($scope) => $scope._._, "__tests__/tags/child.marko/subscribe/input_content#1");
const $if_content__setup = $if_content__input_content;
const $Wrap_content__if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%", $if_content__setup);
const $Wrap_content__t = ($scope, t) => $Wrap_content__if($scope, t ? 0 : 1);
const $Wrap_content__$params = ($scope, $params2) => $Wrap_content__$temp($scope, $params2[0]);
const $Wrap_content__$temp = ($scope, $temp) => $Wrap_content__t($scope, $temp.t);
function $setup$1($scope) {
	$scope["#childScope/0"]._ = $scope;
}
const $input_show = ($scope, input_show) => $Wrap_content__t($scope["#childScope/0"], input_show);
const $input = ($scope, input) => {
	$input_content($scope, input.content);
	$input_show($scope, input.show);
};
const $input_content__closure = /*@__PURE__*/ _closure($if_content__input_content);
const $input_content = /*@__PURE__*/ _const("input_content", $input_content__closure);
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template$1, $walks$1, $setup$1, $input);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button>toggle</button>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&b`)($walks$1);
const $child_content = _content_resume("__tests__/template.marko/content#1", "<b>hi</b>");
const $show = /*@__PURE__*/ _let("show/2", ($scope) => $input_show($scope["#childScope/1"], $scope.show));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$show($scope, !$scope.show);
}));
function $setup($scope) {
	$setup$1($scope["#childScope/1"]);
	$input_content($scope["#childScope/1"], $child_content($scope));
	$show($scope, false);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
