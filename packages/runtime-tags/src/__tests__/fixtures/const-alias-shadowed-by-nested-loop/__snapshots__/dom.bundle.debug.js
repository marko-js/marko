// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $for_content2__$item_name = /*@__PURE__*/ _for_closure("#text/0", ($scope) => _text($scope["#text/0"], $scope._.$item_name), 6);
const $for_content2__setup = ($scope) => {
	$for_content2__$item_name._($scope);
	$for_content2__$item_kind._($scope);
};
const $for_content2__$item_kind = /*@__PURE__*/ _for_closure("#text/0", ($scope) => _text($scope["#text/1"], $scope._.$item_kind), 7);
const $for_content2__$params = ($scope, item) => _text($scope["#text/2"], item?.name);
const $for_content__for = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<p><!> (<!>) / <!></p>", "D%c%c%", $for_content2__setup, $for_content2__$params);
const $for_content__$params = ($scope, $item) => {
	$for_content__$item_name($scope, $item.name);
	$for_content__for($scope, [$item.children]);
	$for_content__$item_kind($scope, $item.kind);
};
const $for_content__$item_name = /*@__PURE__*/ _const("$item_name", $for_content2__$item_name);
const $for_content__$item_kind = /*@__PURE__*/ _const("$item_kind", $for_content2__$item_kind);
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<!><!><!>", "b%", 0, $for_content__$params);
const $input_items = ($scope, input_items) => $for($scope, [input_items]);
const $input = ($scope, input) => $input_items($scope, input.items);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
