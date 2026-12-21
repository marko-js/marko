// tags/show-await.marko
const $Card_content__walks = "b%c";
const $Card_content__template = "<!><!><!>";
const $template$1 = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Card_content__template);
const $walks$1 = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Card_content__walks);
const $placeholder_content = _content_resume("__tests__/tags/show-await.marko/content#3", "wait");
const $catch_content = _content_resume("__tests__/tags/show-await.marko/content#2", "failed");
const $try_content__label = /*@__PURE__*/ _closure_get_setup("__tests__/tags/show-await.marko/subscribe/label#1", "label/5", ($scope) => _text($scope["#text/0"], $scope._._.label), ($scope) => $scope._._);
const $try_content__setup = $try_content__label;
const $await_content__try = /*@__PURE__*/ _try("#text/0", "<b> </b>", "D ", $try_content__setup, $placeholder_content, $catch_content);
const $await_content__setup = $await_content__try;
const $await_content__$params = ($scope, x) => _text($scope["#text/1"], x);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<!><!><p> </p>", "b%bD ", $await_content__setup);
const $Card_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $Card_content__setup = $await_content;
const $Card_content__promise = $Card_content__await_promise;
const $Card_content__tag_input_label__closure = /*@__PURE__*/ _closure($try_content__label);
const $Card_content__tag_input_label = /*@__PURE__*/ _const("label", $Card_content__tag_input_label__closure);
const $Card_content__$params = ($scope, $params2) => $Card_content__$temp($scope, $params2[0]);
const $Card_content__$temp = ($scope, $temp) => {
	$Card_content__promise($scope, $temp.promise);
	$Card_content__tag_input_label($scope, $temp.label);
};
function $setup$1($scope) {
	$Card_content__setup($scope["#childScope/0"]);
}
const $input_promise$1 = ($scope, input_promise) => $Card_content__promise($scope["#childScope/0"], input_promise);
const $input_label$1 = ($scope, input_label) => $Card_content__tag_input_label($scope["#childScope/0"], input_label);
const $input$1 = ($scope, input) => {
	$input_promise$1($scope, input.promise);
	$input_label$1($scope, input.label);
};
var show_await_default = /*@__PURE__*/ _template("__tests__/tags/show-await.marko", $template$1, $walks$1, $setup$1, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button class=swap>swap</button>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&b`)($walks$1);
const $p = /*@__PURE__*/ _fill("__tests__/template.marko/fill/p#1", /*@__PURE__*/ _fill_let("p/6", ($scope) => $input_promise$1($scope["#childScope/1"], $scope.p)));
const $input_promise = $p;
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$p($scope, Promise.resolve("swapped"));
}));
function $setup($scope) {
	$setup$1($scope["#childScope/1"]);
	$setup__script($scope);
}
const $input_label = ($scope, input_label) => $input_label$1($scope["#childScope/1"], input_label);
const $input = ($scope, input) => {
	$input_promise($scope, input.promise);
	$input_label($scope, input.label);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
