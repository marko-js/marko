// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $catch_content__$params = ($scope, err) => _text($scope["#text/0"], err?.message);
const $catch_content = _content_resume("__tests__/tags/show-await.marko_3*content", " ", " ", 0, $catch_content__$params);
const $try_content__input_item = /*@__PURE__*/ _closure_get("input_item/5", ($scope) => _attr($scope["#button/0"], "data-item", $scope._._.input_item), "__tests__/tags/show-await.marko_2_input_item#0:4/subscribe", ($scope) => $scope._._);
const $try_content__setup__script = _script("__tests__/tags/show-await.marko_2", ($scope) => _on($scope["#button/0"], "click", function() {
	$try_content__m($scope, $scope.m + "!");
}));
const $try_content__setup = ($scope) => {
	$try_content__input_item($scope);
	$try_content__x($scope);
	$try_content__setup__script($scope);
};
const $try_content__m = /*@__PURE__*/ _fill_let("__tests__/tags/show-await.marko_2_m#2/fill", "m/2", ($scope) => _text($scope["#text/1"], $scope.m));
const $try_content__x = /*@__PURE__*/ _closure_get("x/6", ($scope) => $try_content__m($scope, $scope._.x), "__tests__/tags/show-await.marko_2_x#1:2/subscribe");
const $await_content__try = /*@__PURE__*/ _try("#text/0", "<button class=m> </button>", " D ", $try_content__setup, 0, $catch_content);
const $await_content__setup = $await_content__try;
const $await_content__x__closure = /*@__PURE__*/ _closure($try_content__x);
const $await_content__x = /*@__PURE__*/ _const("x", $await_content__x__closure);
const $await_content__$params = $await_content__x;
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<!><!><!>", "b%", $await_content__setup);
const $await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $setup$1 = $await_content;
const $input_promise$1 = $await_promise;
const $input$1 = ($scope, input) => {
	$input_promise$1($scope, input.promise);
	$input_item($scope, input.item);
};
const $input_item__closure = /*@__PURE__*/ _closure($try_content__input_item);
const $input_item = /*@__PURE__*/ _const("input_item", $input_item__closure);
var show_await_default = /*@__PURE__*/ _template("__tests__/tags/show-await.marko", $template$1, "b%c", $setup$1, $input$1);

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $for_content__p = /*@__PURE__*/ _for_closure("#text/0", ($scope) => $input_promise$1($scope["#childScope/0"], $scope._.p), "__tests__/template.marko_1_p#0:5/setup", 6);
const $for_content__setup = ($scope) => {
	$for_content__p._($scope);
	$setup$1($scope["#childScope/0"]);
	$input_item($scope["#childScope/0"], $scope["#LoopKey"]);
};
const $p = _fill_let_resume("__tests__/template.marko_0_p#5/fill", "p/5", $for_content__p);
const $input_promise = $p;
const $for = /*@__PURE__*/ _for_of("#text/0", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c"), $for_content__setup);
const $input_items = ($scope, input_items) => $for($scope, [input_items, (item) => item]);
const $input = ($scope, input) => {
	$input_promise($scope, input.promise);
	$input_items($scope, input.items);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
