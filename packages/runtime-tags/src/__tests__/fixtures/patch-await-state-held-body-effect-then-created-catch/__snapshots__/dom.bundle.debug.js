// template.marko
const $template = "<button class=open>pend</button><button class=settle>settle</button><!><!><!>";
const $walks = " b b%b%c";
function boom(msg) {
	throw new Error(msg);
}
const $try_content2__input_failB = /*@__PURE__*/ _closure_get("input_failB/14", ($scope) => _text($scope["#text/0"], $scope._.input_failB ? boom("b") : "ok"), "__tests__/template.marko_5_input_failB#0:9/subscribe");
const $try_content2__setup = $try_content2__input_failB;
const $catch_content2__input_label__script = _script_patch("__tests__/template.marko_4_input_label#0:7 ^input_label", ($scope) => console.log("catch effect", $scope._.input_label));
const $catch_content2__input_label = /*@__PURE__*/ _closure_get("input_label/12", ($scope) => {
	_text($scope["#text/0"], $scope._.input_label);
	$catch_content2__input_label__script($scope);
}, "__tests__/template.marko_4_input_label#0:7/subscribe", 0, "__tests__/template.marko_0_input_label#7/subscribers", 2);
const $catch_content2__setup = $catch_content2__input_label;
const $catch_content2 = _content_resume("__tests__/template.marko_4*content", "<b> </b>", "D ", $catch_content2__setup);
const $try_content__input_label__OR__input_failA = /*@__PURE__*/ _or(1, ($scope) => _text($scope["#text/0"], $scope._.input_failA ? boom("a") : $scope._.input_label), "__tests__/template.marko_3_input_label#0:7_input_failA#0:8/setup");
const $try_content__input_label = /*@__PURE__*/ _closure_get("input_label/12", $try_content__input_label__OR__input_failA, "__tests__/template.marko_3_input_label#0:7/subscribe");
const $try_content__setup = ($scope) => {
	$try_content__input_label($scope);
	$try_content__input_failA($scope);
};
const $try_content__input_failA = /*@__PURE__*/ _closure_get("input_failA/13", $try_content__input_label__OR__input_failA, "__tests__/template.marko_3_input_failA#0:8/subscribe");
const $await_content__input_label__script = _script_patch("__tests__/template.marko_2_input_label#0:7 ^^input_label", ($scope) => console.log("body effect", $scope._._.input_label));
const $await_content__input_label = /*@__PURE__*/ _closure_get("input_label/12", ($scope) => {
	_text($scope["#text/0"], $scope._._.input_label);
	$await_content__input_label__script($scope);
}, "__tests__/template.marko_2_input_label#0:7/subscribe", ($scope) => $scope._._, "__tests__/template.marko_0_input_label#7/subscribers", 0);
const $await_content__setup = $await_content__input_label;
const $await_content__$params = ($scope, x) => _text($scope["#text/1"], x);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<i><!>:<!></i>", "D%c%", $await_content__setup);
const $catch_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $catch_content__p = /*@__PURE__*/ _closure_get("p/15", ($scope) => $catch_content__await_promise($scope, $scope._.p), "__tests__/template.marko_1_p#0:10/subscribe");
const $catch_content__setup = ($scope) => {
	$catch_content__p($scope);
	$await_content($scope);
};
const $catch_content = _content_resume("__tests__/template.marko_1*content", "<!><!><!>", "b%", $catch_content__setup);
const $p__closure = /*@__PURE__*/ _closure($catch_content__p);
const $p = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_p#10/fill", "p/10", $p__closure);
const $input_promise = $p;
const $resolve = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_resolve#11/fill", "resolve/11", ($scope) => _attr($scope["#button/1"], "disabled", !$scope.resolve));
const $try = /*@__PURE__*/ _try("#text/2", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
const $try2 = /*@__PURE__*/ _try("#text/3", "<p> </p>", "D ", $try_content2__setup, 0, $catch_content2);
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
	$try2($scope);
	$setup__script($scope);
}
const $input = ($scope, input) => {
	$input_promise($scope, input.promise);
	$input_label($scope, input.label);
	$input_failA($scope, input.failA);
	$input_failB($scope, input.failB);
};
const $input_label__closure = /*@__PURE__*/ _closure($await_content__input_label, $try_content__input_label, $catch_content2__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
const $input_failA__closure = /*@__PURE__*/ _closure($try_content__input_failA);
const $input_failA = /*@__PURE__*/ _const("input_failA", $input_failA__closure);
const $input_failB__closure = /*@__PURE__*/ _closure($try_content2__input_failB);
const $input_failB = /*@__PURE__*/ _const("input_failB", $input_failB__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
