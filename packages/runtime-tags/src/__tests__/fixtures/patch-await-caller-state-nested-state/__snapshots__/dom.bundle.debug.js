// tags/shows.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $await_content2__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/tags/shows.marko/subscribe/input_label#1", "input_label/6", ($scope) => _text($scope["#text/2"], $scope._._.input_label), ($scope) => $scope._._);
const $await_content2__setup = ($scope) => {
	$await_content2__input_label($scope);
	$await_content2__v($scope);
};
const $await_content2__v = /*@__PURE__*/ _closure_get_setup("__tests__/tags/shows.marko/subscribe/v#2", "v/8", ($scope) => _text($scope["#text/0"], $scope._.v));
const $await_content2__$params = ($scope, x) => _text($scope["#text/1"], x);
const $await_content2 = /*@__PURE__*/ _await_content("#text/0", "<b><!> <!> <!></b>", "D%c%c%", $await_content2__setup);
const $await_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content2__$params);
const $await_content__p = /*@__PURE__*/ _closure_get_setup("__tests__/tags/shows.marko/subscribe/p#0", "p/7", ($scope) => $await_content__await_promise($scope, $scope._.p));
const $await_content__setup = ($scope) => {
	$await_content__p($scope);
	$await_content2($scope);
};
const $await_content__v__closure = /*@__PURE__*/ _closure($await_content2__v);
const $await_content__v = /*@__PURE__*/ _const("v", $await_content__v__closure);
const $await_content__$params = $await_content__v;
const $p__closure = /*@__PURE__*/ _closure($await_content__p);
const $p = _fill_resume("__tests__/tags/shows.marko/fill/p#3", /*@__PURE__*/ _fill_let("p/5", $p__closure));
function $setup$1($scope) {
	$await_content($scope);
	$p($scope, Promise.resolve("x"));
}
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<!><!><!>", "b%", $await_content__setup);
const $await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $input_promise = $await_promise;
const $input$1 = ($scope, input) => {
	$input_promise($scope, input.promise);
	$input_label$1($scope, input.label);
};
const $input_label__closure = /*@__PURE__*/ _closure($await_content2__input_label);
const $input_label$1 = /*@__PURE__*/ _const("input_label", $input_label__closure);
var shows_default = /*@__PURE__*/ _template("__tests__/tags/shows.marko", $template$1, "b%c", $setup$1, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $q = _fill_resume("__tests__/template.marko/fill/q#0", /*@__PURE__*/ _fill_let("q/4", ($scope) => $input_promise($scope["#childScope/0"], $scope.q)));
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
	$q($scope, resolveAfter(1, 1));
}
const $input_label = ($scope, input_label) => $input_label$1($scope["#childScope/0"], input_label);
const $input = ($scope, input) => $input_label($scope, input.label);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
