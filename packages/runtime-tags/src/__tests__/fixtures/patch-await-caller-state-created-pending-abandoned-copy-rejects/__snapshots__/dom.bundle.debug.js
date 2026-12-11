// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $await_content3__$params = ($scope, z) => _text($scope["#text/0"], z);
const $await_content2__$params = ($scope, y) => _text($scope["#text/0"], y);
const $catch_content = _content_resume("__tests__/tags/show-await.marko_3*content", "<i>caught</i>");
const $await_content2 = /*@__PURE__*/ _await_content("#text/0", "<b> </b>", "D ");
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content2__$params);
const $try_content__input_inner = /*@__PURE__*/ _closure_get("input_inner/6", ($scope) => $try_content__await_promise($scope, $scope._._.input_inner), "__tests__/tags/show-await.marko_2_input_inner#0:4/subscribe", ($scope) => $scope._._);
const $try_content__setup = ($scope) => {
	$try_content__input_inner($scope);
	$await_content2($scope);
};
const $await_content3 = /*@__PURE__*/ _await_content("#text/2", "<u> </u>", "D ");
const $await_content__await_promise = /*@__PURE__*/ _await_promise("#text/2", $await_content3__$params);
const $await_content__input_slow = /*@__PURE__*/ _closure_get("input_slow/7", ($scope) => $await_content__await_promise($scope, $scope._.input_slow), "__tests__/tags/show-await.marko_1_input_slow#0:5/subscribe");
const $await_content__try = /*@__PURE__*/ _try("#text/1", "<!><!><!>", "b%", $try_content__setup, 0, $catch_content);
const $await_content__setup = ($scope) => {
	$await_content__input_slow($scope);
	$await_content3($scope);
	$await_content__try($scope);
};
const $await_content__$params = ($scope, x) => _text($scope["#text/0"], x);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<p> </p><!><!><!>", "D l%b%", $await_content__setup);
const $await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $setup$1 = $await_content;
const $input_promise$1 = $await_promise;
const $input$1 = ($scope, input) => {
	$input_promise$1($scope, input.promise);
	$input_inner$1($scope, input.inner);
	$input_slow$1($scope, input.slow);
};
const $input_inner__closure = /*@__PURE__*/ _closure($try_content__input_inner);
const $input_inner$1 = /*@__PURE__*/ _const("input_inner", $input_inner__closure);
const $input_slow__closure = /*@__PURE__*/ _closure($await_content__input_slow);
const $input_slow$1 = /*@__PURE__*/ _const("input_slow", $input_slow__closure);
var show_await_default = /*@__PURE__*/ _template("__tests__/tags/show-await.marko", $template$1, "b%c", $setup$1, $input$1);

// template.marko
const $template = "<button class=open>pend</button><button class=settle>settle</button><!><!>";
const $walks = " b b%c";
const $if_content__input_slow = /*@__PURE__*/ _if_closure("#text/2", 0, ($scope) => $input_slow$1($scope["#childScope/0"], $scope._.input_slow), "__tests__/template.marko_1_input_slow#0:8/setup");
const $if_content__setup = ($scope) => {
	$if_content__input_slow._($scope);
	$if_content__p._($scope);
	$if_content__q._($scope);
	$setup$1($scope["#childScope/0"]);
};
const $if_content__p = /*@__PURE__*/ _if_closure("#text/2", 0, ($scope) => $input_promise$1($scope["#childScope/0"], $scope._.p), "__tests__/template.marko_1_p#0:9/setup");
const $if_content__q = /*@__PURE__*/ _if_closure("#text/2", 0, ($scope) => $input_inner$1($scope["#childScope/0"], $scope._.q), "__tests__/template.marko_1_q#0:10/setup");
const $p = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_p#9/fill", "p/9", $if_content__p);
const $input_promise = $p;
const $q = _fill_let_resume("__tests__/template.marko_0_q#10/fill", "q/10", $if_content__q);
const $input_inner = $q;
const $resolve = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_resolve#11/fill", "resolve/11", ($scope) => _attr($scope["#button/1"], "disabled", !$scope.resolve));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => {
	_on($scope["#button/0"], "click", function() {
		$p($scope, new Promise((r) => {
			$resolve($scope, r);
		}));
	});
	_on($scope["#button/1"], "click", function() {
		$scope.resolve("settled");
	});
});
function $setup($scope) {
	$resolve($scope);
	$setup__script($scope);
}
const $if = /*@__PURE__*/ _if("#text/2", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c"), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_promise($scope, input.promise);
	$input_inner($scope, input.inner);
	$input_show($scope, input.show);
	$input_slow($scope, input.slow);
};
const $input_slow = /*@__PURE__*/ _const("input_slow", $if_content__input_slow);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
