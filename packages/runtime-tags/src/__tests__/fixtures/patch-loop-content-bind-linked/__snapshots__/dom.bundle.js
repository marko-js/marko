// tags/list.marko
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $if_content__item_content = /*@__PURE__*/ _register("b5", /*@__PURE__*/ _if_closure(0, 0, ($scope) => $if_content__dynamicTag($scope, $scope._.d)));
const $for_content__if = /*@__PURE__*/ _if(0, "<!><!><!>", "b%", $if_content__item_content);
const $for_content__open = /*@__PURE__*/ _register("b4", /*@__PURE__*/ _for_closure(2, ($scope) => $for_content__if($scope, $scope._.h ? 0 : 1), 8));
const $open = /*@__PURE__*/ _fill("b2", /*@__PURE__*/ _let(7, $for_content__open));
const $setup__script = _script("b1", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.h);
}));
const $input_onPick__script = _script_patch(_filled_id("b0 f"), ($scope) => _on($scope.b, "click", $scope.f));

// template.marko
const $item_content__input_note = /*@__PURE__*/ _closure_get_setup("a2", 5, ($scope) => _text($scope.b, $scope._.d), 0, "a3", 0);
const $item_content = /*@__PURE__*/ _content_closures(/*@__PURE__*/ _content$1("a1", "<em><!>:<!></em>", "D%c%", $item_content__input_note), { 2: ($scope) => _text($scope.a, $scope.c) });
_resumed.a1 = $item_content;
const $onPick = ($scope) => function() {
	console.log($scope.d);
};
_resumed.a0 = $onPick;
