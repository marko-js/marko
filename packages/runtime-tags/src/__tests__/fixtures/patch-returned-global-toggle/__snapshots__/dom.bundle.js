// tags/wrap.marko
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $if_content__item = /*@__PURE__*/ _if_closure(3, 0, ($scope) => $if_content__dynamicTag($scope, $scope._.j));
const $if_content__setup = $if_content__item;
const $item = _var_resume("d0", /*@__PURE__*/ _fill("d0", /*@__PURE__*/ _const(9, $if_content__item)));
const $if = /*@__PURE__*/ _if(3, "<!><!><!>", "b%", $if_content__setup);
const $on = /*@__PURE__*/ _fill("d2", /*@__PURE__*/ _let(10, ($scope) => $if($scope, $scope.k ? 0 : 1)));
const $setup__script = _script("d1", ($scope) => _on($scope.c, "click", function() {
	$on($scope, !$scope.k);
}));

// template.marko
const $Item_content = _content$1("a0", "<em> </em>", "D ", /* @__PURE__ */ _fill_global("a1", ($scope) => _text($scope.a, $scope.$.x), "x"));
