// tags/card.marko
const $for_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $for_content__$params = ($scope, item) => $for_content__dynamicTag($scope, item?.content);
const $for = /*@__PURE__*/ _for_of_unkeyed(1, "<!><!><!>", "b%", 0, $for_content__$params);
const $items = /*@__PURE__*/ _fill("b1", /*@__PURE__*/ _let(5, ($scope) => $for($scope, [$scope.f])));
const $setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$items($scope, []);
}));

// template.marko
const $item_content2__input_label = /*@__PURE__*/ _closure_get_setup("a3", 4, ($scope) => _text($scope.a, $scope._.d), 0, "a4", 1);
const $item_content2 = _content("a2", "<em>two <!></em>", "Db%", $item_content2__input_label);
const $item_content__input_label = /*@__PURE__*/ _closure_get_setup("a1", 4, ($scope) => _text($scope.a, $scope._.d), 0, "a4", 0);
const $item_content = _content("a0", "<em>one <!></em>", "Db%", $item_content__input_label);
