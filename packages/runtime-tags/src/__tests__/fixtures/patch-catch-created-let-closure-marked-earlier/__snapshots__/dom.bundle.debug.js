// template.marko
const $template = "<!><!><!><!>";
const $walks = "b%b%c";
function boom(message) {
	throw new Error(message);
}
const $try_content2__input_failB = /*@__PURE__*/ _closure_get("input_failB/9", ($scope) => _text($scope["#text/0"], $scope._.input_failB ? boom("b") : "ok"), "__tests__/template.marko_4_input_failB#0:6/subscribe");
const $try_content2__setup = $try_content2__input_failB;
const $catch_content2__q__script = _script("__tests__/template.marko_3_q#3", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", $scope.q);
});
const $catch_content2__q = /*@__PURE__*/ _fill_let("__tests__/template.marko_3_q#3/fill", "q/3", ($scope) => {
	_text($scope["#text/1"], $scope.q);
	$catch_content2__q__script($scope);
});
const $catch_content2__input_label = /*@__PURE__*/ _closure_get("input_label/7", ($scope) => {
	_text($scope["#text/2"], $scope._.input_label);
	$catch_content2__q($scope, $scope._.input_label);
}, "__tests__/template.marko_3_input_label#0:4/subscribe", 0, "__tests__/template.marko_0_input_label#4/subscribers", 1);
const $catch_content2__setup__script = _script("__tests__/template.marko_3", ($scope) => _on($scope["#button/0"], "click", function() {
	$catch_content2__q($scope, $scope.q + "!");
}));
const $catch_content2__setup = ($scope) => {
	$catch_content2__input_label($scope);
	$catch_content2__setup__script($scope);
};
const $catch_content2 = _content_resume("__tests__/template.marko_3*content", "<button> </button><em> </em>", " D lD ", $catch_content2__setup);
const $try_content__input_failA = /*@__PURE__*/ _closure_get("input_failA/8", ($scope) => _text($scope["#text/0"], $scope._.input_failA ? boom("a") : "ok"), "__tests__/template.marko_2_input_failA#0:5/subscribe");
const $try_content__setup = $try_content__input_failA;
const $catch_content__input_label = /*@__PURE__*/ _closure_get("input_label/7", ($scope) => _text($scope["#text/0"], $scope._.input_label), "__tests__/template.marko_1_input_label#0:4/subscribe", 0, "__tests__/template.marko_0_input_label#4/subscribers", 0);
const $catch_content__setup = $catch_content__input_label;
const $catch_content = _content_resume("__tests__/template.marko_1*content", "<i> </i>", "D ", $catch_content__setup);
const $try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
const $try2 = /*@__PURE__*/ _try("#text/1", "<p> </p>", "D ", $try_content2__setup, 0, $catch_content2);
function $setup($scope) {
	$try($scope);
	$try2($scope);
}
const $input = ($scope, input) => {
	$input_label($scope, input.label);
	$input_failA($scope, input.failA);
	$input_failB($scope, input.failB);
};
const $input_label__closure = /*@__PURE__*/ _closure($catch_content__input_label, $catch_content2__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
const $input_failA__closure = /*@__PURE__*/ _closure($try_content__input_failA);
const $input_failA = /*@__PURE__*/ _const("input_failA", $input_failA__closure);
const $input_failB__closure = /*@__PURE__*/ _closure($try_content2__input_failB);
const $input_failB = /*@__PURE__*/ _const("input_failB", $input_failB__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
