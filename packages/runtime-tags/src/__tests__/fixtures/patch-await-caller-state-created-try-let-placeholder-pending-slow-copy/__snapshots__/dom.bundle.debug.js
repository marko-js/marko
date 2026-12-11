// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $catch_content__$params = ($scope, err) => _text($scope["#text/0"], err?.message);
const $catch_content = _content_resume("__tests__/tags/show-await.marko_3*content", " ", " ", 0, $catch_content__$params);
const $try_content__m = /*@__PURE__*/ _fill_let("__tests__/tags/show-await.marko_2_m#3/fill", "m/3", ($scope) => _text($scope["#text/1"], $scope.m));
const $try_content__x = /*@__PURE__*/ _closure_get("x/3", ($scope) => {
	_text($scope["#text/2"], $scope._.x);
	$try_content__m($scope, $scope._.x);
}, "__tests__/tags/show-await.marko_2_x#1:2/subscribe");
const $try_content__setup__script = _script("__tests__/tags/show-await.marko_2", ($scope) => _on($scope["#button/0"], "click", function() {
	$try_content__m($scope, $scope.m + "!");
}));
const $try_content__setup$1 = ($scope) => {
	$try_content__x($scope);
	$try_content__setup__script($scope);
};
const $await_content__try = /*@__PURE__*/ _try("#text/0", "<button class=m> </button><span> </span>", " D lD ", $try_content__setup$1, 0, $catch_content);
const $await_content__setup = $await_content__try;
const $await_content__x__closure = /*@__PURE__*/ _closure($try_content__x);
const $await_content__x = /*@__PURE__*/ _const("x", $await_content__x__closure);
const $await_content__$params = $await_content__x;
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<!><!><!>", "b%", $await_content__setup);
const $await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $setup$1 = $await_content;
const $input_promise$1 = $await_promise;
const $input$1 = ($scope, input) => $input_promise$1($scope, input.promise);
var show_await_default = /*@__PURE__*/ _template("__tests__/tags/show-await.marko", $template$1, "b%c", $setup$1, $input$1);

// template.marko
const $template = "<button class=open>pend</button><button class=settle>settle</button><!><!>";
const $walks = " b b%c";
const $placeholder_content = _content_resume("__tests__/template.marko_3*content", "<em>loading</em>");
const $if_content__p = /*@__PURE__*/ _closure_get("p/10", ($scope) => $input_promise$1($scope["#childScope/0"], $scope._._.p), "__tests__/template.marko_2_p#0:7/subscribe", ($scope) => $scope._._);
const $if_content__setup = ($scope) => {
	$if_content__p($scope);
	$setup$1($scope["#childScope/0"]);
};
const $try_content__if = /*@__PURE__*/ _if("#text/0", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c"), $if_content__setup);
const $try_content__input_show = /*@__PURE__*/ _closure_get("input_show/9", ($scope) => $try_content__if($scope, $scope._.input_show ? 0 : 1), "__tests__/template.marko_1_input_show#0:6/subscribe");
const $try_content__setup = $try_content__input_show;
const $p__closure = /*@__PURE__*/ _closure($if_content__p);
const $p = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_p#7/fill", "p/7", $p__closure);
const $input_promise = $p;
const $resolve = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_resolve#8/fill", "resolve/8", ($scope) => _attr($scope["#button/1"], "disabled", !$scope.resolve));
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
	$input_show($scope, input.show);
};
const $input_show__closure = /*@__PURE__*/ _closure($try_content__input_show);
const $input_show = /*@__PURE__*/ _const("input_show", $input_show__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
