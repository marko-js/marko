// tags/list.marko
const $for_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $for_content__$params = ($scope, item) => $for_content__dynamicTag($scope, item?.content);
const $for = /*@__PURE__*/ _for_of_unkeyed(0, "<!><!><!>", "b%", 0, $for_content__$params);
const $input_item = ($scope, input_item) => $for($scope, [input_item]);

// template.marko
const $item_content5 = /*@__PURE__*/ _content_closures(/*@__PURE__*/ _content("a9", "<p> </p>", "D "), { 1: ($scope) => _text($scope.a, typeof $scope.b) });
const $for_content__firstExtra = /*@__PURE__*/ _closure_get(18, ($scope) => _text($scope.a, $scope._._.p), ($scope) => $scope._._, "a8");
const $item_content4__r__script = _script("a5", ($scope) => _attrs_script($scope, "a"));
const $item_content2 = /*@__PURE__*/ _content_closures(/*@__PURE__*/ _content("a2", "<p><!>:<!></p><p><!>:<!></p>", "D%c%lD%c%"), {
	4: ($scope) => _text($scope.a, $scope.e),
	5: ($scope) => _text($scope.b, $scope.f),
	6: ($scope) => _text($scope.c, String($scope.g)),
	7: ($scope) => _text($scope.d, $scope.h)
});
const $items2 = /*@__PURE__*/ _let(10, ($scope) => {
	let $item;
	forOf($scope.k, ({ id, ...rest }) => $item = attrTags($item, { content: $item_content2($scope, {
		4: id,
		5: rest.extra,
		6: rest.id,
		7: rest.extra
	}) }));
	$input_item($scope.b, $item);
	let $item5;
	forOf($scope.k, (row) => $item5 = attrTags($item5, { content: $item_content5($scope, { 1: row?.idChange }) }));
	$input_item($scope.f, $item5);
	$temp4($scope, $scope.k?.[0]);
});
const $temp4 = /*@__PURE__*/ _const(14, ($scope) => $firstExtra($scope, $scope.o?.extra));
const $firstExtra = /*@__PURE__*/ _const(15, /* @__PURE__ */ _closure($for_content__firstExtra));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$items2($scope, $scope.k.map((it) => ({
		...it,
		extra: it.extra + "!"
	})));
}));
