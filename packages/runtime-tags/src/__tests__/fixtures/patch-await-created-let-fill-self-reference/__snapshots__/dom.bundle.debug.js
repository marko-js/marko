// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $if_content__input_promise = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_promise#1", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $input_promise$1($scope["#childScope/0"], $scope._.input_promise)));
const $if_content__setup = ($scope) => {
	$if_content__input_promise._($scope);
	$if_content__input_label._($scope);
	$setup$1($scope["#childScope/0"]);
};
const $if_content__input_label = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_label#2", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $input_label$1($scope["#childScope/0"], $scope._.input_label)));
const $if = /*@__PURE__*/ _if("#text/0", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c"), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_promise($scope, input.promise);
	$input_label($scope, input.label);
};
const $input_promise = /*@__PURE__*/ _const("input_promise", $if_content__input_promise);
const $input_label = /*@__PURE__*/ _const("input_label", $if_content__input_label);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);

// tags/show-await.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $await_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/tags/show-await.marko/subscribe/input_label#2", "input_label/5", ($scope) => _text($scope["#text/1"], $scope._.input_label));
const $await_content__seen = _let("seen/8", ($scope) => _text($scope["#text/2"], $scope.seen));
const $await_content__setup__script = _script("__tests__/tags/show-await.marko/effect#1", ($scope) => _on($scope["#button/3"], "click", function() {
	$await_content__seen($scope, `${$scope.a.v} ${$scope.a.self() === $scope.a}`);
}));
const $await_content__setup = ($scope) => {
	$await_content__input_label($scope);
	$await_content__seen($scope, "");
	$await_content__setup__script($scope);
};
const $await_content__a = _fill_resume("__tests__/tags/show-await.marko/fill/a#4", /*@__PURE__*/ _fill_let("a/7"));
const $await_content__b = _let("b/6", ($scope) => {
	_text($scope["#text/0"], $scope.b);
	$await_content__a($scope, {
		v: $scope.b,
		self: $a($scope)
	});
});
const $await_content__$params = ($scope, x) => $await_content__b($scope, x);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<p><!>|<!>|<!></p><button class=log>log</button>", "D%c%c%l ", $await_content__setup);
const $await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $setup = $await_content;
const $input_promise = $await_promise;
const $input = ($scope, input) => {
	$input_promise($scope, input.promise);
	$input_label($scope, input.label);
};
const $input_label__closure = /*@__PURE__*/ _closure($await_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
const $a = ($scope) => () => $scope.a;
_resumed["__tests__/tags/show-await.marko/fn/$a#0"] = $a;
var show_await_default = /*@__PURE__*/ _template("__tests__/tags/show-await.marko", $template, "b%c", $setup, $input);
