// tags/card.marko
const $template$1 = "<a> </a>";
const $walks$1 = " D l";
const $setup$1 = ($_) => {};
const $input_href = ($scope, input_href) => _attr($scope["#a/0"], "href", input_href);
const $input_label = ($scope, input_label) => _text($scope["#text/1"], input_label);
const $input = ($scope, input) => {
	$input_href($scope, input.href);
	$input_label($scope, input.label);
};
var card_default = /*@__PURE__*/ _template("__tests__/tags/card.marko", $template$1, $walks$1, 0, $input);

// template.marko
const $template = "<ul></ul>";
const $walks = " b";
function link(data, id) {
	return `/?q=${data.q}&sel=${id}`;
}
const $for_content__data__OR__item_id = /*@__PURE__*/ _or(5, ($scope) => {
	const $card_input_spread = {
		label: $scope.item_id,
		href: link($scope._.data, $scope.item_id)
	};
	$input_href($scope["#childScope/1"], $card_input_spread.href);
	$input_label($scope["#childScope/1"], $card_input_spread.label);
});
const $for_content__data = /*@__PURE__*/ _for_closure("#ul/0", $for_content__data__OR__item_id, 4);
const $for_content__setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#li/0"], "mouseenter", function() {
	$hovered($scope._, $scope.item_id);
}));
const $for_content__setup = ($scope) => {
	$for_content__data._($scope);
	$for_content__hovered._($scope);
	$for_content__setup__script($scope);
};
const $for_content__hovered__OR__item_id = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/hovered+item_id#5", 6, ($scope) => _attr_class_item($scope["#li/0"], "hovered", $scope._.hovered === $scope.item_id));
const $for_content__hovered = /*@__PURE__*/ _register("__tests__/template.marko/setup/hovered#4", /*@__PURE__*/ _for_closure("#ul/0", $for_content__hovered__OR__item_id, 5));
const $for_content__item_id = /*@__PURE__*/ _const("item_id", ($scope) => {
	$for_content__hovered__OR__item_id($scope);
	$for_content__data__OR__item_id($scope);
});
const $for_content__$params = ($scope, item) => $for_content__item_id($scope, item?.id);
const $data = /*@__PURE__*/ _const("data", ($scope) => {
	$for($scope, [$scope.data?.items]);
	$for_content__data($scope);
});
const $for = /*@__PURE__*/ _for_of_unkeyed("#ul/0", /*@__PURE__*/ ((_w0) => `<li>${_w0}</li>`)($template$1), /*@__PURE__*/ ((_w0) => ` D/${_w0}&l`)($walks$1), $for_content__setup, $for_content__$params);
const $setup__$global_data = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_data#1", ($scope) => $data($scope, $scope.$global.data), "data");
const $hovered = /*@__PURE__*/ _fill("__tests__/template.marko/fill/hovered#2", /*@__PURE__*/ _fill_let("hovered/3", $for_content__hovered));
function $setup($scope) {
	$hovered($scope, undefined);
	$setup__$global_data($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, " b", $setup);
