// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function boom() {
	throw new Error("boom");
}
const $try_content__setup__$global_fail = /*@__PURE__*/ _fill_global("__tests__/template.marko_2_$global_fail#0:8", ($scope) => _text($scope["#text/0"], $scope.$global.fail ? boom() : "ok"), "fail");
const $try_content__setup = $try_content__setup__$global_fail;
const $catch_content__label = /*@__PURE__*/ _closure_get("label/2", ($scope) => _text($scope["#text/0"], $scope._.label), "__tests__/template.marko_1_label#0:1/subscribe", 0, "__tests__/template.marko_0_label#1/subscribers", 0);
const $catch_content__setup = $catch_content__label;
const $catch_content = _content_resume("__tests__/template.marko_1*content", "<div><button> </button></div>", "E ", $catch_content__setup);
const $label__closure = /*@__PURE__*/ _closure($catch_content__label);
const $label = /*@__PURE__*/ _const("label", $label__closure);
const $setup__$global_label = /*@__PURE__*/ _fill_global("__tests__/template.marko_0_$global_label#4", ($scope) => $label($scope, $scope.$global.label), "label");
const $try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
function $setup($scope) {
	$try($scope);
	$setup__$global_label($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup);
