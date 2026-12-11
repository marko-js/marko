// template.marko
const $template = "<button class=open>pend</button><button class=settle-a>settle a</button><button class=settle-b>settle b</button><!><!><!>";
const $walks = " b b b%b%c";
function boom(msg) {
	throw new Error(msg);
}
const $try_content2__input_failB = /*@__PURE__*/ _closure_get("input_failB/17", ($scope) => _text($scope["#text/0"], $scope._.input_failB ? boom("b") : "ok"), "__tests__/template.marko_6_input_failB#0:10/subscribe");
const $try_content2__setup = $try_content2__input_failB;
const $await_content2__input_label__script = _script_patch("__tests__/template.marko_5_input_label#0:8 ^^input_label", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", $scope._._.input_label);
});
const $await_content2__input_label = /*@__PURE__*/ _closure_get("input_label/15", ($scope) => {
	_text($scope["#text/0"], $scope._._.input_label);
	$await_content2__input_label__script($scope);
}, "__tests__/template.marko_5_input_label#0:8/subscribe", ($scope) => $scope._._, "__tests__/template.marko_0_input_label#8/subscribers", 1);
const $await_content2__setup = $await_content2__input_label;
const $await_content2__$params = ($scope, y) => _text($scope["#text/1"], y);
const $await_content2 = /*@__PURE__*/ _await_content("#text/0", "<b><!>:<!></b>", "D%c%", $await_content2__setup);
const $catch_content2__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content2__$params);
const $catch_content2__pb = /*@__PURE__*/ _closure_get("pb/19", ($scope) => $catch_content2__await_promise($scope, $scope._.pb), "__tests__/template.marko_4_pb#0:12/subscribe");
const $catch_content2__setup = ($scope) => {
	$catch_content2__pb($scope);
	$await_content2($scope);
};
const $catch_content2 = _content_resume("__tests__/template.marko_4*content", "<!><!><!>", "b%", $catch_content2__setup);
const $try_content__input_failA = /*@__PURE__*/ _closure_get("input_failA/16", ($scope) => _text($scope["#text/0"], $scope._.input_failA ? boom("a") : "ok"), "__tests__/template.marko_3_input_failA#0:9/subscribe");
const $try_content__setup = $try_content__input_failA;
const $await_content__input_label = /*@__PURE__*/ _closure_get("input_label/15", ($scope) => _text($scope["#text/0"], $scope._._.input_label), "__tests__/template.marko_2_input_label#0:8/subscribe", ($scope) => $scope._._, "__tests__/template.marko_0_input_label#8/subscribers", 0);
const $await_content__setup = $await_content__input_label;
const $await_content__$params = ($scope, x) => _text($scope["#text/1"], x);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<i><!>:<!></i>", "D%c%", $await_content__setup);
const $catch_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $catch_content__pa = /*@__PURE__*/ _closure_get("pa/18", ($scope) => $catch_content__await_promise($scope, $scope._.pa), "__tests__/template.marko_1_pa#0:11/subscribe");
const $catch_content__setup = ($scope) => {
	$catch_content__pa($scope);
	$await_content($scope);
};
const $catch_content = _content_resume("__tests__/template.marko_1*content", "<!><!><!>", "b%", $catch_content__setup);
const $pa__closure = /*@__PURE__*/ _closure($catch_content__pa);
const $pa = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_pa#11/fill", "pa/11", $pa__closure);
const $pb__closure = /*@__PURE__*/ _closure($catch_content2__pb);
const $pb = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_pb#12/fill", "pb/12", $pb__closure);
const $input_promise = ($scope, input_promise) => {
	$pa($scope, input_promise);
	$pb($scope, input_promise);
};
const $resolveA = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_resolveA#13/fill", "resolveA/13", ($scope) => _attr($scope["#button/1"], "disabled", !$scope.resolveA));
const $resolveB = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_resolveB#14/fill", "resolveB/14", ($scope) => _attr($scope["#button/2"], "disabled", !$scope.resolveB));
const $try = /*@__PURE__*/ _try("#text/3", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
const $try2 = /*@__PURE__*/ _try("#text/4", "<p> </p>", "D ", $try_content2__setup, 0, $catch_content2);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => {
	_on($scope["#button/0"], "click", function() {
		$pa($scope, new Promise((r) => {
			$resolveA($scope, r);
		}));
		$pb($scope, new Promise((r) => {
			$resolveB($scope, r);
		}));
	});
	_on($scope["#button/1"], "click", function() {
		$scope.resolveA("a");
	});
	_on($scope["#button/2"], "click", function() {
		$scope.resolveB("b");
	});
});
function $setup($scope) {
	$resolveA($scope);
	$resolveB($scope);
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
const $input_label__closure = /*@__PURE__*/ _closure($await_content__input_label, $await_content2__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
const $input_failA__closure = /*@__PURE__*/ _closure($try_content__input_failA);
const $input_failA = /*@__PURE__*/ _const("input_failA", $input_failA__closure);
const $input_failB__closure = /*@__PURE__*/ _closure($try_content2__input_failB);
const $input_failB = /*@__PURE__*/ _const("input_failB", $input_failB__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
