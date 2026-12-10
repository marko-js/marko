// template.marko
const $template = "<!><!><!><!>";
const $walks = "b%b%c";
function boom(message) {
	throw new Error(message);
}
const $try_content2__id = /*@__PURE__*/ _closure_get("id/9", ($scope) => _text($scope["#text/0"], $scope._.id > 1 ? boom("b") : "ok"), "__tests__/template.marko_5_id#3:2/subscribe");
const $try_content2__setup = $try_content2__id;
const $catch_content2__q__script = _script("__tests__/template.marko_4_q#3", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", $scope.q);
});
const $catch_content2__q = /*@__PURE__*/ _fill_let("__tests__/template.marko_4_q#3/fill", "q/3", ($scope) => {
	_text($scope["#text/1"], $scope.q);
	$catch_content2__q__script($scope);
});
const $catch_content2__input_label = /*@__PURE__*/ _closure_get("input_label/7", ($scope) => {
	_text($scope["#text/2"], $scope._._.input_label);
	$catch_content2__q($scope, $scope._._.input_label);
}, "__tests__/template.marko_4_input_label#0:4/subscribe", ($scope) => $scope._._, "__tests__/template.marko_0_input_label#4/subscribers", 1);
const $catch_content2__setup__script = _script("__tests__/template.marko_4", ($scope) => _on($scope["#button/0"], "click", function() {
	$catch_content2__q($scope, $scope.q + "!");
}));
const $catch_content2__setup = ($scope) => {
	$catch_content2__input_label($scope);
	$catch_content2__setup__script($scope);
};
const $catch_content2 = _content_resume("__tests__/template.marko_4*content", "<button class=q> </button><em> </em>", " D lD ", $catch_content2__setup);
const $for_content__try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content2__setup, 0, $catch_content2);
const $for_content__setup = $for_content__try;
const $for_content__id__closure = /*@__PURE__*/ _closure($try_content2__id);
const $for_content__id = /*@__PURE__*/ _const("id", $for_content__id__closure);
const $for_content__$params = $for_content__id;
const $try_content__input_failA = /*@__PURE__*/ _closure_get("input_failA/8", ($scope) => _text($scope["#text/0"], $scope._.input_failA ? boom("a") : "ok"), "__tests__/template.marko_2_input_failA#0:5/subscribe");
const $try_content__setup = $try_content__input_failA;
const $catch_content__input_label = /*@__PURE__*/ _closure_get("input_label/7", ($scope) => _text($scope["#text/0"], $scope._.input_label), "__tests__/template.marko_1_input_label#0:4/subscribe", 0, "__tests__/template.marko_0_input_label#4/subscribers", 0);
const $catch_content__setup = $catch_content__input_label;
const $catch_content = _content_resume("__tests__/template.marko_1*content", "<i> </i>", "D ", $catch_content__setup);
const $try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
const $setup = $try;
const $for = /*@__PURE__*/ _for_of("#text/1", "<!><!><!>", "b%", $for_content__setup, $for_content__$params);
const $input_ids = ($scope, input_ids) => $for($scope, [input_ids, (id) => `${id}`]);
const $input = ($scope, input) => {
	$input_label($scope, input.label);
	$input_failA($scope, input.failA);
	$input_ids($scope, input.ids);
};
const $input_label__closure = /*@__PURE__*/ _closure($catch_content__input_label, $catch_content2__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
const $input_failA__closure = /*@__PURE__*/ _closure($try_content__input_failA);
const $input_failA = /*@__PURE__*/ _const("input_failA", $input_failA__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
