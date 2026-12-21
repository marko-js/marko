// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($walks$1);
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
}
const $input_label = ($scope, input_label) => $input_label$1($scope["#childScope/0"], input_label);
const $input_failA = ($scope, input_failA) => $input_failA$1($scope["#childScope/0"], input_failA);
const $input_failB = ($scope, input_failB) => $input_failB$1($scope["#childScope/0"], input_failB);
const $input_show = ($scope, input_show) => $input_show$1($scope["#childScope/0"], input_show);
const $input = ($scope, input) => {
	$input_label($scope, input.label);
	$input_failA($scope, input.failA);
	$input_failB($scope, input.failB);
	$input_show($scope, input.show);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

// tags/panel.marko
const $template = "<!><!><!><!>";
const $walks = "b%b%c";
function boom(message) {
	throw new Error(message);
}
const $try_content2__input_failB = /*@__PURE__*/ _closure_get_setup("__tests__/tags/panel.marko/subscribe/input_failB#7", "input_failB/10", ($scope) => _text($scope["#text/0"], $scope._._.input_failB ? boom("b") : "ok"), ($scope) => $scope._._, "__tests__/tags/panel.marko/subscribers/input_failB#13", 0);
const $try_content2__setup = $try_content2__input_failB;
const $catch_content2__q__script = _script("__tests__/tags/panel.marko/effect/q#4", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", $scope.q);
});
const $catch_content2__q = /*@__PURE__*/ _fill("__tests__/tags/panel.marko/fill/q#11", /*@__PURE__*/ _fill_let("q/3", ($scope) => {
	_text($scope["#text/1"], $scope.q);
	$catch_content2__q__script($scope);
}));
const $catch_content2__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/tags/panel.marko/subscribe/input_label#6", "input_label/8", ($scope) => {
	_text($scope["#text/2"], $scope._._.input_label);
	$catch_content2__q($scope, $scope._._.input_label);
}, ($scope) => $scope._._, "__tests__/tags/panel.marko/subscribers/input_label#8", 1);
const $catch_content2__setup__script = _script("__tests__/tags/panel.marko/effect#5", ($scope) => _on($scope["#button/0"], "click", function() {
	$catch_content2__q($scope, $scope.q + "!");
}));
const $catch_content2__setup = ($scope) => {
	$catch_content2__input_label($scope);
	$catch_content2__setup__script($scope);
};
const $catch_content2 = _content_resume("__tests__/tags/panel.marko/content#3", "<button class=q> </button><em> </em>", " D lD ", $catch_content2__setup);
const $if_content__try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content2__setup, 0, $catch_content2);
const $if_content__setup = $if_content__try;
const $try_content__input_failA = /*@__PURE__*/ _closure_get_setup("__tests__/tags/panel.marko/subscribe/input_failA#2", "input_failA/9", ($scope) => _text($scope["#text/0"], $scope._.input_failA ? boom("a") : "ok"));
const $try_content__setup = $try_content__input_failA;
const $catch_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/tags/panel.marko/subscribe/input_label#1", "input_label/8", ($scope) => _text($scope["#text/0"], $scope._.input_label), 0, "__tests__/tags/panel.marko/subscribers/input_label#8", 0);
const $catch_content__setup = $catch_content__input_label;
const $catch_content = _content_resume("__tests__/tags/panel.marko/content#0", "<i> </i>", "D ", $catch_content__setup);
const $try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
const $setup = $try;
const $if = /*@__PURE__*/ _if("#text/1", "<!><!><!>", "b%", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_label($scope, input.label);
	$input_failA($scope, input.failA);
	$input_show($scope, input.show);
	$input_failB($scope, input.failB);
};
const $input_label__closure = /*@__PURE__*/ _closure($catch_content__input_label, $catch_content2__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
const $input_failA__closure = /*@__PURE__*/ _closure($try_content__input_failA);
const $input_failA = /*@__PURE__*/ _const("input_failA", $input_failA__closure);
const $input_failB__closure = /*@__PURE__*/ _closure($try_content2__input_failB);
const $input_failB = /*@__PURE__*/ _const("input_failB", $input_failB__closure);
var panel_default = /*@__PURE__*/ _template("__tests__/tags/panel.marko", $template, $walks, $setup, $input);
