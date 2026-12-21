// tags/list.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = ($_) => {};
_dynamic_tag_var_resume("#text/0");
const $for_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", 0, ($_) => $for_content__value);
const $for_content__value = _var_resume("__tests__/tags/list.marko/var/value#0", ($scope, value) => _text($scope["#text/2"], value));
const $for_content__$params = ($scope, item) => $for_content__dynamicTag($scope, item?.content);
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<!><!><span> </span>", "b1bD ", 0, $for_content__$params);
const $input_item = ($scope, input_item) => $for($scope, [input_item]);
const $input = ($scope, input) => $input_item($scope, input.item);
var list_default = /*@__PURE__*/ _template("__tests__/tags/list.marko", $template$1, "b%c", 0, $input);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button>more</button>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&b`)("b%c");
const $item_content__n__OR__x = /*@__PURE__*/ _or(2, ($scope) => _return($scope, $scope.n * $scope.x));
const $item_content__x = /*@__PURE__*/ _let("x/1", $item_content__n__OR__x);
const $item_content__setup = ($scope) => $item_content__x($scope, 10);
const $item_content = /*@__PURE__*/ _content_closures(/*@__PURE__*/ _content("__tests__/template.marko/content#1", 0, 0, /*@__PURE__*/ _debug_return_setup($item_content__setup)), { n: $item_content__n__OR__x });
const $count = /*@__PURE__*/ _let("count/2", ($scope) => {
	let $item;
	forUntil($scope.count, 0, 1, (n) => $item = attrTags($item, { content: $item_content($scope, { n }) }));
	$input_item($scope["#childScope/1"], $item);
});
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$count($scope, 1);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
