// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $await_content2__$params = ($scope, y) => _text($scope["#text/0"], y);
const $catch_content = _content_resume("__tests__/tags/show-await.marko_3*content", "<i>caught</i>");
const $await_content2 = /*@__PURE__*/ _await_content("#text/0", "<b> </b>", "D ");
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content2__$params);
const $try_content__input_inner = /*@__PURE__*/ _closure_get("input_inner/7", ($scope) => $try_content__await_promise($scope, $scope._._.input_inner), "__tests__/tags/show-await.marko_2_input_inner#0:5/subscribe", ($scope) => $scope._._);
const $try_content__setup$1 = ($scope) => {
	$try_content__input_inner($scope);
	$await_content2($scope);
};
const $await_content__input_label = /*@__PURE__*/ _closure_get("input_label/6", ($scope) => _text($scope["#text/0"], $scope._.input_label), "__tests__/tags/show-await.marko_1_input_label#0:4/subscribe");
const $await_content__try = /*@__PURE__*/ _try("#text/2", "<!><!><!>", "b%", $try_content__setup$1, 0, $catch_content);
const $await_content__setup = ($scope) => {
	$await_content__input_label($scope);
	$await_content__try($scope);
};
const $await_content__$params = ($scope, x) => _text($scope["#text/1"], x);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<p><!>:<!></p><!><!>", "D%c%l%", $await_content__setup);
const $await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $setup$1 = $await_content;
const $input_promise$1 = $await_promise;
const $input$1 = ($scope, input) => {
	$input_promise$1($scope, input.promise);
	$input_label$1($scope, input.label);
	$input_inner$1($scope, input.inner);
};
const $input_label__closure$1 = /*@__PURE__*/ _closure($await_content__input_label);
const $input_label$1 = /*@__PURE__*/ _const("input_label", $input_label__closure$1);
const $input_inner__closure = /*@__PURE__*/ _closure($try_content__input_inner);
const $input_inner$1 = /*@__PURE__*/ _const("input_inner", $input_inner__closure);
var show_await_default = /*@__PURE__*/ _template("__tests__/tags/show-await.marko", $template$1, "b%c", $setup$1, $input$1);

// template.marko
const $template = "<button class=open>pend</button><button class=settle>settle</button><!><!>";
const $walks = " b b%c";
const $placeholder_content = _content_resume("__tests__/template.marko_3*content", "<em>loading</em>");
const $if_content__input_label = /*@__PURE__*/ _closure_get("input_label/13", ($scope) => $input_label$1($scope["#childScope/0"], $scope._._.input_label), "__tests__/template.marko_2_input_label#0:8/subscribe", ($scope) => $scope._._, "__tests__/template.marko_0_input_label#8/subscribers", 0);
const $if_content__setup = ($scope) => {
	$if_content__input_label($scope);
	$if_content__p($scope);
	$if_content__q($scope);
	$setup$1($scope["#childScope/0"]);
};
const $if_content__p = /*@__PURE__*/ _closure_get("p/14", ($scope) => $input_promise$1($scope["#childScope/0"], $scope._._.p), "__tests__/template.marko_2_p#0:9/subscribe", ($scope) => $scope._._);
const $if_content__q = /*@__PURE__*/ _closure_get("q/15", ($scope) => $input_inner$1($scope["#childScope/0"], $scope._._.q), "__tests__/template.marko_2_q#0:10/subscribe", ($scope) => $scope._._);
const $try_content__if = /*@__PURE__*/ _if("#text/0", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c"), $if_content__setup);
const $try_content__input_show = /*@__PURE__*/ _closure_get("input_show/12", ($scope) => $try_content__if($scope, $scope._.input_show ? 0 : 1), "__tests__/template.marko_1_input_show#0:7/subscribe");
const $try_content__setup = $try_content__input_show;
const $p__closure = /*@__PURE__*/ _closure($if_content__p);
const $p = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_p#9/fill", "p/9", $p__closure);
const $input_promise = $p;
const $q__closure = /*@__PURE__*/ _closure($if_content__q);
const $q = _fill_let_resume("__tests__/template.marko_0_q#10/fill", "q/10", $q__closure);
const $input_inner = $q;
const $resolve = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_resolve#11/fill", "resolve/11", ($scope) => _attr($scope["#button/1"], "disabled", !$scope.resolve));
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
	$input_label($scope, input.label);
};
const $input_show__closure = /*@__PURE__*/ _closure($try_content__input_show);
const $input_show = /*@__PURE__*/ _const("input_show", $input_show__closure);
const $input_label__closure = /*@__PURE__*/ _closure($if_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
