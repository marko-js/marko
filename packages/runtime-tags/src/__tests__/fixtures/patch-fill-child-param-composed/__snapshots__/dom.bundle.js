// tags/card.marko
const $template$1 = "<a> </a>";
const $walks = " D l";
const $input_href = ($scope, input_href) => _attr($scope.a, "href", input_href);
const $input_label = ($scope, input_label) => _text($scope.b, input_label);

// tags/feed-list.marko
const $template = "<ul></ul>";
function link(data, id) {
	return `/?q=${data.q}&sel=${id}`;
}
const $for_content__input_data__OR__item_id = /*@__PURE__*/ _or_setup("c5", 5, ($scope) => $input_href($scope.b, link($scope._.e, $scope.e)));
const $for_content__input_data = /*@__PURE__*/ _register("c3", /*@__PURE__*/ _for_closure(0, $for_content__input_data__OR__item_id, 6));
const $for_content__setup__script = _script("c0", ($scope) => _on($scope.a, "mouseenter", function() {
	$hovered($scope._, $scope.e);
}));
const $for_content__setup = ($scope) => {
	$for_content__input_data._($scope);
	$for_content__hovered._($scope);
	$for_content__setup__script($scope);
};
const $for_content__hovered__OR__item_id = /*@__PURE__*/ _or_setup("c6", 6, ($scope) => _attr_class_item($scope.a, "hovered", $scope._.f === $scope.e));
const $for_content__hovered = /*@__PURE__*/ _register("c4", /*@__PURE__*/ _for_closure(0, $for_content__hovered__OR__item_id, 7));
const $for_content__item_id = /*@__PURE__*/ _const(4, ($scope) => {
	$input_label($scope.b, $scope.e);
	$for_content__hovered__OR__item_id($scope);
	$for_content__input_data__OR__item_id($scope);
});
const $for_content__$params = ($scope, item) => $for_content__item_id($scope, item?.id);
const $hovered = /*@__PURE__*/ _fill("c1", /*@__PURE__*/ _let(5, $for_content__hovered));
function $setup($scope) {
	$hovered($scope, void 0);
}
const $for = /*@__PURE__*/ _for_of_unkeyed(0, /*@__PURE__*/ ((_w0) => `<li>${_w0}</li>`)($template$1), /*@__PURE__*/ ((_w0) => ` D/${_w0}&l`)($walks), $for_content__setup, $for_content__$params);
const $input_items = ($scope, input_items) => $for($scope, [input_items]);
const $input_data = /*@__PURE__*/ _const(4, $for_content__input_data);

// template.marko
const $if_content__setup = ($scope) => {
	$setup($scope.a);
	$input_items($scope.a, [{ id: "c" }]);
	$input_data($scope.a, { q: "client" });
};
const $if = /*@__PURE__*/ _if(2, $template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)(" b"), $if_content__setup);
const $open = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(5, ($scope) => $if($scope, $scope.f ? 0 : 1)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.f);
}));
