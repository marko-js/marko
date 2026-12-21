// tags/sink.marko
const $dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $input_body = $dynamicTag;

// tags/wrap.marko
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $if_content__item = /*@__PURE__*/ _if_closure(5, 0, ($scope) => $if_content__dynamicTag($scope, $scope._.n));
const $if_content__setup = $if_content__item;
const $dynamicTag2 = /*@__PURE__*/ _dynamic_tag(2);
const $if = /*@__PURE__*/ _if(5, "<header><!></header>", "D%", $if_content__setup);
const $dynamicTag3 = /*@__PURE__*/ _dynamic_tag(3);
const $dynamicTag4 = /*@__PURE__*/ _dynamic_tag(4, 0, 0, 1);
const $input_tag__OR__item = /*@__PURE__*/ _or_setup("f2", 14, ($scope) => {
	$dynamicTag3($scope, $scope.m || "p", ($_) => ({ content: $scope.n }));
	$dynamicTag4($scope, $scope.m || "section", ($_) => [{ content: $scope.n }]);
}, 1, 1);
const $item = _var_resume("f0", /*@__PURE__*/ _fill("f0", /*@__PURE__*/ _const(13, ($scope) => {
	$input_body($scope.g, $scope.n);
	$dynamicTag2($scope, $scope.n);
	$if($scope, $scope.n ? 0 : 1);
	$input_tag__OR__item($scope);
	$if_content__item($scope);
})));

// tags/host.marko
const $Item_content__setup__script = _script("d1", ($scope) => _on($scope.a, "click", function() {
	console.log($scope._.d);
}));
