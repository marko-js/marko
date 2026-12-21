// tags/card.marko
const $dynamicTag = /*@__PURE__*/ _dynamic_tag(1);
const $c = /*@__PURE__*/ _fill("b1", /*@__PURE__*/ _let(5, ($scope) => $dynamicTag($scope, $scope.f, ($_) => ({ x: 1 }))));
const $setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$c($scope, void 0);
}));

// template.marko
const $card_content2__setup = ($scope) => _return($scope, 1);
const $card_content2 = _content$1("a1", "<em>static</em>", 0, $card_content2__setup);
