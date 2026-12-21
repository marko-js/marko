// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $await_content__g = /*@__PURE__*/ _let_change("g/6", ($scope) => _text($scope["#text/0"], $scope.g));
const $await_content__input_label__OR__a = /*@__PURE__*/ _or_setup("__tests__/tags/show-await.marko/setup/input_label+a#5", 5, ($scope) => $await_content__g($scope, $scope.a + ":" + $scope._.input_label, $valueChange($scope)));
const $await_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/tags/show-await.marko/subscribe/input_label#2", "input_label/5", $await_content__input_label__OR__a);
const $await_content__setup__script = _script("__tests__/tags/show-await.marko/effect#1", ($scope) => _on($scope["#button/1"], "click", function() {
	$await_content__g($scope, "q");
}));
const $await_content__setup = ($scope) => {
	$await_content__input_label($scope);
	$await_content__setup__script($scope);
};
const $await_content__a = /*@__PURE__*/ _fill("__tests__/tags/show-await.marko/fill/a#4", /*@__PURE__*/ _fill_let("a/4", $await_content__input_label__OR__a));
const $await_content__$params = ($scope, x) => $await_content__a($scope, x);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<p> </p><button class=g>g</button>", "D l ", $await_content__setup);
const $await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $setup$1 = $await_content;
const $input_promise$1 = $await_promise;
const $input$1 = ($scope, input) => {
	$input_promise$1($scope, input.promise);
	$input_label$1($scope, input.label);
};
const $input_label__closure = /*@__PURE__*/ _closure($await_content__input_label);
const $input_label$1 = /*@__PURE__*/ _const("input_label", $input_label__closure);
const $valueChange = ($scope) => function(v) {
	$await_content__a($scope, v);
};
_resumed["__tests__/tags/show-await.marko/fn/$valueChange#0"] = $valueChange;
var show_await_default = /*@__PURE__*/ _template("__tests__/tags/show-await.marko", $template$1, "b%c", $setup$1, $input$1);

// template.marko
const $template = "<button class=set>set</button><!><!>";
const $walks = " b%c";
const $if_content__input_promise = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_promise#3", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $input_promise$1($scope["#childScope/0"], $scope._.input_promise)));
const $if_content__setup = ($scope) => {
	$if_content__input_promise._($scope);
	$if_content__l._($scope);
	$setup$1($scope["#childScope/0"]);
};
const $if_content__l = /*@__PURE__*/ _register("__tests__/template.marko/setup/l#4", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $input_label$1($scope["#childScope/0"], $scope._.l)));
const $l = /*@__PURE__*/ _fill("__tests__/template.marko/fill/l#1", /*@__PURE__*/ _fill_let("l/7", $if_content__l));
const $input_label = $l;
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$l($scope, "z");
}));
const $setup = $setup__script;
const $if = /*@__PURE__*/ _if("#text/1", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c"), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_label($scope, input.label);
	$input_show($scope, input.show);
	$input_promise($scope, input.promise);
};
const $input_promise = /*@__PURE__*/ _const("input_promise", $if_content__input_promise);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
