// template.marko
const $label_getter = /*@__PURE__*/ _hoist(5, "Aa", "B2", "Aa");
const $for_content2__label = /*@__PURE__*/ _const(5);
const $for_content2__item_label = /*@__PURE__*/ _const(3, ($scope) => {
	_text($scope.a, $scope.d);
	$for_content2__label($scope, $label($scope));
});
const $for_content2__$params = ($scope, item) => $for_content2__item_label($scope, item?.label);
const $Items_content__for = /*@__PURE__*/ _for_of(0, "<span> </span>", "D ", 0, $for_content2__$params);
const $Items_content__row_items = /*@__PURE__*/ _closure_get_setup("a3", 8, ($scope) => $Items_content__for($scope, [$scope._.d, "id"]));
const $Items_content = _content$1("a2", "<!><!><!>", "b%", $Items_content__row_items, 0, "B2");
const $read = _let(6, ($scope) => _text($scope.c, $scope.g));
const $setup__script = _script("a1", ($scope) => _on($scope.b, "click", function() {
	$read($scope, [...$label_getter($scope)].join(","));
}));
const $label = ($scope) => () => $scope._._.M + ":" + $scope.d;
_resumed[_filled_id("a0 d")] = $label;
