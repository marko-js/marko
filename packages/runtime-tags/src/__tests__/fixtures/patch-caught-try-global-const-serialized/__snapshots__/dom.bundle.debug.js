// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function boom() {
	throw new Error("boom");
}
const $try_content__setup__$global_fail = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_fail#5", ($scope) => _text($scope["#text/0"], $scope.$global.fail ? boom() : "ok"), "fail");
const $try_content__setup = $try_content__setup__$global_fail;
const $catch_content__label = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/label#3", "label/2", ($scope) => _text($scope["#text/0"], $scope._.label), 0, "__tests__/template.marko/subscribers/label#2", 0);
const $catch_content__setup = $catch_content__label;
const $catch_content = _content_resume("__tests__/template.marko/content#0", "<div><button> </button></div>", "E ", $catch_content__setup);
const $label__closure = /*@__PURE__*/ _closure($catch_content__label);
const $label = /*@__PURE__*/ _const("label", $label__closure);
const $setup__$global_label = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_label#1", ($scope) => $label($scope, $scope.$global.label), "label");
const $try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
function $setup($scope) {
	$try($scope);
	$setup__$global_label($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup);
