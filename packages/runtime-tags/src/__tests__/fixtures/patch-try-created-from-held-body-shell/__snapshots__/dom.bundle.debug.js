// template.marko
const $template = "<!><!><!><!>";
const $walks = "b%b%c";
const $setup = ($_) => {};
const $if_content2__setup = ($scope) => $setup$1($scope["#childScope/0"]);
const $if_content__setup = ($scope) => $setup$1($scope["#childScope/0"]);
const $if = /*@__PURE__*/ _if("#text/0", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c"), $if_content__setup);
const $input_a = ($scope, input_a) => $if($scope, input_a ? 0 : 1);
const $if2 = /*@__PURE__*/ _if("#text/1", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c"), $if_content2__setup);
const $input_b = ($scope, input_b) => $if2($scope, input_b ? 0 : 1);
const $input = ($scope, input) => {
	$input_a($scope, input.a);
	$input_b($scope, input.b);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, 0, $input);

// tags/catcher.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $await_content__setup__$global_label = /*@__PURE__*/ _fill_global("__tests__/tags/catcher.marko/global/$global_label#4", ($scope) => _text($scope["#text/0"], $scope.$global.label), "label");
const $await_content__setup = $await_content__setup__$global_label;
const $await_content__$params = ($scope, v) => _text($scope["#text/1"], v);
const $catch_content = _content_resume("__tests__/tags/catcher.marko/content#0", "<s>caught</s>");
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<em><!> <!></em>", "D%c%", $await_content__setup);
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__setup__$global_value = /*@__PURE__*/ _fill_global("__tests__/tags/catcher.marko/global/$global_value#2", ($scope) => $try_content__await_promise($scope, $scope.$global.value), "value");
const $try_content__setup = ($scope) => {
	$await_content($scope);
	$try_content__setup__$global_value($scope);
};
const $try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content__setup, 0, $catch_content);
const $setup = $try;
var catcher_default = /*@__PURE__*/ _template("__tests__/tags/catcher.marko", $template, "b%c", $setup);
