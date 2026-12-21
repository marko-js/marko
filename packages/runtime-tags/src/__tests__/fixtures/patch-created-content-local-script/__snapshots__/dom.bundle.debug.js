// tags/list.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = ($_) => {};
const $for_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $for_content__$params = ($scope, item) => $for_content__dynamicTag($scope, item?.content);
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<!><!><!>", "b%", 0, $for_content__$params);
const $input_item = ($scope, input_item) => $for($scope, [input_item]);
const $input$1 = ($scope, input) => $input_item($scope, input.item);
var list_default = /*@__PURE__*/ _template("__tests__/tags/list.marko", $template$1, "b%c", 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $setup = ($_) => {};
const $item_content__label__script = _script_patch(_filled_id("__tests__/template.marko/effect/label#1 label"), ($scope) => document.body.dataset.seen = $scope.label);
const $item_content = /*@__PURE__*/ _content_closures(/*@__PURE__*/ _content("__tests__/template.marko/content#0", "<p>item</p>"), { label: $item_content__label__script });
const $input_labels = /*@__PURE__*/ _const("input_labels", ($scope) => {
	let $item;
	forOf($scope.input_labels, (label) => $item = attrTags($item, { content: $item_content($scope, { label }) }));
	$input_item($scope["#childScope/0"], $item);
});
const $input = ($scope, input) => $input_labels($scope, input.labels);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, 0, $input);
