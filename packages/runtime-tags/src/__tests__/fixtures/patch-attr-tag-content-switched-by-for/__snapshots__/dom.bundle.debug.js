// tags/custom-tag.marko
const $template$1 = "<div><!></div>";
const $walks$1 = "D%l";
const $setup$1 = ($_) => {};
const $input_item_content_direct = /*@__PURE__*/ _dynamic_tag_content("#text/0");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_item_content = $dynamicTag;
const $input$1 = ($scope, input) => $input_item($scope, input.item);
const $input_item = ($scope, input_item) => $input_item_content($scope, input_item?.content);
var custom_tag_default = /*@__PURE__*/ _template("__tests__/tags/custom-tag.marko", $template$1, "D%l", 0, $input$1);

// template.marko
const $template = $template$1;
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D%l");
const $setup = ($_) => {};
const $item_content = /*@__PURE__*/ _content_closures(/*@__PURE__*/ _content("__tests__/template.marko_1*content", "Item <!>", "b%"), { n: ($scope) => _text($scope["#text/0"], $scope.n) });
const $input_list = /*@__PURE__*/ _const("input_list", ($scope) => {
	let $item;
	forOf($scope.input_list, (n) => $item = attrTags($item, { content: $item_content($scope, { n }) }));
	$input_item($scope["#childScope/0"], $item);
});
const $input = ($scope, input) => $input_list($scope, input.list);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, 0, $input);
