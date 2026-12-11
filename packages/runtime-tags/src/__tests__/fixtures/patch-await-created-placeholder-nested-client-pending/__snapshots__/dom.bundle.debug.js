// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $await_content2__n = /*@__PURE__*/ _closure_get("n/6", ($scope) => _text($scope["#text/2"], $scope._.n), "__tests__/tags/show-await.marko_2_n#1:5/subscribe");
const $await_content2__setup__script = _script("__tests__/tags/show-await.marko_2", ($scope) => {
	_on($scope["#button/0"], "click", function() {
		$await_content__n($scope._, +$scope._.n + 1);
	});
	_debug_el_read($scope._["#output/1"]).textContent += "mounted";
});
const $await_content2__setup = ($scope) => {
	$await_content2__n($scope);
	$await_content2__setup__script($scope);
};
const $await_content2__$params = ($scope, y) => _text($scope["#text/1"], y);
const $await_content2 = /*@__PURE__*/ _await_content("#text/2", "<button class=inc><!>:<!></button>", " D%c%", $await_content2__setup);
const $await_content__await_promise = /*@__PURE__*/ _await_promise("#text/2", $await_content2__$params);
const $await_content__input_inner = /*@__PURE__*/ _closure_get("input_inner/5", ($scope) => $await_content__await_promise($scope, $scope._.input_inner), "__tests__/tags/show-await.marko_1_input_inner#0:4/subscribe");
const $await_content__n__closure = /*@__PURE__*/ _closure($await_content2__n);
const $await_content__n = /*@__PURE__*/ _fill_let("__tests__/tags/show-await.marko_1_n#5/fill", "n/5", $await_content__n__closure);
const $await_content__setup = ($scope) => {
	$await_content__input_inner($scope);
	$await_content2($scope);
	$await_content__n($scope, 1);
};
const $await_content__$params = ($scope, x) => _text($scope["#text/0"], x);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<p> </p><output></output><!><!>", "D l b%", $await_content__setup);
const $await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $setup$1 = $await_content;
const $input_promise$1 = $await_promise;
const $input$1 = ($scope, input) => {
	$input_promise$1($scope, input.promise);
	$input_inner$1($scope, input.inner);
};
const $input_inner__closure = /*@__PURE__*/ _closure($await_content__input_inner);
const $input_inner$1 = /*@__PURE__*/ _const("input_inner", $input_inner__closure);
var show_await_default = /*@__PURE__*/ _template("__tests__/tags/show-await.marko", $template$1, "b%c", $setup$1, $input$1);

// template.marko
const $template = "<button class=open>pend</button><button class=settle>settle</button><!><!>";
const $walks = " b b%c";
const $placeholder_content = _content_resume("__tests__/template.marko_3*content", "<em>loading</em>");
const $if_content__input_promise = /*@__PURE__*/ _closure_get("input_promise/11", ($scope) => $input_promise$1($scope["#childScope/0"], $scope._._.input_promise), "__tests__/template.marko_2_input_promise#0:7/subscribe", ($scope) => $scope._._, "__tests__/template.marko_0_input_promise#7/subscribers", 0);
const $if_content__setup = ($scope) => {
	$if_content__input_promise($scope);
	$if_content__inner($scope);
	$setup$1($scope["#childScope/0"]);
};
const $if_content__inner = /*@__PURE__*/ _closure_get("inner/12", ($scope) => $input_inner$1($scope["#childScope/0"], $scope._._.inner), "__tests__/template.marko_2_inner#0:8/subscribe", ($scope) => $scope._._);
const $try_content__if = /*@__PURE__*/ _if("#text/0", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c"), $if_content__setup);
const $try_content__input_show = /*@__PURE__*/ _closure_get("input_show/10", ($scope) => $try_content__if($scope, $scope._.input_show ? 0 : 1), "__tests__/template.marko_1_input_show#0:6/subscribe");
const $try_content__setup = $try_content__input_show;
const $inner__closure = /*@__PURE__*/ _closure($if_content__inner);
const $inner = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_inner#8/fill", "inner/8", $inner__closure);
const $input_inner = $inner;
const $resolve = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_resolve#9/fill", "resolve/9", ($scope) => _attr($scope["#button/1"], "disabled", !$scope.resolve));
const $try = /*@__PURE__*/ _try("#text/2", "<!><!><!>", "b%", $try_content__setup, $placeholder_content);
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
	$resolve($scope);
	$try($scope);
	$setup__script($scope);
}
const $input = ($scope, input) => {
	$input_inner($scope, input.inner);
	$input_show($scope, input.show);
	$input_promise($scope, input.promise);
};
const $input_show__closure = /*@__PURE__*/ _closure($try_content__input_show);
const $input_show = /*@__PURE__*/ _const("input_show", $input_show__closure);
const $input_promise__closure = /*@__PURE__*/ _closure($if_content__input_promise);
const $input_promise = /*@__PURE__*/ _const("input_promise", $input_promise__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
