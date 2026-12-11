// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $await_content2__m = /*@__PURE__*/ _fill_let("__tests__/tags/show-await.marko_2_m#6/fill", "m/6", ($scope) => _text($scope["#text/1"], $scope.m));
const $await_content2__input_label = /*@__PURE__*/ _closure_get("input_label/5", ($scope) => $await_content2__m($scope, $scope._._.input_label), "__tests__/tags/show-await.marko_2_input_label#0:4/subscribe", ($scope) => $scope._._);
const $await_content2__setup__script = _script("__tests__/tags/show-await.marko_2", ($scope) => _on($scope["#button/0"], "click", function() {
	$await_content2__m($scope, $scope.m + "!");
}));
const $await_content2__setup = ($scope) => {
	$await_content2__input_label($scope);
	$await_content2__x($scope);
	$await_content2__setup__script($scope);
};
const $await_content2__x = /*@__PURE__*/ _closure_get("x/6", ($scope) => _text($scope["#text/3"], $scope._.x), "__tests__/tags/show-await.marko_2_x#1:3/subscribe");
const $await_content2__$params = ($scope, y) => _text($scope["#text/2"], y);
const $await_content2 = /*@__PURE__*/ _await_content("#text/1", "<button class=inc><!>:<!>:<!></button>", " D%c%c%", $await_content2__setup);
const $await_content__await_promise = /*@__PURE__*/ _await_promise("#text/1", $await_content2__$params);
const $await_content__q = _fill_let_resume("__tests__/tags/show-await.marko_1_q#4/fill", "q/4", ($scope) => $await_content__await_promise($scope, $scope.q));
const $await_content__input_label = /*@__PURE__*/ _closure_get("input_label/5", ($scope) => $await_content__q($scope, $scope._.input_label), "__tests__/tags/show-await.marko_1_input_label#0:4/subscribe");
const $await_content__setup = ($scope) => {
	$await_content__input_label($scope);
	$await_content2($scope);
};
const $await_content__x__closure = /*@__PURE__*/ _closure($await_content2__x);
const $await_content__x = /*@__PURE__*/ _const("x", ($scope) => {
	_text($scope["#text/0"], $scope.x);
	$await_content__x__closure($scope);
});
const $await_content__$params = $await_content__x;
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<p> </p><!><!>", "D l%", $await_content__setup);
const $await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $setup$1 = $await_content;
const $input_promise$1 = $await_promise;
const $input$1 = ($scope, input) => {
	$input_promise$1($scope, input.promise);
	$input_label$1($scope, input.label);
};
const $input_label__closure = /*@__PURE__*/ _closure($await_content__input_label, $await_content2__input_label);
const $input_label$1 = /*@__PURE__*/ _const("input_label", $input_label__closure);
var show_await_default = /*@__PURE__*/ _template("__tests__/tags/show-await.marko", $template$1, "b%c", $setup$1, $input$1);

// template.marko
const $template = "<button class=open>pend</button><button class=settle>settle</button><!><!>";
const $walks = " b b%c";
const $if_content__input_label = /*@__PURE__*/ _if_closure("#text/2", 0, ($scope) => $input_label$1($scope["#childScope/0"], $scope._.input_label), "__tests__/template.marko_1_input_label#0:7/setup");
const $if_content__setup = ($scope) => {
	$if_content__input_label._($scope);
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
	$input_label($scope, input.label);
};
const $input_label = /*@__PURE__*/ _const("input_label", $if_content__input_label);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
