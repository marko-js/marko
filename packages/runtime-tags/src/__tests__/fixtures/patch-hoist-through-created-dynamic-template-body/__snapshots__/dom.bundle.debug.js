// tags/big.marko
const $template$2 = "<div class=big><!></div>";
const $walks$2 = "D%l";
const $setup$2 = ($_) => {};
const $input_content_direct$1 = /*@__PURE__*/ _dynamic_tag_content("#text/0");
const $dynamicTag$1 = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_content$1 = $dynamicTag$1;
const $input$2 = ($scope, input) => $input_content$1($scope, input.content);
var big_default = /*@__PURE__*/ _template("__tests__/tags/big.marko", $template$2, "D%l", 0, $input$2);

// tags/small.marko
const $template$1 = "<div class=small><!></div>";
const $walks$1 = "D%l";
const $setup$1 = ($_) => {};
const $input_content_direct = /*@__PURE__*/ _dynamic_tag_content("#text/0");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_content = $dynamicTag;
const $input$1 = ($scope, input) => $input_content($scope, input.content);
var small_default = /*@__PURE__*/ _template("__tests__/tags/small.marko", $template$1, "D%l", 0, $input$1);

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
const $rowbigBigSmall_content__for = /*@__PURE__*/ _for_of("#text/0", "<span> </span>", "D ", 0, $for_content2__$params);
const $rowbigBigSmall_content__row_items = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/row_items#3", "row_items/6", ($scope) => $rowbigBigSmall_content__for($scope, [$scope._.row_items, "id"]));
const $rowbigBigSmall_content__setup = $rowbigBigSmall_content__row_items;
const $rowbigBigSmall_content = /*@__PURE__*/ _content("__tests__/template.marko/content#2", "<!><!><!>", "b%", $rowbigBigSmall_content__setup, 0, "ClosureScopes:2");
const $for_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", $rowbigBigSmall_content);
const $for_content__$params = ($scope, row) => {
	$for_content__dynamicTag($scope, row?.big ? big_default : small_default);
	$for_content__row_items($scope, row?.items);
};
const $for_content__row_items__closure = /*@__PURE__*/ _closure($rowbigBigSmall_content__row_items);
const $for_content__row_items = /*@__PURE__*/ _const("row_items", $for_content__row_items__closure);
const $read = _let("read/6", ($scope) => _text($scope["#text/2"], $scope.read));
const $setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/1"], "click", function() {
	$read($scope, [...$label_getter($scope)].join(","));
}));
function $setup($scope) {
	$read($scope, "none");
	$setup__script($scope);
}
const $for = /*@__PURE__*/ _for_of("#text/0", "<!><!><!>", "b%", 0, $for_content__$params);
const $input_rows = ($scope, input_rows) => $for($scope, [input_rows, "id"]);
const $input = ($scope, input) => $input_rows($scope, input.rows);
const $label = ($scope) => () => $scope._._["#LoopKey"] + ":" + $scope.item_label;
_resumed[_filled_id("__tests__/template.marko/fn/$label#0 item_label")] = $label;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
