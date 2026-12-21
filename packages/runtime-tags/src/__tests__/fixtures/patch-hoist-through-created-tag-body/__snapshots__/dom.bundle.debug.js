// tags/wrap.marko
const $template$1 = "<div><!></div>";
const $walks$1 = "D%l";
const $setup$1 = ($_) => {};
const $input_content_direct = /*@__PURE__*/ _dynamic_tag_content("#text/0");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_content = $dynamicTag;
const $input$1 = ($scope, input) => $input_content($scope, input.content);
var wrap_default = /*@__PURE__*/ _template("__tests__/tags/wrap.marko", $template$1, "D%l", 0, $input$1);

// template.marko
const $template = "<!><!><button> </button>";
const $walks = "b%b D l";
const $label_getter = /*@__PURE__*/ _hoist("label", "BranchScopes:#text/0", "ClosureScopes:2", "BranchScopes:#text/0");
const $for_content2__label = /*@__PURE__*/ _const("label", ($scope) => _debug_assert_hoist($scope.label));
const $for_content2__item_label = /*@__PURE__*/ _const("item_label", ($scope) => {
	_text($scope["#text/0"], $scope.item_label);
	$for_content2__label($scope, $label($scope));
});
const $for_content2__$params = ($scope, item) => $for_content2__item_label($scope, item?.label);
const $wrap_content__for = /*@__PURE__*/ _for_of("#text/0", "<span> </span>", "D ", 0, $for_content2__$params);
const $wrap_content__row_items = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/row_items#3", "row_items/5", ($scope) => $wrap_content__for($scope, [$scope._.row_items, "id"]));
const $wrap_content__setup = $wrap_content__row_items;
const $wrap_content = /*@__PURE__*/ _content("__tests__/template.marko/content#2", "<!><!><!>", "b%", $wrap_content__setup, 0, "ClosureScopes:2");
const $for_content__setup = ($scope) => $input_content_direct($scope["#childScope/0"], $wrap_content($scope));
const $for_content__$params = ($scope, row) => $for_content__row_items($scope, row?.items);
const $for_content__row_items__closure = /*@__PURE__*/ _closure($wrap_content__row_items);
const $for_content__row_items = /*@__PURE__*/ _const("row_items", $for_content__row_items__closure);
const $read = _let("read/6", ($scope) => _text($scope["#text/2"], $scope.read));
const $setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/1"], "click", function() {
	$read($scope, [...$label_getter($scope)].join(","));
}));
function $setup($scope) {
	$read($scope, "none");
	$setup__script($scope);
}
const $for = /*@__PURE__*/ _for_of("#text/0", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D%l"), $for_content__setup, $for_content__$params);
const $input_rows = ($scope, input_rows) => $for($scope, [input_rows, "id"]);
const $input = ($scope, input) => $input_rows($scope, input.rows);
const $label = ($scope) => () => $scope._._["#LoopKey"] + ":" + $scope.item_label;
_resumed[_filled_id("__tests__/template.marko/fn/$label#0 item_label")] = $label;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
