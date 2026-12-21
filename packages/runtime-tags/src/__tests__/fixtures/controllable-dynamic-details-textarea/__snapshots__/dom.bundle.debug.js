// template.marko
const $template = "<!><!><output><!>/<!></output>";
const $walks = "b%bD%c%l";
const $detailsTag_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $detailsTag_content__text__OR__textareaTag = /*@__PURE__*/ _or(1, ($scope) => $detailsTag_content__dynamicTag($scope, $scope._.textareaTag, ($_) => ({
	value: $scope._.text,
	valueChange: $valueChange($scope)
})));
const $detailsTag_content__text = /*@__PURE__*/ _closure_get("text/8", $detailsTag_content__text__OR__textareaTag, 0, "__tests__/template.marko/subscribe/text#3");
const $detailsTag_content__setup = ($scope) => {
	$detailsTag_content__text($scope);
	$detailsTag_content__textareaTag($scope);
};
const $detailsTag_content__textareaTag = /*@__PURE__*/ _closure_get("textareaTag/9", $detailsTag_content__text__OR__textareaTag);
const $detailsTag_content = /*@__PURE__*/ _content("__tests__/template.marko/content#2", "<summary>toggle</summary><!><!>", "b%", $detailsTag_content__setup);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", $detailsTag_content);
const $open__OR__detailsTag = /*@__PURE__*/ _or(6, ($scope) => $dynamicTag($scope, $scope.detailsTag, ($_) => ({
	open: $scope.open,
	openChange: $openChange($scope)
})));
const $open = /*@__PURE__*/ _let("open/3", ($scope) => {
	_text($scope["#text/1"], $scope.open ? "open" : "closed");
	$open__OR__detailsTag($scope);
});
const $text__closure = /*@__PURE__*/ _closure($detailsTag_content__text);
const $text = /*@__PURE__*/ _let("text/4", ($scope) => {
	_text($scope["#text/2"], $scope.text);
	$text__closure($scope);
});
const $detailsTag = /*@__PURE__*/ _const("detailsTag", $open__OR__detailsTag);
const $textareaTag = /*@__PURE__*/ _const("textareaTag");
function $setup($scope) {
	$open($scope, false);
	$text($scope, "first");
	$detailsTag($scope, "details");
	$textareaTag($scope, "textarea");
}
const $valueChange = ($scope) => function(next) {
	$text($scope._, next);
};
const $openChange = ($scope) => function(next) {
	$open($scope, next);
};
_resumed["__tests__/template.marko/fn/$valueChange#1"] = $valueChange;
_resumed["__tests__/template.marko/fn/$openChange#0"] = $openChange;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
