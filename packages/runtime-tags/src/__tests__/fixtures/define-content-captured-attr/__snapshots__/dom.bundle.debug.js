// tags/child.marko
const $Wrap_content__walks = "b%c";
const $Wrap_content__template = "<!><!><!>";
const $template$1 = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Wrap_content__template);
const $walks$1 = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Wrap_content__walks);
const $Wrap_content2__$params = ($scope, $params3) => _text($scope["#text/0"], $params3[0].text);
const $Wrap_content2 = _content_resume("__tests__/tags/child.marko/content#2", "<p> </p>", "D ", 0, $Wrap_content2__$params);
const $Wrap_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $Wrap_content__input_title__OR__content = /*@__PURE__*/ _or(4, ($scope) => $Wrap_content__dynamicTag($scope, $scope.content, ($_) => ({ text: $scope._.input_title })));
const $Wrap_content__input_title = /*@__PURE__*/ _closure_get("input_title/4", $Wrap_content__input_title__OR__content, 0, "__tests__/tags/child.marko/subscribe/input_title#1");
const $Wrap_content__setup = $Wrap_content__input_title;
const $Wrap_content__content = /*@__PURE__*/ _const("content", $Wrap_content__input_title__OR__content);
const $Wrap_content__$params = ($scope, $params2) => $Wrap_content__$temp($scope, $params2[0]);
const $Wrap_content__$temp = ($scope, $temp) => $Wrap_content__content($scope, $temp.content);
function $setup$1($scope) {
	$scope["#childScope/0"]._ = $scope;
	$Wrap_content__setup($scope["#childScope/0"]);
	$Wrap_content__content($scope["#childScope/0"], $Wrap_content2($scope));
}
const $input = ($scope, input) => $input_title($scope, input.title);
const $input_title__closure = /*@__PURE__*/ _closure($Wrap_content__input_title);
const $input_title = /*@__PURE__*/ _const("input_title", $input_title__closure);
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template$1, $walks$1, $setup$1, $input);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button>change</button>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&b`)($walks$1);
const $title = /*@__PURE__*/ _let("title/2", ($scope) => $input_title($scope["#childScope/1"], $scope.title));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$title($scope, $scope.title + "!");
}));
function $setup($scope) {
	$setup$1($scope["#childScope/1"]);
	$title($scope, "a");
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
