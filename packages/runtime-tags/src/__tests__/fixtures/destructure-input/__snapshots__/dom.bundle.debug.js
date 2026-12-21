// template.marko
const $template = $template$1;
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1);
const $child_content__value = /*@__PURE__*/ _closure_get("value/2", ($scope) => _text($scope["#text/0"], $scope._.value));
const $child_content__setup = $child_content__value;
const $child_content = /*@__PURE__*/ _content("__tests__/template.marko/content#0", " ", " ", $child_content__setup);
const $value = /*@__PURE__*/ _const("value");
function $setup($scope) {
	$content_direct($scope["#childScope/0"], $child_content($scope));
	$rest($scope["#childScope/0"], {});
	$value($scope, 1);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

// tags/child.marko
const $template = "<div><!></div>";
const $walks = " D%l";
const $setup = ($_) => {};
const $content_direct = /*@__PURE__*/ _dynamic_tag_content("#text/1");
const $rest__script = _script("__tests__/tags/child.marko/effect/rest#0", ($scope) => _attrs_script($scope, "#div/0"));
const $rest = /*@__PURE__*/ _const("rest", ($scope) => {
	_attrs($scope, "#div/0", $scope.rest);
	$rest__script($scope);
});
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1");
const $content = $dynamicTag;
const $input = ($scope, input) => {
	$rest($scope, (({ content, ...rest }) => rest)(input));
	$content($scope, input.content);
};
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template, $walks, 0, $input);
