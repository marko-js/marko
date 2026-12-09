// tags/list.marko
const $template = "<!><!><!>";
const $inputtag_content__row_label = /*@__PURE__*/ _closure_get(6, ($scope) => _text($scope.a, $scope._.f), "c1", 0, "c3", 0);
const $inputtag_content = /*@__PURE__*/ _content$1("c0", " ", " ", $inputtag_content__row_label);
_content_closures_resume($inputtag_content);
const $for_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0, $inputtag_content);
const $for_content__input_tag__OR__row_onSelect = /*@__PURE__*/ _or(4, ($scope) => $for_content__dynamicTag($scope, $scope._.e, ($_) => ({ onClick: $scope.d })), "c2");
const $for_content__input_tag = /*@__PURE__*/ _for_closure(0, $for_content__input_tag__OR__row_onSelect, "c5", 5);
const $for_content__setup = $for_content__input_tag;
const $for_content__row_onSelect = /*@__PURE__*/ _const(3, $for_content__input_tag__OR__row_onSelect);
const $for_content__$params = ($scope, row) => {
	$for_content__row_onSelect($scope, row?.onSelect);
	$for_content__row_label($scope, row?.label);
};
const $for_content__row_label = /*@__PURE__*/ _const(5, /* @__PURE__ */ _closure($inputtag_content__row_label));
const $for = /*@__PURE__*/ _for_of_unkeyed(0, "<!><!><!>", "b%", $for_content__setup, $for_content__$params);
const $input_row = ($scope, input_row) => $for($scope, [input_row]);
const $input_tag = /*@__PURE__*/ _const(4, $for_content__input_tag);

// tags/card.marko
const $dynamicTag = /*@__PURE__*/ _dynamic_tag(1);
const $dynamicTag2 = /*@__PURE__*/ _dynamic_tag(2);
const $c = _let(6, ($scope) => {
	$dynamicTag($scope, $scope.g);
	$dynamicTag2($scope, $scope.g);
});
const $setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$c($scope, void 0);
}));

// template.marko
const $card_content__input_tag = /*@__PURE__*/ _closure_get(7, ($scope) => $input_tag($scope.a, $scope._._.e), "a1", ($scope) => $scope._._, "a7", 0);
const $card_content__setup = ($scope) => {
	$card_content__input_tag($scope);
	$card_content__input_items($scope);
	$card_content__input_label($scope);
};
const $card_content__input_items__OR__input_label = /*@__PURE__*/ _or(1, ($scope) => {
	let $row;
	forOf($scope._._.f, (item) => $row = attrTags($row, {
		label: item,
		onSelect: $onSelect({
			_: $scope,
			k: item
		})
	}));
	$input_row($scope.a, $row);
}, "a2");
const $card_content__input_items = /*@__PURE__*/ _closure_get(8, $card_content__input_items__OR__input_label, "a3", ($scope) => $scope._._, "a8", 0);
const $card_content__input_label = /*@__PURE__*/ _closure_get(9, $card_content__input_items__OR__input_label, "a4", ($scope) => $scope._._, "a9", 0);
const $card_content = _content$1("a5", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c"), $card_content__setup);
const $onSelect = ($locals) => function() {
	const $scope = $locals._;
	console.log($locals.k, $scope._._.g);
};
_resumed.a0 = $onSelect;
