// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $catch_content__$params = ($scope, err) => _text($scope["#text/0"], err?.message);
const $catch_content = _content_resume("__tests__/tags/show-await.marko_4*content", " ", " ", 0, $catch_content__$params);
const $if_content__m = /*@__PURE__*/ _fill_let("__tests__/tags/show-await.marko_3_m#2/fill", "m/2", ($scope) => _text($scope["#text/1"], $scope.m));
const $if_content__x = /*@__PURE__*/ _closure_get("x/6", ($scope) => $if_content__m($scope, $scope._._.x), "__tests__/tags/show-await.marko_3_x#1:2/subscribe", ($scope) => $scope._._, "__tests__/tags/show-await.marko_1_x#2/subscribers", 0);
const $if_content__setup__script = _script("__tests__/tags/show-await.marko_3", ($scope) => _on($scope["#button/0"], "click", function() {
	$if_content__m($scope, $scope.m + "!");
}));
const $if_content__setup$1 = ($scope) => {
	$if_content__x($scope);
	$if_content__setup__script($scope);
};
const $try_content__if = /*@__PURE__*/ _if("#text/0", "<button class=m> </button>", " D ", $if_content__setup$1);
const $try_content__input_flag = /*@__PURE__*/ _closure_get("input_flag/5", ($scope) => $try_content__if($scope, $scope._._.input_flag ? 0 : 1), "__tests__/tags/show-await.marko_2_input_flag#0:4/subscribe", ($scope) => $scope._._);
const $try_content__setup = $try_content__input_flag;
const $await_content__try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content__setup, 0, $catch_content);
const $await_content__setup = $await_content__try;
const $await_content__x__closure = /*@__PURE__*/ _closure($if_content__x);
const $await_content__x = /*@__PURE__*/ _const("x", $await_content__x__closure);
const $await_content__$params = $await_content__x;
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<!><!><!>", "b%", $await_content__setup);
const $await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $setup$1 = $await_content;
const $input_promise$1 = $await_promise;
const $input$1 = ($scope, input) => {
	$input_promise$1($scope, input.promise);
	$input_flag$1($scope, input.flag);
};
const $input_flag__closure = /*@__PURE__*/ _closure($try_content__input_flag);
const $input_flag$1 = /*@__PURE__*/ _const("input_flag", $input_flag__closure);
var show_await_default = /*@__PURE__*/ _template("__tests__/tags/show-await.marko", $template$1, "b%c", $setup$1, $input$1);

// template.marko
const $template = "<button class=open>pend</button><button class=settle>settle</button><!><!>";
const $walks = " b b%c";
const $if_content__input_flag = /*@__PURE__*/ _if_closure("#text/2", 0, ($scope) => $input_flag$1($scope["#childScope/0"], $scope._.input_flag), "__tests__/template.marko_1_input_flag#0:7/setup");
const $if_content__setup = ($scope) => {
	$if_content__input_flag._($scope);
	$if_content__p._($scope);
	$setup$1($scope["#childScope/0"]);
};
const $if_content__p = /*@__PURE__*/ _if_closure("#text/2", 0, ($scope) => $input_promise$1($scope["#childScope/0"], $scope._.p), "__tests__/template.marko_1_p#0:8/setup");
const $p = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_p#8/fill", "p/8", $if_content__p);
const $input_promise = $p;
const $resolve = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_resolve#9/fill", "resolve/9", ($scope) => _attr($scope["#button/1"], "disabled", !$scope.resolve));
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
	$input_show($scope, input.show);
	$input_flag($scope, input.flag);
};
const $input_flag = /*@__PURE__*/ _const("input_flag", $if_content__input_flag);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
