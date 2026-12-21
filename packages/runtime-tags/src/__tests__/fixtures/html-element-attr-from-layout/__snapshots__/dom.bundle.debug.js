// tags/layout.marko
const $template$1 = "<html><head><title>t</title></head><body><!></body></html>";
const $walks$1 = " DbD%m";
const $setup$1 = ($_) => {};
const $input_content_direct = /*@__PURE__*/ _dynamic_tag_content("#text/1");
const $input_lang = ($scope, input_lang) => _attr($scope["#html/0"], "lang", input_lang);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1");
const $input_content = $dynamicTag;
const $input = ($scope, input) => {
	$input_lang($scope, input.lang);
	$input_content($scope, input.content);
};
var layout_default = /*@__PURE__*/ _template("__tests__/tags/layout.marko", $template$1, $walks$1, 0, $input);

// template.marko
const $template = $template$1;
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1);
const $layout_content__lang = /*@__PURE__*/ _closure_get("lang/2", ($scope) => _text($scope["#text/1"], $scope._.lang), 0, "__tests__/template.marko/subscribe/lang#2");
const $layout_content__setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/0"], "click", function() {
	$lang($scope._, "fr");
}));
const $layout_content__setup = ($scope) => {
	$layout_content__lang($scope);
	$layout_content__setup__script($scope);
};
const $layout_content = /*@__PURE__*/ _content("__tests__/template.marko/content#0", "<button> </button>", " D ", $layout_content__setup);
const $lang__closure = /*@__PURE__*/ _closure($layout_content__lang);
const $lang = /*@__PURE__*/ _let("lang/1", ($scope) => {
	$input_lang($scope["#childScope/0"], $scope.lang);
	$lang__closure($scope);
});
function $setup($scope) {
	$input_content_direct($scope["#childScope/0"], $layout_content($scope));
	$lang($scope, "en");
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
