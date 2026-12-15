// tags/joined.marko
const $template$1 = "<i><!>:<!></i>";
const $walks$1 = "D%c%l";
const $setup$1 = ($_) => {};
const $input_a__OR__input_b__script = _script_patch("__tests__/tags/joined.marko_0_input_a#4_input_b#5 input_a input_b", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("run", $scope.input_a + $scope.input_b);
});
const $input_a__OR__input_b = /*@__PURE__*/ _or(6, ($scope) => {
	_text($scope["#text/0"], $scope.input_a + $scope.input_b);
	$input_a__OR__input_b__script($scope);
}, "__tests__/tags/joined.marko_0_input_a#4_input_b#5/setup");
const $input_a = /*@__PURE__*/ _const("input_a", $input_a__OR__input_b);
const $input_b = /*@__PURE__*/ _const("input_b", $input_a__OR__input_b);
const $input_x = ($scope, input_x) => _text($scope["#text/1"], input_x);
const $input$1 = ($scope, input) => {
	$input_a($scope, input.a);
	$input_b($scope, input.b);
	$input_x($scope, input.x);
};
var joined_default = /*@__PURE__*/ _template("__tests__/tags/joined.marko", $template$1, $walks$1, 0, $input$1);

// template.marko
const $template = "<button class=open>pend</button><button class=settle>settle</button><!><!>";
const $walks = " b b%c";
function boom(msg) {
	throw new Error(msg);
}
const $try_content__input_label__OR__input_fail = /*@__PURE__*/ _or(1, ($scope) => _text($scope["#text/0"], $scope._.input_fail ? boom("x") : $scope._.input_label), "__tests__/template.marko_3_input_label#0:6_input_fail#0:8/setup");
const $try_content__input_label = /*@__PURE__*/ _closure_get("input_label/11", $try_content__input_label__OR__input_fail, "__tests__/template.marko_3_input_label#0:6/subscribe");
const $try_content__setup = ($scope) => {
	$try_content__input_label($scope);
	$try_content__input_fail($scope);
};
const $try_content__input_fail = /*@__PURE__*/ _closure_get("input_fail/13", $try_content__input_label__OR__input_fail, "__tests__/template.marko_3_input_fail#0:8/subscribe");
const $await_content__input_label = /*@__PURE__*/ _closure_get("input_label/11", ($scope) => $input_a($scope["#childScope/0"], $scope._._.input_label), "__tests__/template.marko_2_input_label#0:6/subscribe", ($scope) => $scope._._, "__tests__/template.marko_0_input_label#6/subscribers", 0);
const $await_content__setup = ($scope) => {
	$await_content__input_label($scope);
	$await_content__input_same($scope);
};
const $await_content__input_same = /*@__PURE__*/ _closure_get("input_same/12", ($scope) => $input_b($scope["#childScope/0"], $scope._._.input_same), "__tests__/template.marko_2_input_same#0:7/subscribe", ($scope) => $scope._._, "__tests__/template.marko_0_input_same#7/subscribers", 0);
const $await_content__$params = ($scope, x) => $input_x($scope["#childScope/0"], x);
const $await_content = /*@__PURE__*/ _await_content("#text/0", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1), $await_content__setup);
const $catch_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $catch_content__p = /*@__PURE__*/ _closure_get("p/14", ($scope) => $catch_content__await_promise($scope, $scope._.p), "__tests__/template.marko_1_p#0:9/subscribe");
const $catch_content__setup = ($scope) => {
	$catch_content__p($scope);
	$await_content($scope);
};
const $catch_content = _content_resume("__tests__/template.marko_1*content", "<!><!><!>", "b%", $catch_content__setup);
const $p__closure = /*@__PURE__*/ _closure($catch_content__p);
const $p = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_p#9/fill", "p/9", $p__closure);
const $input_promise = $p;
const $resolve = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_resolve#10/fill", "resolve/10", ($scope) => _attr($scope["#button/1"], "disabled", !$scope.resolve));
const $try = /*@__PURE__*/ _try("#text/2", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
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
	$input_label($scope, input.label);
	$input_same($scope, input.same);
	$input_fail($scope, input.fail);
};
const $input_label__closure = /*@__PURE__*/ _closure($await_content__input_label, $try_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
const $input_same__closure = /*@__PURE__*/ _closure($await_content__input_same);
const $input_same = /*@__PURE__*/ _const("input_same", $input_same__closure);
const $input_fail__closure = /*@__PURE__*/ _closure($try_content__input_fail);
const $input_fail = /*@__PURE__*/ _const("input_fail", $input_fail__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
