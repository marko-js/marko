// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $if_content__x = /*@__PURE__*/ _closure_get_setup("__tests__/tags/show-await.marko/subscribe/x#2", "x/6", ($scope) => _text($scope["#text/0"], $scope._._.x), ($scope) => $scope._._, "__tests__/tags/show-await.marko/subscribers/x#6", 0);
const $if_content__setup = $if_content__x;
const $catch_content__if = /*@__PURE__*/ _if("#text/1", "<i> </i>", "D ", $if_content__setup);
const $catch_content__err = ($scope, err) => {
	_text($scope["#text/0"], err?.name);
	$catch_content__if($scope, err ? 0 : 1);
};
const $catch_content__$params = $catch_content__err;
const $catch_content = _content_resume("__tests__/tags/show-await.marko/content#1", "<em> </em><!><!>", "D l%", 0, $catch_content__$params);
const $try_content__input_json = /*@__PURE__*/ _closure_get_setup("__tests__/tags/show-await.marko/subscribe/input_json#0", "input_json/5", ($scope) => _text($scope["#text/0"], JSON.parse($scope._._.input_json).v), ($scope) => $scope._._);
const $try_content__setup = $try_content__input_json;
const $await_content__try = /*@__PURE__*/ _try("#text/0", "<b> </b>", "D ", $try_content__setup, 0, $catch_content);
const $await_content__setup = $await_content__try;
const $await_content__x__closure = /*@__PURE__*/ _closure($if_content__x);
const $await_content__x = /*@__PURE__*/ _const("x", ($scope) => {
	_text($scope["#text/1"], $scope.x);
	$await_content__x__closure($scope);
});
const $await_content__$params = $await_content__x;
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<!><!><p> </p>", "b%bD ", $await_content__setup);
const $await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $setup$1 = $await_content;
const $input_promise$1 = $await_promise;
const $input$1 = ($scope, input) => {
	$input_promise$1($scope, input.promise);
	$input_json$1($scope, input.json);
};
const $input_json__closure = /*@__PURE__*/ _closure($try_content__input_json);
const $input_json$1 = /*@__PURE__*/ _const("input_json", $input_json__closure);
var show_await_default = /*@__PURE__*/ _template("__tests__/tags/show-await.marko", $template$1, "b%c", $setup$1, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button class=swap>swap</button>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&b`)("b%c");
const $p = /*@__PURE__*/ _fill("__tests__/template.marko/fill/p#1", /*@__PURE__*/ _fill_let("p/6", ($scope) => $input_promise$1($scope["#childScope/1"], $scope.p)));
const $input_promise = $p;
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$p($scope, Promise.resolve("swapped"));
}));
function $setup($scope) {
	$setup$1($scope["#childScope/1"]);
	$setup__script($scope);
}
const $input_json = ($scope, input_json) => $input_json$1($scope["#childScope/1"], input_json);
const $input = ($scope, input) => {
	$input_promise($scope, input.promise);
	$input_json($scope, input.json);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
