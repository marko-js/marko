// template.marko
const $template = "<main><!></main>";
const $walks = " D%l";
const $globalThis__PATCH_TAG_NAME___content__input_title = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_title#1", "input_title/5", ($scope) => _text($scope["#text/0"], $scope._.input_title), 0, "__tests__/template.marko/subscribers/input_title#2", 0);
const $globalThis__PATCH_TAG_NAME___content__setup = $globalThis__PATCH_TAG_NAME___content__input_title;
const $globalThis__PATCH_TAG_NAME___content = /*@__PURE__*/ _content("__tests__/template.marko/content#0", " ", " ", $globalThis__PATCH_TAG_NAME___content__setup);
_content_closures_resume($globalThis__PATCH_TAG_NAME___content);
const $input_title__closure = /*@__PURE__*/ _closure($globalThis__PATCH_TAG_NAME___content__input_title);
const $input_title = /*@__PURE__*/ _const("input_title", ($scope) => {
	_attr_class($scope["#main/0"], $scope.input_title);
	$input_title__closure($scope);
});
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1", $globalThis__PATCH_TAG_NAME___content);
function $setup($scope) {
	$dynamicTag($scope, globalThis.__PATCH_TAG_NAME__);
}
const $input = ($scope, input) => $input_title($scope, input.title);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
