// tags/list.marko
const $template$2 = "<button>toggle</button><!><!>";
const $walks$2 = " b%c";
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $if_content__item_content = /*@__PURE__*/ _register("__tests__/tags/list.marko/setup/item_content#4", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $if_content__dynamicTag($scope, $scope._.item_content)));
const $if_content__setup = $if_content__item_content;
const $for_content__if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%", $if_content__setup);
const $for_content__open = /*@__PURE__*/ _register("__tests__/tags/list.marko/setup/open#3", /*@__PURE__*/ _for_closure("#text/1", ($scope) => $for_content__if($scope, $scope._.open ? 0 : 1), 6));
const $for_content__setup = $for_content__open;
const $for_content__$params = ($scope, item) => $for_content__item_content($scope, item?.content);
const $for_content__item_content = /*@__PURE__*/ _const("item_content", $if_content__item_content);
const $open = /*@__PURE__*/ _fill("__tests__/tags/list.marko/fill/open#1", /*@__PURE__*/ _fill_let("open/5", $for_content__open));
const $setup__script = _script("__tests__/tags/list.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup$2($scope) {
	$open($scope, true);
	$setup__script($scope);
}
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/1", "<!><!><!>", "b%", $for_content__setup, $for_content__$params);
const $input_item = ($scope, input_item) => $for($scope, [input_item]);
const $input$1 = ($scope, input) => $input_item($scope, input.item);
var list_default = /*@__PURE__*/ _template("__tests__/tags/list.marko", $template$2, $walks$2, $setup$2, $input$1);

// tags/plain.marko
const $template$1 = "<p>plain</p>";
const $walks$1 = "b";
const $setup$1 = ($_) => {};
var plain_default = /*@__PURE__*/ _template("__tests__/tags/plain.marko", $template$1, "b");

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $item_content = /*@__PURE__*/ _content_closures(/*@__PURE__*/ _content("__tests__/template.marko/content#0", "<em> </em>", "D "), { label: ($scope) => _text($scope["#text/0"], $scope.label) });
_resumed["__tests__/template.marko/content#0"] = $item_content;
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_plain__OR__input_labels = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_plain+input_labels#1", 5, ($scope) => $dynamicTag($scope, $scope.input_plain ? plain_default : list_default, ($_) => {
	let $item;
	forOf($scope.input_labels, (label) => $item = attrTags($item, { content: $item_content($scope, { label }) }));
	return { item: $item };
}));
const $input_plain = /*@__PURE__*/ _const("input_plain", $input_plain__OR__input_labels);
const $input_labels = /*@__PURE__*/ _const("input_labels", $input_plain__OR__input_labels);
const $input = ($scope, input) => {
	$input_plain($scope, input.plain);
	$input_labels($scope, input.labels);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
