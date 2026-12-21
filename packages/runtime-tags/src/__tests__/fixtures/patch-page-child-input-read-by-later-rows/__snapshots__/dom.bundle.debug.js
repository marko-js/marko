// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
}
const $input_b = ($scope, input_b) => $input_b$1($scope["#childScope/0"], input_b);
const $input_items = ($scope, input_items) => $input_items$1($scope["#childScope/0"], input_items);
const $input = ($scope, input) => {
	$input_b($scope, input.b);
	$input_items($scope, input.items);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

// tags/list.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $for_content__sel__OR__item_id = /*@__PURE__*/ _or_setup("__tests__/tags/list.marko/setup/sel+item_id#6", 5, ($scope) => _attr_class_item($scope["#button/0"], "on", $scope.item_id === $scope._._.sel));
const $for_content__sel = /*@__PURE__*/ _closure_get_setup("__tests__/tags/list.marko/subscribe/sel#1", "sel/7", $for_content__sel__OR__item_id, ($scope) => $scope._._);
const $for_content__setup__script = _script("__tests__/tags/list.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$sel($scope._._, $scope.item_id);
}));
const $for_content__setup = ($scope) => {
	$for_content__sel($scope);
	$for_content__setup__script($scope);
};
const $for_content__item_id = /*@__PURE__*/ _const("item_id", ($scope) => {
	_text($scope["#text/1"], $scope.item_id);
	$for_content__sel__OR__item_id($scope);
});
const $for_content__$params = ($scope, item) => $for_content__item_id($scope, item?.id);
const $if_content__for = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<button> </button>", " D ", $for_content__setup, $for_content__$params);
const $if_content__input_items = /*@__PURE__*/ _register("__tests__/tags/list.marko/setup/input_items#4", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $if_content__for($scope, [$scope._.input_items])));
const $if_content__setup = $if_content__input_items;
const $sel__closure = /*@__PURE__*/ _closure($for_content__sel);
const $sel = /*@__PURE__*/ _fill("__tests__/tags/list.marko/fill/sel#2", /*@__PURE__*/ _fill_let("sel/5", $sel__closure));
function $setup($scope) {
	$sel($scope, "");
}
const $if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%", $if_content__setup);
const $input_b = ($scope, input_b) => $if($scope, input_b ? 0 : 1);
const $input = ($scope, input) => {
	$input_b($scope, input.b);
	$input_items($scope, input.items);
};
const $input_items = /*@__PURE__*/ _const("input_items", $if_content__input_items);
var list_default = /*@__PURE__*/ _template("__tests__/tags/list.marko", $template, "b%c", $setup, $input);
