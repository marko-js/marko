// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $await_content2__$params = ($scope, y) => _text($scope["#text/0"], y);
const $await_content2 = /*@__PURE__*/ _await_content("#text/1", "<b> </b>", "D ");
const $await_content__await_promise = /*@__PURE__*/ _await_promise("#text/1", $await_content2__$params);
const $await_content__input_inner = /*@__PURE__*/ _closure_get("input_inner/5", ($scope) => $await_content__await_promise($scope, $scope._.input_inner), "__tests__/tags/show-await.marko_1_input_inner#0:4/subscribe");
const $await_content__setup = ($scope) => {
	$await_content__input_inner($scope);
	$await_content2($scope);
};
const $await_content__$params = ($scope, x) => _text($scope["#text/0"], x);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<p> </p><!><!>", "D l%", $await_content__setup);
const $await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $setup$1 = $await_content;
const $input_value$1 = $await_promise;
const $input$1 = ($scope, input) => {
	$input_value$1($scope, input.value);
	$input_inner($scope, input.inner);
};
const $input_inner__closure = /*@__PURE__*/ _closure($await_content__input_inner);
const $input_inner = /*@__PURE__*/ _const("input_inner", $input_inner__closure);
var show_await_default = /*@__PURE__*/ _template("__tests__/tags/show-await.marko", $template$1, "b%c", $setup$1, $input$1);

// template.marko
const $template = "<button class=open>pend</button><button class=settle>settle</button><!><!>";
const $walks = " b b%c";
const $placeholder_content = _content_resume("__tests__/template.marko_3*content", "<em>loading</em>");
const $if_content__v = /*@__PURE__*/ _closure_get("v/13", ($scope) => $input_value$1($scope["#childScope/0"], $scope._._.v), "__tests__/template.marko_2_v#0:8/subscribe", ($scope) => $scope._._);
const $if_content__setup = ($scope) => {
	$if_content__v($scope);
	$if_content__inner($scope);
	$setup$1($scope["#childScope/0"]);
};
const $if_content__inner = /*@__PURE__*/ _closure_get("inner/14", ($scope) => $input_inner($scope["#childScope/0"], $scope._._.inner), "__tests__/template.marko_2_inner#0:9/subscribe", ($scope) => $scope._._);
const $try_content__input_label = /*@__PURE__*/ _closure_get("input_label/11", ($scope) => _text($scope["#text/0"], $scope._.input_label), "__tests__/template.marko_1_input_label#0:6/subscribe");
const $try_content__setup = ($scope) => {
	$try_content__input_label($scope);
	$try_content__input_show($scope);
};
const $try_content__if = /*@__PURE__*/ _if("#text/1", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c"), $if_content__setup);
const $try_content__input_show = /*@__PURE__*/ _closure_get("input_show/12", ($scope) => $try_content__if($scope, $scope._.input_show ? 0 : 1), "__tests__/template.marko_1_input_show#0:7/subscribe");
const $v__closure = /*@__PURE__*/ _closure($if_content__v);
const $v = _fill_let_resume("__tests__/template.marko_0_v#8/fill", "v/8", $v__closure);
const $input_value = $v;
const $inner__closure = /*@__PURE__*/ _closure($if_content__inner);
const $inner = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_inner#9/fill", "inner/9", $inner__closure);
const $resolve = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_resolve#10/fill", "resolve/10", ($scope) => _attr($scope["#button/1"], "disabled", !$scope.resolve));
const $try = /*@__PURE__*/ _try("#text/2", "<i> </i><!><!>", "D l%", $try_content__setup, $placeholder_content);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => {
	_on($scope["#button/0"], "click", function() {
		$inner($scope, new Promise((r) => {
			$resolve($scope, r);
		}));
	});
	_on($scope["#button/1"], "click", function() {
		$scope.resolve("settled");
	});
});
function $setup($scope) {
	$inner($scope, Promise.resolve("i0"));
	$resolve($scope);
	$try($scope);
	$setup__script($scope);
}
const $input = ($scope, input) => {
	$input_value($scope, input.value);
	$input_label($scope, input.label);
	$input_show($scope, input.show);
};
const $input_label__closure = /*@__PURE__*/ _closure($try_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
const $input_show__closure = /*@__PURE__*/ _closure($try_content__input_show);
const $input_show = /*@__PURE__*/ _const("input_show", $input_show__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
