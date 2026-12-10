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
const $Items_content__for = /*@__PURE__*/ _for_of("#text/0", "<span> </span>", "D ", 0, $for_content2__$params);
const $Items_content__row_items = /*@__PURE__*/ _closure_get("row_items/8", ($scope) => $Items_content__for($scope, [$scope._.row_items, "id"]), "__tests__/template.marko_2_row_items#1:3/subscribe");
const $Items_content__setup = $Items_content__row_items;
const $Items_content = _content_resume("__tests__/template.marko_2*content", "<!><!><!>", "b%", $Items_content__setup, 0, "ClosureScopes:2");
const $for_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $for_content__row_items_length__OR__Items = /*@__PURE__*/ _or(7, ($scope) => $for_content__dynamicTag($scope, $scope.row_items_length > 0 && $scope.Items), "__tests__/template.marko_1_row_items_length#5_Items#6/setup");
const $for_content__Items = /*@__PURE__*/ _const("Items", $for_content__row_items_length__OR__Items);
const $for_content__setup = ($scope) => $for_content__Items($scope, { content: $Items_content($scope) });
const $for_content__row_items_length = /*@__PURE__*/ _const("row_items_length", $for_content__row_items_length__OR__Items);
const $for_content__$params = ($scope, row) => $for_content__row_items($scope, row?.items);
const $for_content__row_items__closure = /*@__PURE__*/ _closure($Items_content__row_items);
const $for_content__row_items = /*@__PURE__*/ _const("row_items", ($scope) => {
	$for_content__row_items_length($scope, $scope.row_items?.length);
	$for_content__row_items__closure($scope);
});
const $read = _let("read/6", ($scope) => _text($scope["#text/2"], $scope.read));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/1"], "click", function() {
	$read($scope, [...$label_getter($scope)].join(","));
}));
function $setup($scope) {
	$read($scope, "none");
	$setup__script($scope);
}
const $for = /*@__PURE__*/ _for_of("#text/0", "<!><!><!>", "b%", $for_content__setup, $for_content__$params);
const $input_rows = ($scope, input_rows) => $for($scope, [input_rows, "id"]);
const $input = ($scope, input) => $input_rows($scope, input.rows);
const $label = ($scope) => () => $scope._._["#LoopKey"] + ":" + $scope.item_label;
_bind_resume("__tests__/template.marko_3/label item_label", $label);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
