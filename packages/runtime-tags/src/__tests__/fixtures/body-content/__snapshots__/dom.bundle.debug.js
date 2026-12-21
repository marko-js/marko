// tags/FancyButton.marko
const $template$1 = "<button><!></button>";
const $walks$1 = " D%l";
const $setup$1 = ($_) => {};
const $content_direct = /*@__PURE__*/ _dynamic_tag_content("#text/1");
const $attrs__script = _script("__tests__/tags/FancyButton.marko/effect/attrs#0", ($scope) => _attrs_script($scope, "#button/0"));
const $attrs = /*@__PURE__*/ _const("attrs", ($scope) => {
	_attrs($scope, "#button/0", $scope.attrs);
	$attrs__script($scope);
});
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1");
const $content = $dynamicTag;
const $input = ($scope, input) => {
	$attrs($scope, (({ content, ...attrs }) => attrs)(input));
	$content($scope, input.content);
};
var FancyButton_default = /*@__PURE__*/ _template("__tests__/tags/FancyButton.marko", $template$1, $walks$1, 0, $input);

// template.marko
const $template = $template$1;
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1);
const $FancyButton_content__clickCount = /*@__PURE__*/ _closure_get("clickCount/2", ($scope) => _text($scope["#text/0"], $scope._.clickCount), 0, "__tests__/template.marko/subscribe/clickCount#2");
const $FancyButton_content__setup = $FancyButton_content__clickCount;
const $FancyButton_content = /*@__PURE__*/ _content("__tests__/template.marko/content#1", " ", " ", $FancyButton_content__setup);
const $clickCount__closure = /*@__PURE__*/ _closure($FancyButton_content__clickCount);
const $clickCount = /*@__PURE__*/ _let("clickCount/1", ($scope) => {
	$attrs($scope["#childScope/0"], { onClick: $onClick($scope) });
	$clickCount__closure($scope);
});
function $setup($scope) {
	$content_direct($scope["#childScope/0"], $FancyButton_content($scope));
	$clickCount($scope, 0);
}
const $onClick = ($scope) => function() {
	$clickCount($scope, +$scope.clickCount + 1);
};
_resumed["__tests__/template.marko/fn/$onClick#0"] = $onClick;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
