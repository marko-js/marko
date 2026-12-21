// template.marko
const $template = "<!><!><!><!>";
const $walks = "b%b%c";
function boom(message) {
	throw new Error(message);
}
const $try_content3__v = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/v#9", "v/11", ($scope) => _text($scope["#text/0"], $scope._.v === "fail" ? boom("b") : "ok"));
const $try_content3__setup = $try_content3__v;
const $placeholder_content = _content_resume("__tests__/template.marko/content#8", "loading");
const $catch_content2__q__script = _script("__tests__/template.marko/effect/q#5", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", $scope.q);
});
const $catch_content2__q = /*@__PURE__*/ _fill("__tests__/template.marko/fill/q#16", /*@__PURE__*/ _fill_let("q/3", ($scope) => {
	_text($scope["#text/1"], $scope.q);
	$catch_content2__q__script($scope);
}));
const $catch_content2__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_label#7", "input_label/8", ($scope) => {
	_text($scope["#text/2"], $scope._._._._.input_label);
	$catch_content2__q($scope, $scope._._._._.input_label);
}, ($scope) => $scope._._._._, "__tests__/template.marko/subscribers/input_label#10", 1);
const $catch_content2__setup__script = _script("__tests__/template.marko/effect#6", ($scope) => _on($scope["#button/0"], "click", function() {
	$catch_content2__q($scope, $scope.q + "!");
}));
const $catch_content2__setup = ($scope) => {
	$catch_content2__input_label($scope);
	$catch_content2__setup__script($scope);
};
const $catch_content2 = _content_resume("__tests__/template.marko/content#4", "<button class=q> </button><em> </em>", " D lD ", $catch_content2__setup);
const $await_content__try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content3__setup, 0, $catch_content2);
const $await_content__setup = $await_content__try;
const $await_content__v__closure = /*@__PURE__*/ _closure($try_content3__v);
const $await_content__v = /*@__PURE__*/ _const("v", $await_content__v__closure);
const $await_content__$params = $await_content__v;
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<!><!><!>", "b%", $await_content__setup);
const $try_content2__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content2__input_promise = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_promise#3", "input_promise/10", ($scope) => $try_content2__await_promise($scope, $scope._._.input_promise), ($scope) => $scope._._, "__tests__/template.marko/subscribers/input_promise#14", 0);
const $try_content2__setup = ($scope) => {
	$try_content2__input_promise($scope);
	$await_content($scope);
};
const $if_content__try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content2__setup, $placeholder_content);
const $if_content__setup = $if_content__try;
const $try_content__input_failA = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_failA#2", "input_failA/9", ($scope) => _text($scope["#text/0"], $scope._.input_failA ? boom("a") : "ok"));
const $try_content__setup = $try_content__input_failA;
const $catch_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_label#1", "input_label/8", ($scope) => _text($scope["#text/0"], $scope._.input_label), 0, "__tests__/template.marko/subscribers/input_label#10", 0);
const $catch_content__setup = $catch_content__input_label;
const $catch_content = _content_resume("__tests__/template.marko/content#0", "<i> </i>", "D ", $catch_content__setup);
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
