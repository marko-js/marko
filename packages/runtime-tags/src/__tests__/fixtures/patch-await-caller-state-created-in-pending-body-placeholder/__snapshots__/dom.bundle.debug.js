// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $await_content__$params$1 = ($scope, y) => _text($scope["#text/0"], y);
const $await_content$1 = /*@__PURE__*/ _await_content("#text/0", "<b> </b>", "D ");
const $await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params$1);
const $setup$1 = $await_content$1;
const $input_promise$1 = $await_promise;
const $input$1 = ($scope, input) => $input_promise$1($scope, input.promise);
var show_await_default = /*@__PURE__*/ _template("__tests__/tags/show-await.marko", $template$1, "b%c", $setup$1, $input$1);

// template.marko
const $template = "<button class=open>pend</button><button class=settle>settle</button><!><!>";
const $walks = " b b%c";
const $placeholder_content = _content_resume("__tests__/template.marko_4*content", "<em>loading</em>");
const $if_content__q = /*@__PURE__*/ _closure_get("q/13", ($scope) => $input_promise$1($scope["#childScope/0"], $scope._._._.q), "__tests__/template.marko_3_q#0:9/subscribe", ($scope) => $scope._._._);
const $if_content__setup = ($scope) => {
	$if_content__q($scope);
	$setup$1($scope["#childScope/0"]);
};
const $await_content__if = /*@__PURE__*/ _if("#text/1", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c"), $if_content__setup);
const $await_content__input_show = /*@__PURE__*/ _closure_get("input_show/11", ($scope) => $await_content__if($scope, $scope._._.input_show ? 0 : 1), "__tests__/template.marko_2_input_show#0:7/subscribe", ($scope) => $scope._._);
const $await_content__setup = $await_content__input_show;
const $await_content__$params = ($scope, x) => _text($scope["#text/0"], x);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<p> </p><!><!>", "D l%", $await_content__setup);
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__p = /*@__PURE__*/ _closure_get("p/12", ($scope) => $try_content__await_promise($scope, $scope._.p), "__tests__/template.marko_1_p#0:8/subscribe");
const $try_content__setup = ($scope) => {
	$try_content__p($scope);
	$await_content($scope);
};
const $p__closure = /*@__PURE__*/ _closure($try_content__p);
const $p = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_p#8/fill", "p/8", $p__closure);
const $input_promise = $p;
const $q__closure = /*@__PURE__*/ _closure($if_content__q);
const $q = _fill_let_resume("__tests__/template.marko_0_q#9/fill", "q/9", $q__closure);
const $input_inner = $q;
const $resolve = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_resolve#10/fill", "resolve/10", ($scope) => _attr($scope["#button/1"], "disabled", !$scope.resolve));
const $try = /*@__PURE__*/ _try("#text/2", "<!><!><!>", "b%", $try_content__setup, $placeholder_content);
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
	$try($scope);
	$setup__script($scope);
}
const $input = ($scope, input) => {
	$input_promise($scope, input.promise);
	$input_inner($scope, input.inner);
	$input_show($scope, input.show);
};
const $input_show__closure = /*@__PURE__*/ _closure($await_content__input_show);
const $input_show = /*@__PURE__*/ _const("input_show", $input_show__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
