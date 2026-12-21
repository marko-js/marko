// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
function count(el) {
	return (parseInt(el.textContent) || 0) + 1;
}
const $await_content__input_label__script = _script_patch(_filled_id("__tests__/tags/show-await.marko/effect/input_label#1 ^input_label"), ($scope) => _debug_el_read($scope["#output/4"]).textContent = count(_debug_el_read($scope["#output/4"])) + " " + $scope._.input_label);
const $await_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/tags/show-await.marko/subscribe/input_label#3", "input_label/5", ($scope) => {
	_text($scope["#text/1"], $scope._.input_label);
	$await_content__input_label__script($scope);
});
const $await_content__setup__script = _script("__tests__/tags/show-await.marko/effect#2", ($scope) => _debug_el_read($scope["#output/3"]).textContent = count(_debug_el_read($scope["#output/3"])) + " " + _debug_el_read($scope["#p/0"]).textContent);
const $await_content__setup = ($scope) => {
	$await_content__input_label($scope);
	$await_content__setup__script($scope);
};
const $await_content__x__script = _script_patch(_filled_id("__tests__/tags/show-await.marko/effect/x#0 x"), ($scope) => _debug_el_read($scope["#output/5"]).textContent = count(_debug_el_read($scope["#output/5"])) + " " + $scope.x);
const $await_content__x = /*@__PURE__*/ _const("x", ($scope) => {
	_text($scope["#text/2"], $scope.x);
	$await_content__x__script($scope);
});
const $await_content__$params = $await_content__x;
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<p><!>:<!></p><output></output><output></output><output></output>", " D%c%l b b ", $await_content__setup);
const $await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $setup$1 = $await_content;
const $input_promise$1 = $await_promise;
const $input$1 = ($scope, input) => {
	$input_promise$1($scope, input.promise);
	$input_label($scope, input.label);
};
const $input_label__closure = /*@__PURE__*/ _closure($await_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
var show_await_default = /*@__PURE__*/ _template("__tests__/tags/show-await.marko", $template$1, "b%c", $setup$1, $input$1);

// template.marko
const $template = "<button class=swap>swap</button><!><!>";
const $walks = " b%c";
const $if_content__p = /*@__PURE__*/ _register("__tests__/template.marko/setup/p#3", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $input_promise$1($scope["#childScope/0"], $scope._.p)));
const $if_content__setup = ($scope) => {
	$if_content__p._($scope);
	$setup$1($scope["#childScope/0"]);
	$input_label($scope["#childScope/0"], "static");
};
const $p = /*@__PURE__*/ _fill("__tests__/template.marko/fill/p#1", /*@__PURE__*/ _fill_let("p/6", $if_content__p));
const $input_promise = $p;
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$p($scope, Promise.resolve("swapped"));
}));
const $setup = $setup__script;
const $if = /*@__PURE__*/ _if("#text/1", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c"), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_promise($scope, input.promise);
	$input_show($scope, input.show);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
