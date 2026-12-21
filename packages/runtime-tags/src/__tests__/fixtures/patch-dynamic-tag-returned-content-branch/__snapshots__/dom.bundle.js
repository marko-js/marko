// tags/wrap.marko
const $if_content3__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $if_content3__item = /*@__PURE__*/ _if_closure(3, 0, ($scope) => $if_content3__dynamicTag($scope, $scope._.j));
const $if_content3__setup = $if_content3__item;
const $for_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $for_content__body = /*@__PURE__*/ _register("e6", /*@__PURE__*/ _for_closure(2, ($scope) => $for_content__dynamicTag($scope, $scope._.f), 11));
const $for_content__setup = $for_content__body;
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $if_content__body = /*@__PURE__*/ _register("e4", /*@__PURE__*/ _if_closure(1, 0, ($scope) => $if_content__dynamicTag($scope, $scope._.f)));
const $if_content__setup = $if_content__body;
const $Sink_content__if = /*@__PURE__*/ _if(0, "<hr>");
const $Sink_content__present = ($scope, present) => $Sink_content__if($scope, present ? 0 : 1);
const $Sink_content__if2 = /*@__PURE__*/ _if(1, "<header><!></header>", "D%", $if_content__setup);
const $Sink_content__for = /*@__PURE__*/ _for_of_unkeyed(2, "<footer><!></footer>", "D%", $for_content__setup);
const $Sink_content__body = /*@__PURE__*/ _const(5, ($scope) => {
	$Sink_content__if2($scope, $scope.f ? 0 : 1);
	$Sink_content__for($scope, [$scope.f ? [1] : []]);
	$if_content__body($scope);
	$for_content__body($scope);
});
const $if = /*@__PURE__*/ _if(3, "<main><!></main>", "D%", $if_content3__setup);
const $item = _var_resume("e0", /*@__PURE__*/ _fill("e0", /*@__PURE__*/ _const(9, ($scope) => {
	$Sink_content__body($scope.c, $scope.j);
	$Sink_content__present($scope.c, $scope.j);
	$if($scope, $scope.j ? 0 : 1);
	$if_content3__item($scope);
})));

// tags/host.marko
const $Item_content__setup__script = _script("d1", ($scope) => _on($scope.a, "click", function() {
	console.log($scope._.d);
}));
