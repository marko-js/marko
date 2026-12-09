// template.marko
const $template = "<!><!><!><!>";
const $walks = "b%b%c";
function boom(message) {
	throw new Error(message);
}
const $try_content3__v = /*@__PURE__*/ _closure_get("v/11", ($scope) => _text($scope["#text/0"], $scope._.v === "fail" ? boom("b") : "ok"), "__tests__/template.marko_8_v#5:2/subscribe");
const $try_content3__setup = $try_content3__v;
const $placeholder_content = _content_resume("__tests__/template.marko_7*content", "loading");
const $catch_content2__q__script = _script("__tests__/template.marko_6_q#3", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", $scope.q);
});
const $catch_content2__q = /*@__PURE__*/ _fill_let("__tests__/template.marko_6_q#3/fill", "q/3", ($scope) => {
	_text($scope["#text/1"], $scope.q);
	$catch_content2__q__script($scope);
});
const $catch_content2__input_label = /*@__PURE__*/ _closure_get("input_label/8", ($scope) => {
	_text($scope["#text/2"], $scope._._._._.input_label);
	$catch_content2__q($scope, $scope._._._._.input_label);
}, "__tests__/template.marko_6_input_label#0:4/subscribe", ($scope) => $scope._._._._, "__tests__/template.marko_0_input_label#4/subscribers", 1);
const $catch_content2__setup__script = _script("__tests__/template.marko_6", ($scope) => _on($scope["#button/0"], "click", function() {
	$catch_content2__q($scope, $scope.q + "!");
}));
const $catch_content2__setup = ($scope) => {
	$catch_content2__input_label($scope);
	$catch_content2__setup__script($scope);
};
const $catch_content2 = _content_resume("__tests__/template.marko_6*content", "<button class=q> </button><em> </em>", " D lD ", $catch_content2__setup);
const $await_content__try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content3__setup, 0, $catch_content2);
const $await_content__setup = $await_content__try;
const $await_content__v__closure = /*@__PURE__*/ _closure($try_content3__v);
const $await_content__v = /*@__PURE__*/ _const("v", $await_content__v__closure);
const $await_content__$params = $await_content__v;
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<!><!><!>", "b%", $await_content__setup);
const $try_content2__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content2__input_promise = /*@__PURE__*/ _closure_get("input_promise/10", ($scope) => $try_content2__await_promise($scope, $scope._._.input_promise), "__tests__/template.marko_4_input_promise#0:7/subscribe", ($scope) => $scope._._, "__tests__/template.marko_0_input_promise#7/subscribers", 0);
const $try_content2__setup = ($scope) => {
	$try_content2__input_promise($scope);
	$await_content($scope);
};
const $if_content__try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content2__setup, $placeholder_content);
const $if_content__setup = $if_content__try;
const $try_content__input_failA = /*@__PURE__*/ _closure_get("input_failA/9", ($scope) => _text($scope["#text/0"], $scope._.input_failA ? boom("a") : "ok"), "__tests__/template.marko_2_input_failA#0:5/subscribe");
const $try_content__setup = $try_content__input_failA;
const $catch_content__input_label = /*@__PURE__*/ _closure_get("input_label/8", ($scope) => _text($scope["#text/0"], $scope._.input_label), "__tests__/template.marko_1_input_label#0:4/subscribe", 0, "__tests__/template.marko_0_input_label#4/subscribers", 0);
const $catch_content__setup = $catch_content__input_label;
const $catch_content = _content_resume("__tests__/template.marko_1*content", "<i> </i>", "D ", $catch_content__setup);
const $try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
const $setup = $try;
const $if = /*@__PURE__*/ _if("#text/1", "<!><!><!>", "b%", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_label($scope, input.label);
	$input_failA($scope, input.failA);
	$input_show($scope, input.show);
	$input_promise($scope, input.promise);
};
const $input_label__closure = /*@__PURE__*/ _closure($catch_content__input_label, $catch_content2__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
const $input_failA__closure = /*@__PURE__*/ _closure($try_content__input_failA);
const $input_failA = /*@__PURE__*/ _const("input_failA", $input_failA__closure);
const $input_promise__closure = /*@__PURE__*/ _closure($try_content2__input_promise);
const $input_promise = /*@__PURE__*/ _const("input_promise", $input_promise__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
